<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="FalconOT">
  </picture>
</p>
<!-- /logo -->

# FalconOT

FalconOT puts the devices of a plant in one list, by their level in the Purdue model, and shows what is weak on each. It also writes a slow scan plan for somebody to read and approve. It never runs the scan, and it sends nothing to the plant.

**[Open it with an invented plant](https://siteq8.github.io/FalconOT/)**, in English or Arabic.

![The plant by level, with the devices that need attention in colour](docs/screenshots/plant.png)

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
     {"id": "chiller-1", "name": "Chiller 1 controller", "ip": "203.0.113.40", "type": "PLC", "purdue": "L1", "ports": [502], "tags": ["OT"]}
   ]
   ```

   `purdue` is one of `L0`, `L1`, `L2`, `L3` and `L3.5`.

2. Write what is weak in `data/findings.json`:

   ```json
   [
     {"asset_id": "chiller-1", "severity": "high", "title": "Any machine on the network can write to it over Modbus", "remediation": "Let only the two SCADA servers reach port 502."}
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

```
nmap -n -Pn -sT --max-hostgroup 1 --max-parallelism 1 --max-retries 1 --scan-delay 150ms --top-ports 100 --host-timeout 60000ms 203.0.113.40
```

| Part | Why it is there |
| --- | --- |
| `-sT` | Every connection is finished. A half open one can hang an old device. |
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

FalconOT is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When the makers of controllers change their advice on scanning them, the command the tool writes is revised, and so is what the book says about active scanning and passive monitoring. It adds:

- An invented district cooling plant with 24 devices on the Purdue levels, for the exercise on taking stock (chapter 14, Critical Infrastructure and Operational Technology)
- Asking Shodan about your own addresses, a check that never touches the network (chapter 14, Critical Infrastructure and Operational Technology)
- A gentle active scan written as one command: what each word changes, and why it is not aimed at a running controller (chapter 20, Offensive Security and Assurance)

The [About page](https://siteq8.github.io/FalconOT/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

قائمة بأجهزة المصنع مرتبة على مستويات نموذج بيردو، تبين نقاط الضعف في كل جهاز، وتكتب لمن يؤمن الشبكات الصناعية خطة فحص بطيئة يراجعها قبل أن يشغلها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

حين تتغير نصيحة مصنعي أجهزة التحكم في فحصها يعدل الأمر الذي تكتبه الأداة، ويعدل معه كلام الكتاب عن الفحص النشط والمراقبة السلبية.

- سؤال Shodan عن عناوين المنشأة نفسها، وهو فحص لا يمس شبكتها (الفصل 2، التهديدات والمهاجمون)
- محطة تبريد مركزية متخيلة فيها 24 جهازا موزعة على مستويات بيردو، يتدرب عليها القارئ في جرد الأجهزة (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)
- فحص نشط هادئ مكتوب بأمر واحد: ما الذي تغيره كل كلمة فيه، ولماذا لا يوجه إلى وحدة تحكم تعمل (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)

في [صفحة عن الأداة](https://siteq8.github.io/FalconOT/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

Apache 2.0, see [LICENSE](LICENSE).
