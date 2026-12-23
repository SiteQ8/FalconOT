# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> FalconOT

<!-- film -->
![Ten seconds of FalconOT: the protection relay of an invented cooling plant shows what is wrong and what to do, then the slow scan of the devices is written out with the least time it needs](docs/about/flow.gif)

Know the devices of a plant, and where they are weak, before you send them a single packet.

**[Open it](https://siteq8.github.io/FalconOT/)** | [How it works](https://siteq8.github.io/FalconOT/about/) | [بالعربية](#بالعربية)
<!-- /film -->

FalconOT puts the devices of a plant in one list, by their level in the Purdue model, with what is weak on each and what to do about it. It also writes a slow scan plan for somebody to read and approve. It never runs the scan, and it sends nothing to the plant. The page speaks English and Arabic.

## Look at it on your machine

```bash
git clone https://github.com/SiteQ8/FalconOT.git
cd FalconOT
python3 -m http.server 8080 -d docs
```

The page on http://localhost:8080 shows a district cooling plant with 24 devices and 17 weaknesses. All of it is made up. Its addresses are from 203.0.113.0/24, the range reserved for documentation, so a copied command reaches nobody.

You can search and sort the list, save it as CSV, show one severity at a time, and print the counts by level with everything there is to fix.

## Use it with your own devices

1. Write your devices in `data/assets.json`:

   ```json
   [
     {
       "id": "chiller-1",
       "name": "Chiller 1 controller",
       "ip": "203.0.113.40",
       "type": "PLC",
       "purdue": "L1",
       "ports": [502],
       "tags": ["OT"]
     }
   ]
   ```

   `purdue` is one of `L0`, `L1`, `L2`, `L3` and `L3.5`.

2. Write what is weak in `data/findings.json`:

   ```json
   [
     {
       "asset_id": "chiller-1",
       "severity": "high",
       "title": "Any machine on the network can write to it over Modbus",
       "remediation": "Let only the two SCADA servers reach port 502."
     }
   ]
   ```

   `severity` is `critical`, `high`, `medium` or `low`, and you set it yourself. For the Arabic page you can add `name_ar`, `title_ar` and `remediation_ar`.

3. Copy `config/config.example.yaml` to `config/config.yaml` and put your own address ranges in it.

4. Start the service and the page:

   ```bash
   docker compose up --build
   ```

   Then open http://localhost:8080 and tick the box that reads your own devices.

Git ignores these three files, so your plant does not end up in a commit. Without Docker, install `requirements.txt` with Python 3.12, start the service from the root of the repository with `uvicorn api.main:app --host 127.0.0.1 --port 8000`, and serve `docs/` on port 8080 as above.

## The scan plan

The gentle plan for one device is this:

```bash
nmap -n -Pn -sT --max-hostgroup 1 --max-parallelism 1 \
  --max-retries 1 --scan-delay 150ms --top-ports 100 \
  --host-timeout 60000ms 203.0.113.40
```

| Part | Why it is there |
| --- | --- |
| `-sT` | Every connection is finished. A half-open one can hang an old device. |
| `--max-hostgroup 1` | One device is finished before the next. nmap keeps the pause for each device alone, so in a group it would go on to the next one instead of waiting. |
| `--max-parallelism 1`, `--max-retries 1` | One question at a time, repeated once at most. |
| `--scan-delay 150ms` | A pause before the next question. |
| `--top-ports 100` | The 100 TCP ports that nmap counts as most common. Most industrial ports are not among them. |
| `--host-timeout` | Never shorter than three times all the pauses, because nmap drops a host that takes longer. |

The second plan asks each service for its version, and it is only for the devices at level 3 and above. Scans have stopped controllers before, so include one only while what it runs is stopped, and tell the control room the hour.

## The service

| Request | Answer |
| --- | --- |
| `GET /api/assets` | Your devices, or the invented ones |
| `GET /api/assets/findings` | What is weak on them |
| `POST /api/scans` | A plan for `targets`. It refuses an address outside `config.yaml`, and version probes below level 3. |
| `POST /api/shodan/search` | What Shodan already holds about your own `cidrs`, or about your `org_name`. It needs `SHODAN_API_KEY` in `.env`. |

## What it does not do

- It does not find devices. You fill the list, from a walk through the plant or from a monitor that only listens.
- It does not work out how severe a weakness is.
- The service asks nobody to sign in. Docker opens it to your own machine only, and it should stay that way.

Run a plan only on a network that you own or have written permission to test. See [DISCLAIMER.md](DISCLAIMER.md).

## Tests

```bash
python3 -m unittest
```

They need the packages of `requirements.txt`, and nothing in them touches a network.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

This cooling plant is an exercise in the chapter on operational technology of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), and the one on offensive security takes the command apart word by word. When a maker of controllers changes its advice on scanning them, I change the command here first.

FalconOT is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من FalconOT: يختار الزائر مرحل الحماية في محطة تبريد متخيلة فيعرف ما به وما العمل، ثم يكتب له الأمر الذي يفحص الأجهزة ببطء مع أقل وقت يحتاج إليه](docs/about/flow-ar.gif)

اعرف أجهزة المصنع وأين ضعفها قبل أن ترسل إليها شيئا.

**[افتحها](https://siteq8.github.io/FalconOT/)** | [شرحها](https://siteq8.github.io/FalconOT/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

محطة التبريد هذه تمرين في فصل أمن الأنظمة الصناعية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، وأمر الفحص فيه مشروح كلمة كلمة، وإذا غير مصنع نصيحته في فحص أجهزته عدلت الأمر هنا أولا.

&rlm;FalconOT من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

Apache 2.0, see [LICENSE](LICENSE).
