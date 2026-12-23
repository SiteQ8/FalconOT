# Changelog

## Unreleased

- The service starts. Its imports and its paths were wrong, so it could not run on its own or in Docker.
- It reads your own `data/assets.json` and `data/findings.json` when they are there. Until now it only had the demo files.
- The allow list in `config.yaml` is kept. A plan or a Shodan question about anything outside it is refused. It used to be written in the settings and read by nothing.
- The gentle plan finishes its connections, opens one at a time and asks for no versions. Its pauses now fit in the time nmap gives a host. Before this, nmap would have dropped every host half way.
- The gentle plan finishes one device before it starts the next. nmap keeps its pause for each device alone, so before this it went from one device to another with no pause, and took less time than the page said.
- Version probes are only for devices at level 3 and above. The page no longer offers a plan with nmap scripts.
- Three protocol probes that nothing used are gone, and `pymodbus` and `python-nmap` with them. The BACnet one always answered that it had found no device.
- Only the page on localhost:8080 may call the service from a browser. It used to answer any site that was open.
- The page opens on the plant, in English and Arabic, and works on a phone. The login form it had was only a picture of one.
- The sample is an invented district cooling plant in place of random devices.
- The page looks like an operator's screen: grey devices by level, and colour only where a weakness is recorded.
- A page that explains the tool, in English and Arabic, with ten seconds of it in use. An arm in it turns at the true speed of the gentle plan.
- A notice on the first visit and a tour.

## 2.0.0, 8 March 2026

- Charts of weaknesses by severity and of devices by type, a sortable list of devices, CSV export and a summary report.
- Scan profiles in the planner.
- A critical severity, and 18 sample weaknesses.

## 1.0.0, 8 March 2026

- A page with a sample plant drawn by Purdue level, in English with some Arabic.
- A FastAPI service for the devices and their weaknesses, a planner that writes an nmap command, and a Shodan search.
- Docker Compose for both.
