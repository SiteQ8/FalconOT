// FalconOT in the browser: the plant by level, what is weak on it and the scan plan. It reads the invented plant of
// sample.js, or your own list from the service on this machine, and sends nothing anywhere else.
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const LEVELS = ['L3.5', 'L3', 'L2', 'L1', 'L0'];
  const SERVERS = ['L3.5', 'L3'];
  const RANK = ['critical', 'high', 'medium', 'low'];
  // the same numbers as config.example.yaml
  const PORTS = 100, DELAY = 150, HOST_TIMEOUT = 60000;
  const SERVICE = { 21: 'FTP', 22: 'SSH', 23: 'Telnet', 80: 'HTTP', 102: 'S7/MMS', 161: 'SNMP', 443: 'HTTPS', 445: 'SMB', 502: 'Modbus', 554: 'RTSP', 1433: 'SQL Server', 1883: 'MQTT', 3389: 'RDP', 4840: 'OPC UA', 5900: 'VNC', 8530: 'WSUS', 8883: 'MQTTS', 20000: 'DNP3', 44818: 'EtherNet/IP', 47808: 'BACnet' };

  const WORDS = {
    en: {
      level: { 'L3.5': 'Industrial DMZ', L3: 'Site operations', L2: 'Supervision', L1: 'Controllers', L0: 'Sensors and meters' },
      kind: { PLC: 'Controller', HMI: 'Operator screen', SCADA: 'SCADA server', Relay: 'Protection relay', Historian: 'History server', Recorder: 'Video recorder', Broker: 'Message broker' },
      sev: { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low', none: 'Nothing recorded' },
      lv: (l) => 'Level ' + l.slice(1),
      and: ', ', all: 'All', address: 'Address', ports: 'Open ports', device: 'Device', kindOf: 'Kind', levelOf: 'Level', weak: 'Weakness', weakest: 'Worst weakness', grade: 'Severity', todo: 'What to do', devices: 'Devices', tags: 'Tags',
      clean: 'No weakness is recorded for it.', none: 'No device matches that.',
      sample: (n) => `This plant is made up: a district cooling plant with ${n} devices. Its addresses are reserved for documentation, so a copied command reaches nobody.`,
      mine: (n) => `This is your own list of ${count(n)}, read from the service on this machine.`,
      down: 'The service on port 8000 did not answer, so this is still the invented plant.',
      facts: (n, time, control) => `${count(n)}, ${PORTS} ports${n === 1 ? '' : ' on each'}. It takes at least ${time}.` + (control ? ' Include a controller only while what it runs is stopped.' : ''),
      fast: (n) => `${count(n)}, ${PORTS} ports${n === 1 ? '' : ' on each'}. There is no pause in it, so keep it away from anything that controls.`,
      time: (m, s) => [m && `${m} ${m === 1 ? 'minute' : 'minutes'}`, s && `${s} ${s === 1 ? 'second' : 'seconds'}`].filter(Boolean).join(' and '),
      choose: 'Choose at least one level.', copy: 'Copy the command', copied: 'Copied',
      shown: (a, b) => `${a} of ${count(b)}`,
      printed: (d) => `FalconOT, ${d}`,
      total: 'Total', sort: (w) => 'Sort by ' + w.toLowerCase(), pick: 'Severity', nav: 'Main', region: 'By level'
    },
    ar: {
      level: { 'L3.5': 'المنطقة المحايدة', L3: 'إدارة التشغيل', L2: 'الإشراف والتحكم', L1: 'وحدات التحكم', L0: 'المستشعرات والعدادات' },
      kind: { PLC: 'وحدة تحكم', HMI: 'واجهة مشغل', SCADA: 'خادم SCADA', Relay: 'مرحل حماية', Historian: 'خادم بيانات تاريخية', Recorder: 'مسجل كاميرات', Broker: 'وسيط رسائل', Server: 'خادم', Workstation: 'محطة عمل', Camera: 'كاميرا', Gateway: 'بوابة' },
      sev: { critical: 'حرجة', high: 'عالية', medium: 'متوسطة', low: 'منخفضة', none: 'لا شيء مسجل' },
      lv: (l) => 'المستوى ' + l.slice(1),
      and: '، ', all: 'الكل', address: 'العنوان', ports: 'المنافذ', device: 'الجهاز', kindOf: 'النوع', levelOf: 'المستوى', weak: 'نقطة الضعف', weakest: 'أشد نقطة ضعف', grade: 'الخطورة', todo: 'ما العمل', devices: 'الأجهزة', tags: 'الوسوم',
      clean: 'لم تسجل عليه نقطة ضعف.', none: 'لا جهاز يطابق ما كتبته.',
      sample: (n) => `هذه محطة تبريد مركزية متخيلة فيها ${many(n, 'جهاز واحد', 'جهازان', 'أجهزة', 'جهازا', 'جهاز')}، وعناوينها محجوزة لأمثلة التوثيق، فلو نسخت الأمر وشغلته لم يصل إلى جهاز أحد.`,
      mine: (n) => `هذه قائمتك أنت وفيها ${many(n, 'جهاز واحد', 'جهازان', 'أجهزة', 'جهازا', 'جهاز')}، قرئت من الخدمة على هذا الجهاز.`,
      down: 'لم تجب الخدمة على المنفذ 8000، فالمعروض هنا ما زال المحطة المتخيلة.',
      facts: (n, time, control) => `يشمل الفحص ${over(n)}، ولا يقل وقته عن ${time}` + (control ? '، ولا تضف إليه وحدة تحكم إلا وما تديره متوقف.' : '.'),
      fast: (n) => `يشمل الفحص ${over(n)}، ولا يتمهل بين سؤال وآخر، فأبعده عن كل ما يتحكم في العملية.`,
      time: (m, s) => [m && many(m, 'دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة', 'دقيقة'), s && many(s, 'ثانية واحدة', 'ثانيتين', 'ثوان', 'ثانية', 'ثانية')].filter(Boolean).join(' و'),
      choose: 'اختر مستوى واحدا على الأقل.', copy: 'انسخ الأمر', copied: 'صار في الحافظة',
      shown: (a, b) => `المعروض ${a} من ${b}`,
      printed: (d) => `<bdi>FalconOT</bdi>، ${d}`,
      total: 'المجموع', sort: (w) => 'رتب بحسب ' + w, pick: 'الخطورة', nav: 'أقسام الصفحة', region: 'بحسب المستوى'
    }
  };
  const count = (n) => `${n} ${n === 1 ? 'device' : 'devices'}`;
  const over = (n) => `${many(n, 'جهازا واحدا', 'جهازين', 'أجهزة', 'جهازا', 'جهاز')} ويسأل${n === 1 ? 'ه' : n === 2 ? ' كلا منهما' : ' كلا منها'} عن ${PORTS} منفذ`;
  function many(n, one, two, few, lots, hundred) {
    const r = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    return n + ' ' + (r >= 3 && r <= 10 ? few : r > 10 ? lots : hundred);
  }

  const state = { assets: window.SAMPLE.assets, findings: window.SAMPLE.findings, own: false, down: false, at: '', sev: '', sort: 'level', turn: 1, find: '', levels: new Set(SERVERS) };
  const lang = () => (root.lang === 'ar' ? 'ar' : 'en');
  const t = () => WORDS[lang()];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
  // the sample is written in both languages, your own list in the one you wrote it in
  const word = (o, k) => (lang() === 'ar' && o[k + '_ar']) || o[k];
  const kind = (a) => t().kind[a.type] || a.type;
  const of = (id) => state.findings.filter((f) => f.asset_id === id).sort((a, b) => RANK.indexOf(a.severity) - RANK.indexOf(b.severity));
  const worst = (id) => (of(id)[0] || { severity: 'none' }).severity;
  const rank = (id) => (RANK.indexOf(worst(id)) + 1) || 9;
  const port = (p) => (SERVICE[p] ? `${p} ${SERVICE[p]}` : String(p));
  const address = (ip) => ip.split('.').reduce((n, x) => n * 256 + (+x || 0), 0);

  /* ---------- the plant ---------- */
  function board() {
    $('board').innerHTML = LEVELS.map((l) => {
      const row = state.assets.filter((a) => a.purdue === l);
      return `<section class="level"><h2><b>${t().lv(l)}</b><span>${t().level[l]}</span></h2><ul>` + row.map((a) => {
        const s = worst(a.id);
        return `<li><button type="button" class="dev ${s}" data-id="${esc(a.id)}" aria-pressed="${a.id === state.at}"><b>${esc(word(a, 'name'))}</b><span class="away">${t().sev[s]}</span></button></li>`;
      }).join('') + '</ul></section>';
    }).join('') + '<ul class="legend">' + [...RANK, 'none'].map((s) => `<li><i class="${s}"></i>${t().sev[s]}</li>`).join('') + '</ul>';
  }
  function card() {
    const a = state.assets.find((x) => x.id === state.at);
    if (!a) { $('card').innerHTML = ''; return; }
    const list = of(a.id);
    $('card').innerHTML = `<h2>${esc(word(a, 'name'))}</h2><dl><dt>${t().levelOf}</dt><dd>${esc(a.purdue.slice(1))}</dd><dt>${t().kindOf}</dt><dd>${esc(kind(a))}</dd><dt>${t().address}</dt><dd>${ltr(a.ip)}</dd><dt>${t().ports}</dt><dd>${(a.ports || []).map((p) => ltr(port(p))).join('<br>')}</dd></dl>` +
      (list.length ? list.map((f) => `<div class="found"><p class="sev ${f.severity}">${t().sev[f.severity]}</p><h3>${esc(word(f, 'title'))}</h3><p>${esc(word(f, 'remediation'))}</p></div>`).join('') : `<p class="found">${t().clean}</p>`);
  }
  function note() {
    $('note').textContent = (state.down ? t().down + ' ' : '') + (state.own ? t().mine : t().sample)(state.assets.length);
  }

  /* ---------- what is weak ---------- */
  function weak() {
    const n = (s) => state.findings.filter((f) => !s || f.severity === s).length;
    $('picks').setAttribute('aria-label', t().pick);
    $('picks').innerHTML = ['', ...RANK].map((s) => `<button type="button" data-sev="${s}" aria-pressed="${s === state.sev}">${s ? t().sev[s] : t().all} <span>${n(s)}</span></button>`).join('');
    const list = state.findings.filter((f) => !state.sev || f.severity === state.sev).sort((a, b) => RANK.indexOf(a.severity) - RANK.indexOf(b.severity));
    const head = [t().grade, t().weak, t().device, t().todo];
    $('weak-table').innerHTML = `<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>` + list.map((f) => {
      const a = state.assets.find((x) => x.id === f.asset_id);
      return `<tr><td data-h="${head[0]}"><span class="sev ${f.severity}">${t().sev[f.severity]}</span></td><td data-h="${head[1]}"><b>${esc(word(f, 'title'))}</b></td><td data-h="${head[2]}">${esc(a ? word(a, 'name') : f.asset_id)}</td><td data-h="${head[3]}">${esc(word(f, 'remediation'))}</td></tr>`;
    }).join('') + '</tbody>';
  }

  /* ---------- the plan, by the same rules as scanner/plan.py ---------- */
  function plan() {
    const versions = document.querySelector('[name=how]:checked').value === 'versions';
    $('level-ticks').innerHTML = LEVELS.map((l) => {
      const off = versions && !SERVERS.includes(l), n = state.assets.filter((a) => a.purdue === l).length;
      return `<label class="tick"><input type="checkbox" value="${l}"${off ? ' disabled' : ''}${!off && state.levels.has(l) ? ' checked' : ''}><span>${t().lv(l)}${t().and}${t().level[l]} <small>${many(n, ...(lang() === 'ar' ? ['جهاز واحد', 'جهازان', 'أجهزة', 'جهازا', 'جهاز'] : ['1 device', '2 devices', 'devices', 'devices', 'devices']))}</small></span></label>`;
    }).join('');
    const levels = LEVELS.filter((l) => state.levels.has(l) && (!versions || SERVERS.includes(l)));
    const hosts = state.assets.filter((a) => levels.includes(a.purdue)).map((a) => a.ip);
    const timeout = versions ? HOST_TIMEOUT : Math.max(HOST_TIMEOUT, 3 * PORTS * DELAY);
    const how = versions ? '-sS -sV' : `-sT --max-hostgroup 1 --max-parallelism 1 --max-retries 1 --scan-delay ${DELAY}ms`;
    // an option stays on one line with its value
    const line = hosts.length ? `nmap -n -Pn ${how} --top-ports ${PORTS} --host-timeout ${timeout}ms ${hosts.join(' ')}` : '';
    $('command').innerHTML = line.replace(/--\S+ \w+|\S+/g, (w) => `<span>${esc(w)}</span>`);
    $('command').hidden = $('copy').hidden = !hosts.length;
    $('copy').textContent = t().copy;
    const least = Math.round(hosts.length * PORTS * DELAY / 1000);
    const control = levels.some((l) => !SERVERS.includes(l));
    $('facts').textContent = !hosts.length ? t().choose : versions ? t().fast(hosts.length) : t().facts(hosts.length, t().time(Math.floor(least / 60), least % 60), control);
  }

  /* ---------- the list ---------- */
  const COLS = [['name', 'device'], ['ip', 'address'], ['kind', 'kindOf'], ['level', 'levelOf'], ['', 'ports'], ['weak', 'weakest']];
  const VALUE = { name: (a) => word(a, 'name'), ip: (a) => address(a.ip), kind, level: (a) => LEVELS.indexOf(a.purdue), weak: (a) => rank(a.id) };
  function devices() {
    const q = state.find.trim().toLowerCase();
    const list = state.assets.filter((a) => !q || [a.name, a.name_ar, a.ip, a.type, kind(a), ...(a.tags || []), ...(a.ports || []).map(port)].join(' ').toLowerCase().includes(q));
    const get = VALUE[state.sort];
    list.sort((a, b) => { const x = get(a), y = get(b); return state.turn * (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), lang(), { numeric: true })); });
    $('shown').textContent = t().shown(list.length, state.assets.length);
    $('device-table').innerHTML = '<thead><tr>' + COLS.map(([k, w]) => (k ? `<th scope="col" aria-sort="${k !== state.sort ? 'none' : state.turn > 0 ? 'ascending' : 'descending'}"><button type="button" data-sort="${k}" title="${t().sort(t()[w])}">${t()[w]}</button></th>` : `<th scope="col">${t()[w]}</th>`)).join('') + '</tr></thead><tbody>' +
      (list.length ? list.map((a) => {
        const s = worst(a.id);
        return `<tr><td data-h="${t().device}"><b>${esc(word(a, 'name'))}</b></td><td data-h="${t().address}">${ltr(a.ip)}</td><td data-h="${t().kindOf}">${esc(kind(a))}</td><td data-h="${t().levelOf}">${esc(a.purdue.slice(1))}</td><td data-h="${t().ports}">${(a.ports || []).map((p) => ltr(port(p))).join(t().and)}</td><td data-h="${t().weakest}">${s === 'none' ? `<span class="soft">${t().sev.none}</span>` : `<span class="sev ${s}">${t().sev[s]}</span>`}</td></tr>`;
      }).join('') : `<tr><td colspan="6">${t().none}</td></tr>`) + '</tbody>';
  }
  function csv() {
    // a cell that starts like a formula gets a quote before it, so a spreadsheet reads it as text
    const cell = (v) => '"' + String(v ?? '').replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""') + '"';
    const rows = [['device', 'address', 'kindOf', 'levelOf', 'ports', 'tags', 'weakest'].map((k) => t()[k]), ...state.assets.map((a) => [word(a, 'name'), a.ip, kind(a), a.purdue.slice(1), (a.ports || []).join(' '), (a.tags || []).join(' '), t().sev[worst(a.id)]])];
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
    link.download = 'falconot-devices.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  /* ---------- by level, and the printed page ---------- */
  function byLevel() {
    const row = (name, list) => {
      const ids = new Set(list.map((a) => a.id));
      return `<tr><th scope="row">${name}</th><td>${list.length}</td>` + RANK.map((s) => { const n = state.findings.filter((f) => ids.has(f.asset_id) && f.severity === s).length; return `<td class="${n ? '' : 'soft'}">${n}</td>`; }).join('') + '</tr>';
    };
    $('by-level').innerHTML = `<thead><tr><th scope="col">${t().levelOf}</th><th scope="col">${t().devices}</th>${RANK.map((s) => `<th scope="col">${t().sev[s]}</th>`).join('')}</tr></thead><tbody>` + LEVELS.map((l) => row(`${esc(l.slice(1))} <span>${t().level[l]}</span>`, state.assets.filter((a) => a.purdue === l))).join('') + `</tbody><tfoot>${row(t().total, state.assets)}</tfoot>`;
    $('printed').innerHTML = t().printed(new Date().toLocaleDateString(lang() === 'ar' ? 'ar-KW-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
  }

  function draw() {
    document.querySelector('.links').setAttribute('aria-label', t().nav);
    document.querySelector('#report .scroll').setAttribute('aria-label', t().region);
    if (!state.assets.some((a) => a.id === state.at)) state.at = (state.assets.slice().sort((a, b) => rank(a.id) - rank(b.id))[0] || {}).id || '';
    board(); card(); note(); weak(); plan(); devices(); byLevel();
  }

  /* ---------- your own list, only on this machine ---------- */
  async function load(own) {
    state.down = false;
    if (own) {
      try {
        const read = (path) => fetch('http://localhost:8000/api/assets' + path).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
        [state.assets, state.findings] = await Promise.all([read(''), read('/findings')]);
      } catch (e) { own = false; state.down = true; $('own').checked = false; }
    }
    if (!own) { state.assets = window.SAMPLE.assets; state.findings = window.SAMPLE.findings; }
    state.own = own;
    draw();
  }
  if (['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8080') $('own-row').hidden = false;

  /* ---------- the controls ---------- */
  function speak(l) { root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; draw(); }
  $('lang').addEventListener('click', () => { const l = lang() === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('falconot-lang', l); } catch (e) { /* storage is off, so it is not remembered */ } speak(l); });
  $('own').addEventListener('change', (e) => load(e.target.checked));
  $('board').addEventListener('click', (e) => {
    const b = e.target.closest('.dev');
    if (!b) return;
    state.at = b.dataset.id;
    document.querySelectorAll('.dev').forEach((n) => n.setAttribute('aria-pressed', n === b));
    card();
    if (matchMedia('(max-width: 900px)').matches) $('card').scrollIntoView({ block: 'nearest' });
  });
  $('picks').addEventListener('click', (e) => { const b = e.target.closest('[data-sev]'); if (!b) return; state.sev = b.dataset.sev; weak(); $('picks').querySelector('[aria-pressed=true]').focus(); });
  $('how').addEventListener('change', plan);
  $('levels').addEventListener('change', (e) => { const l = e.target.value; if (e.target.checked) state.levels.add(l); else state.levels.delete(l); plan(); $('levels').querySelector(`[value="${l}"]`).focus(); });
  $('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('command').textContent); $('copy').textContent = t().copied; } catch (e) { getSelection().selectAllChildren($('command')); } });
  $('find').addEventListener('input', (e) => { state.find = e.target.value; devices(); });
  $('device-table').addEventListener('click', (e) => { const b = e.target.closest('[data-sort]'); if (!b) return; const k = b.dataset.sort; state.turn = k === state.sort ? -state.turn : 1; state.sort = k; devices(); $('device-table').querySelector(`[data-sort="${k}"]`).focus(); });
  $('csv').addEventListener('click', csv);
  $('print').addEventListener('click', () => { state.sev = ''; weak(); print(); });

  let l = 'en';
  try { l = localStorage.getItem('falconot-lang') || l; } catch (e) { /* storage is off */ }
  speak(l === 'ar' ? 'ar' : 'en');
})();
