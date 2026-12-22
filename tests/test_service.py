import ipaddress
import sys
import types
import unittest
from unittest import mock

from fastapi import HTTPException

from api import deps, main
from api.models import Asset, Finding
from api.routers import scans, shodan
from scanner.allowlist import allowed, outside
from scanner.plan import build_cmd
from scripts.sample import ROOT, sample

MINE = {"cidrs": ["203.0.113.0/24"], "domains": ["example.com"]}


class Data(unittest.TestCase):
    def setUp(self):
        self.assets = [Asset(**a) for a in deps.load_data("assets")]
        self.findings = [Finding(**f) for f in deps.load_data("findings")]

    def test_every_weakness_is_on_a_device_of_the_list(self):
        self.assertLessEqual({f.asset_id for f in self.findings}, {a.id for a in self.assets})

    def test_the_sample_uses_addresses_that_reach_nobody(self):
        spare = ipaddress.ip_network("203.0.113.0/24")
        self.assertTrue(all(ipaddress.ip_address(a.ip) in spare for a in self.assets))

    def test_the_page_carries_the_same_sample(self):
        self.assertEqual((ROOT / "docs" / "sample.js").read_text(encoding="utf-8"), sample())

    def test_the_service_starts_with_its_routes(self):
        paths = set(main.app.openapi()["paths"])
        self.assertLessEqual({"/health", "/api/assets", "/api/assets/findings", "/api/scans", "/api/shodan/search"}, paths)


class AllowList(unittest.TestCase):
    def test_own_addresses_and_names_pass(self):
        self.assertEqual(outside(["203.0.113.7", "203.0.113.0/28", "example.com", "plc.example.com"], MINE), [])

    def test_everything_else_is_refused(self):
        for t in ["198.51.100.1", "203.0.112.0/23", "badexample.com", "0.0.0.0/0", "::1", ""]:
            self.assertFalse(allowed(t, MINE), t)

    def test_a_target_cannot_carry_an_option(self):
        for t in ["-iL", "--script=x.example.com", "203.0.113.7 -sU", "a;b.example.com", "$(id).example.com"]:
            self.assertFalse(allowed(t, MINE), t)

    def test_an_empty_list_allows_nothing(self):
        self.assertFalse(allowed("203.0.113.7", {}))


class Plan(unittest.TestCase):
    def plan(self, **kw):
        return scans.plan_scan(scans.ScanReq(**kw))

    def test_the_safe_plan_is_slow_and_asks_for_no_versions(self):
        got = self.plan(targets=["203.0.113.40"])
        words = got["plan"].split()
        self.assertIn("-sT", words)
        self.assertNotIn("-sV", words)
        self.assertEqual(words[words.index("--max-parallelism") + 1], "1")
        self.assertEqual(words[words.index("--max-hostgroup") + 1], "1")
        self.assertEqual(got["least_seconds"], 15)

    def test_the_pauses_fit_in_the_time_nmap_gives_a_host(self):
        words = build_cmd(["203.0.113.40"], top_ports=1000, host_timeout_ms=8000, delay_ms=150)
        self.assertGreaterEqual(int(words[words.index("--host-timeout") + 1][:-2]), 1000 * 150)

    def test_a_target_outside_the_list_is_refused(self):
        with self.assertRaises(HTTPException) as e:
            self.plan(targets=["203.0.113.40", "198.51.100.1"])
        self.assertEqual(e.exception.status_code, 403)
        self.assertIn("198.51.100.1", e.exception.detail)

    def test_version_probes_never_reach_a_controller(self):
        self.assertIn("-sV", self.plan(targets=["203.0.113.100"], safe=False)["plan"])
        for t in ["203.0.113.40", "203.0.113.70", "203.0.113.10", "203.0.113.200", "203.0.113.0/24"]:
            with self.assertRaises(HTTPException):
                self.plan(targets=[t], safe=False)


class Shodan(unittest.TestCase):
    def ask(self, **kw):
        return shodan.shodan_search(shodan.ShodanQuery(**kw))

    def test_only_your_own_ranges_and_name(self):
        for kw in [{"cidrs": ["198.51.100.0/24"]}, {"org": "Somebody Else"}]:
            with self.assertRaises(HTTPException) as e:
                self.ask(**kw)
            self.assertEqual(e.exception.status_code, 403)

    def test_the_answer_is_shortened(self):
        asked = []

        class Client:
            def __init__(self, key):
                pass

            def search(self, q):
                asked.append(q)
                return {"matches": [{"ip_str": "203.0.113.9", "port": 502, "transport": "tcp", "data": "x" * 900}]}

        with mock.patch.dict(sys.modules, {"shodan": types.SimpleNamespace(Shodan=Client)}), \
                mock.patch.dict("os.environ", {"SHODAN_API_KEY": "test"}):
            got = self.ask(cidrs=["203.0.113.0/24"], org="Your Company")
        self.assertEqual(asked, ['net:"203.0.113.0/24"', 'org:"Your Company"'])
        self.assertEqual(got["count"], 2)
        self.assertEqual(len(got["items"][0]["data_snippet"]), 400)

    def test_without_a_key_nothing_is_asked(self):
        with mock.patch.dict(sys.modules, {"shodan": types.SimpleNamespace()}), mock.patch.dict("os.environ", {}, clear=True):
            self.assertEqual(self.ask(cidrs=["203.0.113.0/24"]), {"error": "SHODAN_API_KEY is not set"})


if __name__ == "__main__":
    unittest.main()
