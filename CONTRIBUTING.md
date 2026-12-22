# Contributing

Open an issue first for anything larger than a correction, so that we agree on it before you write it.

Some rules hold for every change:

- Nothing in FalconOT contacts a device. It writes plans, and a person runs them.
- Every target goes through the allow list in `scanner/allowlist.py`.
- `docs/app.js` writes the plan by the same rules as `scanner/plan.py`, so a change goes into both.
- Every sentence on the page is in English and in Arabic.
- The page has no framework, no build step and nothing loaded from another site.
- Sample devices use addresses from 203.0.113.0/24 and belong to no real plant.

After a change in `data/demo-assets.json` or `data/demo-findings.json`, run `python3 scripts/sample.py`, which puts the sample into the page. Then run the tests:

```bash
pip install -r requirements.txt
python3 -m unittest
```

A weakness in FalconOT itself is reported in private, as [SECURITY.md](SECURITY.md) explains. What you contribute is under the Apache 2.0 licence.
