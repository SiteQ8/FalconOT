"""The addresses and names that config.yaml says are yours."""
import ipaddress
import re

HOST = re.compile(r"[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?")


def _network(text):
    try:
        return ipaddress.ip_network(text, strict=False)
    except ValueError:
        return None


def allowed(target: str, allowlist: dict) -> bool:
    net = _network(target)
    if net:
        mine = filter(None, map(_network, allowlist.get("cidrs") or []))
        return any(net.version == m.version and net.subnet_of(m) for m in mine)
    if not HOST.fullmatch(target):
        return False
    name = target.lower()
    return any(name == d.lower() or name.endswith("." + d.lower()) for d in allowlist.get("domains") or [])


def outside(targets, allowlist: dict) -> list:
    return [t for t in targets if not allowed(t, allowlist)]
