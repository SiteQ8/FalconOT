window.SAMPLE = {
 "assets": [
  {
   "id": "jump-host",
   "name": "Jump host",
   "name_ar": "خادم القفز",
   "ip": "203.0.113.130",
   "type": "Server",
   "purdue": "L3.5",
   "ports": [
    443,
    3389
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "history-copy",
   "name": "History replica",
   "name_ar": "نسخة البيانات التاريخية",
   "ip": "203.0.113.131",
   "type": "Historian",
   "purdue": "L3.5",
   "ports": [
    443
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "update-relay",
   "name": "Update server",
   "name_ar": "خادم التحديثات",
   "ip": "203.0.113.132",
   "type": "Server",
   "purdue": "L3.5",
   "ports": [
    443,
    8530
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "meter-broker",
   "name": "Meter broker",
   "name_ar": "وسيط قراءات العدادات",
   "ip": "203.0.113.133",
   "type": "Broker",
   "purdue": "L3.5",
   "ports": [
    1883,
    8883
   ],
   "tags": [
    "IoT"
   ]
  },
  {
   "id": "history",
   "name": "History server",
   "name_ar": "خادم البيانات التاريخية",
   "ip": "203.0.113.100",
   "type": "Historian",
   "purdue": "L3",
   "ports": [
    443,
    1433
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "eng-station",
   "name": "Engineering station",
   "name_ar": "محطة المهندسين",
   "ip": "203.0.113.101",
   "type": "Workstation",
   "purdue": "L3",
   "ports": [
    445,
    3389
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "backup",
   "name": "Backup server",
   "name_ar": "خادم النسخ الاحتياطي",
   "ip": "203.0.113.102",
   "type": "Server",
   "purdue": "L3",
   "ports": [
    22,
    445
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "video",
   "name": "Video recorder",
   "name_ar": "مسجل الكاميرات",
   "ip": "203.0.113.103",
   "type": "Recorder",
   "purdue": "L3",
   "ports": [
    80,
    554
   ],
   "tags": [
    "IoT"
   ]
  },
  {
   "id": "camera",
   "name": "Pump hall camera",
   "name_ar": "كاميرا قاعة المضخات",
   "ip": "203.0.113.104",
   "type": "Camera",
   "purdue": "L3",
   "ports": [
    80,
    554
   ],
   "tags": [
    "IoT"
   ]
  },
  {
   "id": "scada-a",
   "name": "SCADA server A",
   "name_ar": "خادم SCADA الأول",
   "ip": "203.0.113.70",
   "type": "SCADA",
   "purdue": "L2",
   "ports": [
    443,
    4840
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "scada-b",
   "name": "SCADA server B",
   "name_ar": "خادم SCADA الثاني",
   "ip": "203.0.113.71",
   "type": "SCADA",
   "purdue": "L2",
   "ports": [
    443,
    4840
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "op-1",
   "name": "Operator station 1",
   "name_ar": "محطة المشغل 1",
   "ip": "203.0.113.72",
   "type": "HMI",
   "purdue": "L2",
   "ports": [
    3389
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "op-2",
   "name": "Operator station 2",
   "name_ar": "محطة المشغل 2",
   "ip": "203.0.113.73",
   "type": "HMI",
   "purdue": "L2",
   "ports": [
    3389
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "chiller-panel",
   "name": "Chiller panel",
   "name_ar": "شاشة المبردات",
   "ip": "203.0.113.74",
   "type": "HMI",
   "purdue": "L2",
   "ports": [
    80,
    5900
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "building",
   "name": "Building server",
   "name_ar": "خادم إدارة المبنى",
   "ip": "203.0.113.75",
   "type": "Server",
   "purdue": "L2",
   "ports": [
    443,
    47808
   ],
   "tags": [
    "OT"
   ]
  },
  {
   "id": "chiller-1",
   "name": "Chiller 1 controller",
   "name_ar": "وحدة تحكم المبرد 1",
   "ip": "203.0.113.40",
   "type": "PLC",
   "purdue": "L1",
   "ports": [
    502
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "chiller-2",
   "name": "Chiller 2 controller",
   "name_ar": "وحدة تحكم المبرد 2",
   "ip": "203.0.113.41",
   "type": "PLC",
   "purdue": "L1",
   "ports": [
    502
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "tower",
   "name": "Cooling tower controller",
   "name_ar": "وحدة تحكم برج التبريد",
   "ip": "203.0.113.42",
   "type": "PLC",
   "purdue": "L1",
   "ports": [
    102
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "pumps",
   "name": "Pump station controller",
   "name_ar": "وحدة تحكم المضخات",
   "ip": "203.0.113.43",
   "type": "PLC",
   "purdue": "L1",
   "ports": [
    80,
    502
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "water",
   "name": "Water treatment controller",
   "name_ar": "وحدة تحكم معالجة المياه",
   "ip": "203.0.113.44",
   "type": "PLC",
   "purdue": "L1",
   "ports": [
    44818
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "relay",
   "name": "Protection relay",
   "name_ar": "مرحل الحماية الكهربائية",
   "ip": "203.0.113.45",
   "type": "Relay",
   "purdue": "L1",
   "ports": [
    23,
    102
   ],
   "tags": [
    "OT",
    "ICS"
   ]
  },
  {
   "id": "flow",
   "name": "Flow gateway",
   "name_ar": "بوابة قياس التدفق",
   "ip": "203.0.113.10",
   "type": "Gateway",
   "purdue": "L0",
   "ports": [
    1883
   ],
   "tags": [
    "IoT"
   ]
  },
  {
   "id": "vibration",
   "name": "Vibration gateway",
   "name_ar": "بوابة قياس الاهتزاز",
   "ip": "203.0.113.11",
   "type": "Gateway",
   "purdue": "L0",
   "ports": [
    22,
    1883
   ],
   "tags": [
    "IoT"
   ]
  },
  {
   "id": "meters",
   "name": "Energy meter gateway",
   "name_ar": "بوابة عدادات الكهرباء",
   "ip": "203.0.113.12",
   "type": "Gateway",
   "purdue": "L0",
   "ports": [
    161,
    502
   ],
   "tags": [
    "IoT"
   ]
  }
 ],
 "findings": [
  {
   "asset_id": "relay",
   "severity": "critical",
   "title": "Telnet is on, with the password it was shipped with",
   "remediation": "Turn Telnet off and change the password at the next planned stop. Until then, block port 23 at the switch.",
   "title_ar": "خدمة Telnet تعمل بكلمة المرور التي جاء بها الجهاز",
   "remediation_ar": "أوقف Telnet وبدل كلمة المرور في أول توقف مجدول، واحجب المنفذ 23 في محول الشبكة إلى ذلك الحين."
  },
  {
   "asset_id": "jump-host",
   "severity": "critical",
   "title": "Remote access asks for a password only",
   "remediation": "Ask for a second factor, and let a vendor in only during the agreed hours.",
   "title_ar": "الدخول من خارج المحطة بكلمة مرور وحدها",
   "remediation_ar": "اطلب عاملا ثانيا، ولا تسمح بدخول المورد إلا في ساعات العمل المتفق عليها."
  },
  {
   "asset_id": "chiller-1",
   "severity": "high",
   "title": "Any machine on the network can write to it over Modbus",
   "remediation": "Modbus does not ask who gives the order, so let only the two SCADA servers reach port 502.",
   "title_ar": "أي جهاز على الشبكة يستطيع أن يكتب إليها عبر Modbus",
   "remediation_ar": "لا يسأل Modbus عن هوية من يأمره، فلا تسمح بالوصول إلى المنفذ 502 إلا لخادمي SCADA."
  },
  {
   "asset_id": "chiller-2",
   "severity": "high",
   "title": "Any machine on the network can write to it over Modbus",
   "remediation": "Modbus does not ask who gives the order, so let only the two SCADA servers reach port 502.",
   "title_ar": "أي جهاز على الشبكة يستطيع أن يكتب إليها عبر Modbus",
   "remediation_ar": "لا يسأل Modbus عن هوية من يأمره، فلا تسمح بالوصول إلى المنفذ 502 إلا لخادمي SCADA."
  },
  {
   "asset_id": "pumps",
   "severity": "high",
   "title": "Its web page shows the set points without asking for a password",
   "remediation": "Turn the page off, or let only the engineering station open it.",
   "title_ar": "صفحة الويب فيها تعرض قيم الضبط بلا كلمة مرور",
   "remediation_ar": "أوقف الصفحة، أو لا تسمح بفتحها إلا من محطة المهندسين."
  },
  {
   "asset_id": "chiller-panel",
   "severity": "high",
   "title": "VNC gives the screen to anyone who connects",
   "remediation": "Set a password, and let only the two operator stations connect.",
   "title_ar": "خدمة VNC تسلم الشاشة لكل من يتصل",
   "remediation_ar": "ضع لها كلمة مرور، ولا تسمح بالاتصال بها إلا من محطتي المشغلين."
  },
  {
   "asset_id": "flow",
   "severity": "high",
   "title": "It takes readings from anyone who sends them",
   "remediation": "Give each sensor its own user name and refuse a sender that has none.",
   "title_ar": "تقبل القراءات من أي مرسل",
   "remediation_ar": "امنح كل مستشعر اسم مستخدم خاصا به، وارفض من يرسل بلا اسم."
  },
  {
   "asset_id": "scada-b",
   "severity": "high",
   "title": "Its operating system gets no more updates",
   "remediation": "Let it run only the programs it needs, and plan its replacement.",
   "title_ar": "نظام تشغيله لم تعد تصدر له تحديثات",
   "remediation_ar": "لا تسمح فيه إلا بالبرامج التي يحتاج إليها، وضع خطة لاستبداله."
  },
  {
   "asset_id": "eng-station",
   "severity": "high",
   "title": "Remote Desktop can be reached from the offices",
   "remediation": "Let it in through the jump host and from nowhere else.",
   "title_ar": "سطح المكتب البعيد فيها متاح من شبكة المكاتب",
   "remediation_ar": "لا تسمح بالوصول إليها إلا عبر خادم القفز."
  },
  {
   "asset_id": "tower",
   "severity": "medium",
   "title": "Its program can be read without a password",
   "remediation": "Turn on the read protection of the controller and keep a copy of the program on the backup server.",
   "title_ar": "يقرأ أي متصل برنامجها بلا كلمة مرور",
   "remediation_ar": "شغل حماية القراءة فيها، واحتفظ بنسخة من البرنامج في خادم النسخ الاحتياطي."
  },
  {
   "asset_id": "building",
   "severity": "medium",
   "title": "BACnet answers machines outside the building network",
   "remediation": "Put a BACnet router between the two networks and pass only what SCADA reads.",
   "title_ar": "خدمة BACnet تجيب أجهزة من خارج شبكة المبنى",
   "remediation_ar": "ضع موجه BACnet بين الشبكتين، ولا تمرر إلا ما يقرؤه نظام SCADA."
  },
  {
   "asset_id": "meters",
   "severity": "medium",
   "title": "SNMP answers to the community name public",
   "remediation": "Change the name, and move to SNMPv3 if the gateway supports it.",
   "title_ar": "خدمة SNMP تجيب من يسألها بالاسم public",
   "remediation_ar": "بدل الاسم، وانتقل إلى SNMPv3 إذا كانت البوابة تدعمه."
  },
  {
   "asset_id": "video",
   "severity": "medium",
   "title": "The recorder has had no update since 2021",
   "remediation": "Update it, and keep the cameras off the control network.",
   "title_ar": "آخر تحديث للمسجل في 2021",
   "remediation_ar": "ثبت آخر تحديث له، وأبق الكاميرات خارج شبكة التحكم."
  },
  {
   "asset_id": "meter-broker",
   "severity": "medium",
   "title": "Port 1883 is still open beside 8883",
   "remediation": "Close 1883 when the last meter has moved to TLS.",
   "title_ar": "المنفذ 1883 ما زال مفتوحا إلى جانب 8883",
   "remediation_ar": "أغلق المنفذ 1883 بعد أن ينتقل آخر عداد إلى TLS."
  },
  {
   "asset_id": "history-copy",
   "severity": "low",
   "title": "It still accepts TLS 1.0",
   "remediation": "Allow TLS 1.2 and later only.",
   "title_ar": "ما زالت تقبل TLS 1.0",
   "remediation_ar": "لا تقبل ما هو أقدم من TLS 1.2."
  },
  {
   "asset_id": "op-1",
   "severity": "low",
   "title": "All shifts share one account",
   "remediation": "Agree with the shift leaders on how a shift is handed over, then give each operator an account.",
   "title_ar": "حساب واحد لكل المناوبات",
   "remediation_ar": "اتفق مع رؤساء المناوبات على طريقة التسليم، ثم امنح كل مشغل حسابا."
  },
  {
   "asset_id": "vibration",
   "severity": "low",
   "title": "SSH accepts passwords",
   "remediation": "Accept keys only, and only from the engineering station.",
   "title_ar": "خدمة SSH تقبل كلمات المرور",
   "remediation_ar": "لا تقبل إلا المفاتيح، ولا تقبلها إلا من محطة المهندسين."
  }
 ]
};
