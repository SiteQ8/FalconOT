# Security

If you find a weakness in FalconOT, please report it in private and not in an issue:

- through a [security advisory](https://github.com/SiteQ8/FalconOT/security/advisories/new) on GitHub, or
- by email to site@hotmail.com, with `[FalconOT Security]` in the subject.

Say what the weakness is, how to repeat it and which version it is in. You get an answer within 48 hours and a first assessment within five working days. Fixes are made for version 2. You are named in the changelog unless you ask not to be.

## When you use it

- The service asks nobody to sign in, and it holds the list of a plant's devices. Keep it on your own machine.
- Keep the Shodan key in `.env`, which git ignores.
- Put only your own ranges in `config/config.yaml`.
