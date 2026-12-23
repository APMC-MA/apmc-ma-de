// ============================================================
// Events pflegen: hier neue Einträge ergänzen, sonst nichts anfassen.
// type: "pro" (Professional) oder "social" (Cultural & Social)
// link: Anmelde- oder Info-Link (leer = "Details folgen")
// Sprachen: Texte als {en:"…", de:"…", zh:"…"}; bei Stellen zusätzlich role_zh (chinesischer Titel, Original bleibt darunter sichtbar)
// img:  optional, Datei in img/events/
// signup:      optional, Link zum Anmelde-/Bewerbungsformular -> grüner Status "Anmeldung offen" + Button
//              ("Jetzt bewerben" bei Professional, "Jetzt anmelden" bei Social); der Link steht auch im Kalendereintrag
// signupOpen:  optional, ab wann die Anmeldung offen ist (JJJJ-MM-TT), vorher: "Anmeldung ab …"
// signupClose: optional, Anmeldeschluss (JJJJ-MM-TT), danach: "Anmeldung geschlossen"
//   Beispiel: { date:"2026-11-09", type:"pro", title:{…}, text:{…}, signup:"https://forms.gle/…", signupClose:"2026-11-05" }
// ============================================================
window.APMC_UPCOMING = [
  { date:"2026-11-06", type:"social", time:"19:00",
    title:{en:"APMC Game Night", de:"APMC Game Night", zh:"APMC 游戏之夜"},
    text:{en:"Quizzes and games in big and small groups, new faces and a break from studying. Bring snacks, sweets or drinks to share, ideally something from your home country. Afterwards we head to a few bars together. Come with friends or on your own, no gaming skills required. Location to be announced.",
          de:"Quizze und Spiele in großen und kleinen Gruppen, neue Leute und eine Pause vom Lernen. Bring Snacks, Süßes oder Getränke zum Teilen mit, am besten etwas aus deiner Heimat. Danach ziehen wir gemeinsam in ein paar Bars weiter. Komm mit Freund*innen oder allein, Spielerfahrung braucht es nicht. Ort folgt.",
          zh:"大小组的问答和游戏，结识新朋友，给学习放个假。请带些零食、甜点或饮料与大家分享，最好是来自你家乡的。活动结束后我们一起去几家酒吧。欢迎和朋友一起来，也可以一个人来，不需要游戏经验。地点待定。"},
    signup:"https://luma.com/mveaveef" },
  { date:"2026-11-14", type:"social", time:"19:00", end:"22:00",
    title:{en:"Running Cocktail – City Edition", de:"Running Cocktail – City Edition", zh:"流动鸡尾酒之夜 – 城市版"},
    text:{en:"Our first Running Cocktail Night: sign up in teams of two or three (friends who are not members are welcome). Each team hosts one round at home and visits two other stations. Afterwards we all head to Tiffany's Club. Sign-up deadline: 6 November.",
          de:"Unsere erste Running Cocktail Night: Meldet euch in Zweier- oder Dreierteams an (auch Freund*innen ohne Mitgliedschaft sind willkommen). Jedes Team richtet eine Runde bei sich zu Hause aus und besucht zwei andere Stationen. Danach geht es gemeinsam in den Tiffany's Club. Anmeldeschluss: 6. November.",
          zh:"我们的第一次流动鸡尾酒之夜：两到三人组队报名（非会员朋友也欢迎）。每队在家中主持一轮，并拜访另外两个站点。结束后大家一起去 Tiffany's Club。报名截止：11 月 6 日。"},
    signup:"https://forms.gle/sCiBMNo8quK4kp3f8", signupClose:"2026-11-06" }
];

// Geplante Vorhaben ohne festes Datum: erscheinen im Programm, solange dort kein Termin steht.
// when/title/text = Textschlüssel aus main.js, page = Seite, until = danach automatisch ausgeblendet (JJJJ-MM-TT)
window.APMC_PLANNED = [
  { page:"conference.html", when:"cf.eyebrow", title:"cf.title", text:"cf.lead", more:"cf.more", img:"img/events/fmt-hall.webp", until:"2027-03-31" }
];

// Vergangene Professional Events: org = Name, logo = Datei in img/partners/ (ohne .png, optional)
window.APMC_PAST_PRO = [
  { sem:"FSS26", items:[
    {org:"APMC", t:"China Summit: conference on China–Europe relations"} ]},
  { sem:"HWS25", items:[
    {org:"Samsung", logo:"samsung", t:"Office Visit"},
    {org:"Commerzbank", logo:"commerzbank", t:"Office Visit"},
    {org:"LBBW", logo:"lbbw", t:"Office Visit"} ]},
  { sem:"FSS25", items:[
    {org:"BASF", logo:"basf", t:"Keynote 'Green Transformation'"},
    {org:"AMA Mongolia", t:"Talk by Dean of Social Sciences Dr. Julian Dierkes"},
    {org:"LBBW", logo:"lbbw", t:"Office Visit"},
    {org:"Nintendo", t:"Office visit Frankfurt: keynote 'How Culture Shapes Our Business' & CV clinic"},
    {org:"Université Paris-Saclay", logo:"paris-saclay", t:"Visit"} ]},
  { sem:"HWS24", items:[
    {org:"LBBW", logo:"lbbw", t:"Keynote 'APAC als möglicher Wachstumstreiber für die deutsche Wirtschaft'"},
    {org:"Bank of China", logo:"bank-of-china", t:"Office Visit Frankfurt"},
    {org:"NIO", logo:"nio", t:"Office Visit Frankfurt"},
    {org:"Deloitte", logo:"deloitte", t:"Keynote 'Connecting Cultures Through Business'"},
    {org:"Würth", logo:"wuerth", t:"Keynote 'Unlocking Potential: A Deep Dive Into Würth's Asian Operations'"} ]},
  { sem:"FSS24", items:[
    {org:"LBBW", logo:"lbbw", t:"Keynote 'Adjusting To A New World Order'"},
    {org:"ADENI", t:"Keynote 'Unterstützung bei der Jobsuche mit Japan-/Ostasienbezug'"},
    {org:"APMC", t:"Asia-Pacific Talks"} ]},
  { sem:"HWS23", items:[
    {org:"Würth", logo:"wuerth", t:"Keynote 'How East Asia Opportunities Can Shape Your Path to Executive Leadership'"},
    {org:"SAP", logo:"sap", t:"Workshop 'Get Your CV Checked'"},
    {org:"BASF", logo:"basf", t:"Keynote 'Driving Circularity of Plastics at BASF'"} ]},
  { sem:"HWS22", items:[
    {org:"OAV", logo:"oav", t:"12th Young Leaders Conference"},
    {org:"JFY International", logo:"jfy", t:"Keynote 'Challenges & Opportunities of Working in Asia'"},
    {org:"LVMH Japan", t:"Keynote 'The Luxury Market in Japan and Asia'"},
    {org:"DAAD", t:"Keynote 'Living and Working in Vietnam'"} ]},
  { sem:"FSS22", items:[
    {org:"PwC", logo:"pwc", t:"Keynote 'Digital China: A Campfire Talk'"},
    {org:"Taylor Wessing", logo:"taylor-wessing", t:"Keynote 'How to Found a Company in China'"} ]}
];

// Vergangene Cultural & Social Events (nur Namen, Fotos kommen später)
window.APMC_PAST_SOCIAL = [
  { sem:"HWS26", items:["Kick-Off","Second Kick-Off","Potluck","A little taste of Chinese culture"] },
  { sem:"HWS25", items:["Heidelberg Trip","Kick-Off","Potluck"] },
  { sem:"FSS25", items:["Heidelberg Trip","Bubble Tea Event","Bingtanghulu Event"] },
  { sem:"HWS24", items:["Heidelberg Trip","Wine Hike","Kimbap Cooking"] },
  { sem:"FSS24", items:["Heidelberg Trip","Luisenpark Visit","Schwetzingen Trip","Homemade Bubble Tea"] },
  { sem:"HWS23", items:["Karting","Dumpling Cooking","Thai Cooking","Wine Hike in Schriesheim","Mannheim Christmas Market"] }
];

// ============================================================
// Job Wall: nur von David (später Marketing) freigegebene Stellen eintragen.
// Vorschläge kommen vom Scanner: ../jobwall-scanner/shortlists/
// Felder: org, role (Originaltitel), place (Text oder {en,de}), types: ["internship","working","thesis","abroad"]
//   partner:true = Partner/ehemaliger Speaker (wird oben angezeigt)
//   deadline:"JJJJ-MM-TT" (nach Ablauf automatisch ausgeblendet) oder deadlineNote:{en,de}
//   start, pay, lang, req, why: je {en,de}; pay nur, wenn in der Anzeige angegeben
//   abroad:{visa,housing,flight,support} je {en,de} – Pflicht bei Auslandspraktika
//   posted:"JJJJ-MM-TT" (falls bekannt), src:"partner"|"research", link (IMMER Original-Stellenseite der Firma, kein LinkedIn/Aggregator)
//   logo: Pfad in img/partners/ oder img/jobs/
//   added:"JJJJ-MM-TT" = Tag, an dem die Stelle online ging (7 Tage lang Badge „Neu“)
// Events (APMC_UPCOMING) optional: time:"19:00", end:"21:00", location:"Raum …" – für „Zum Kalender“
//   checked:"JJJJ-MM-TT" = zuletzt geprüft, dass die Ausschreibung online ist. Der Scanner setzt das bei jedem Lauf neu.
// Automatisch ausgeblendet wird eine Stelle, (a) am Tag nach der deadline oder
//   (b) ohne deadline, wenn checked älter als 21 Tage ist (Sicherheitsnetz, falls der Scanner ausfällt).
// ============================================================
window.APMC_JOBS_UPDATED = "2026-12-23";
window.APMC_JOBS = [
  

  { org:"Kia Europe", role:"Intern CX Product & Connected Car (all genders welcome)", role_zh:"客户体验产品与智能网联实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"],
    start:{en:"Six months recommended", de:"Sechs Monate empfohlen", zh:"建议实习六个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; additional languages are a plus", de:"Englisch fließend; weitere Sprachen von Vorteil", zh:"英语流利；会其他语言者优先"},
    req:{en:"Enrolled at an EU university for the whole internship; valid visa and unrestricted work permit for Germany", de:"Während des ganzen Praktikums an einer EU-Hochschule eingeschrieben; gültiges Visum und uneingeschränkte Arbeitserlaubnis für Deutschland", zh:"实习期间须在欧盟高校注册；持有效签证及德国无限制工作许可"},
    why:{en:"Korean carmaker's European headquarters: benchmark competitors and analyse the market for connected services and e-mobility.", de:"Europazentrale des koreanischen Autobauers: Wettbewerbsvergleiche und Marktanalysen zu Connected Services und E-Mobilität.", zh:"韩国汽车制造商的欧洲总部：开展智能网联服务和电动出行领域的竞品对标与市场分析。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-23", added:"2026-11-09", src:"research",
    link:"https://kia-europe.hirehive.com/intern-cx-product-connected-car-all-genders-welcome-frankfurt-am-main-QH1ylo" },

  { org:"Kia Europe", role:"Intern People & Organization (all genders welcome)", role_zh:"人力与组织实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"],
    start:{en:"From January 2027, at least 6 months, preferably up to 12", de:"Ab Januar 2027, mind. 6 Monate, bevorzugt bis zu 12", zh:"2027 年 1 月起，至少 6 个月，最好不超过 12 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; German is a plus", de:"Englisch fließend; Deutsch von Vorteil", zh:"英语流利；会德语者优先"},
    req:{en:"Enrolled at an EU university for the whole internship, preferably in Germany; valid visa and unrestricted work permit for Germany", de:"Während des ganzen Praktikums an einer EU-Hochschule eingeschrieben, bevorzugt in Deutschland; gültiges Visum und uneingeschränkte Arbeitserlaubnis für Deutschland", zh:"实习期间须在欧盟高校（最好是德国高校）注册；持有效签证及德国无限制工作许可"},
    why:{en:"Korean carmaker's European headquarters: work on employer branding, HR concepts and projects across 14 European markets.", de:"Europazentrale des koreanischen Autobauers: Employer Branding, HR-Konzepte und Projekte für 14 europäische Märkte.", zh:"韩国汽车制造商的欧洲总部：参与雇主品牌建设、人力资源方案及覆盖 14 个欧洲市场的项目。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-23", added:"2026-11-09", src:"research",
    link:"https://kia-europe.hirehive.com/intern-people-organization-all-genders-welcome-frankfurt-am-main-HmNrYV" },

{ org:"RSM Ebner Stolz", role:"Praktikant in der Wirtschaftsprüfung / Audit – China Desk (m/w/d)", role_zh:"审计实习生 – 中国业务部（China Desk）",
    place:{en:"Frankfurt am Main, Munich, Stuttgart, Reutlingen", de:"Frankfurt am Main, München, Stuttgart, Reutlingen", zh:"法兰克福、慕尼黑、斯图加特、罗伊特林根"}, types:["internship"],
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"German; Chinese is a plus but not required", de:"Deutsch; Chinesisch von Vorteil, aber kein Muss", zh:"德语；会中文者优先，但非必需"},
    req:{en:"From 3rd semester in economics or business, ideally finance, accounting or controlling; confident with Excel and PowerPoint", de:"Ab 3. Semester Wirtschaftswissenschaften, ideal Finance, Accounting oder Controlling; sicher in Excel und PowerPoint", zh:"经济或商科第 3 学期起，最好主修金融、会计或管理控制；熟练使用 Excel 和 PowerPoint"},
    why:{en:"Join the Chinese-speaking China Desk and support audits for Chinese clients in Germany.", de:"Mitarbeit im chinesischsprachigen China Desk bei Prüfungen für chinesische Mandanten in Deutschland.", zh:"加入讲中文的中国业务部（China Desk），为在德中国客户提供审计支持。"},
    checked:"2026-12-23", added:"2026-10-06", src:"research", logo:"img/jobs/rsm-ebner-stolz.png", link:"https://www.ebnerstolz.de/de/karriere/stellenangebote/praktikant-in-der-wirtschaftspruefung-audit-china-desk-m-w-d-v34437.html" },

  { org:"AHK Japan", role:"Internship Communications", role_zh:"传播实习",
    place:{en:"Tokyo, Japan", de:"Tokio, Japan", zh:"日本东京"}, types:["internship","abroad"],
    start:{en:"From May 2027, 6 months", de:"Ab Mai 2027, 6 Monate", zh:"2027 年 5 月起，为期 6 个月"},
    deadlineNote:{en:"Rolling; position open from April 2027 according to AHK", de:"Laufend; laut AHK ab April 2027 frei", zh:"滚动招聘；据商会信息，2027 年 4 月起空缺"},
    pay:{en:"¥85,000 per month plus up to ¥15,000 for commuting", de:"85.000 Yen im Monat plus bis zu 15.000 Yen Fahrtkosten", zh:"每月 85,000 日元，另有最多 15,000 日元交通补贴"},
    lang:{en:"Native German, business English, basic Japanese", de:"Deutsch muttersprachlich, Englisch verhandlungssicher, Japanisch-Grundkenntnisse", zh:"德语为母语，商务英语，基础日语"},
    req:{en:"Enrolled students (mandatory internships preferred); very good MS Office skills. Apply by email to praktikum@dihkj.or.jp", de:"Eingeschriebene Studierende (Pflichtpraktikum bevorzugt); sehr gute MS-Office-Kenntnisse. Bewerbung per Mail an praktikum@dihkj.or.jp", zh:"在读学生（必修实习优先）；熟练使用 MS Office。请发送邮件至 praktikum@dihkj.or.jp 申请"},
    why:{en:"The German Chamber of Commerce in Japan: communications at the heart of German–Japanese business.", de:"Die Deutsche Industrie- und Handelskammer in Japan: Kommunikation mitten im deutsch-japanischen Wirtschaftsaustausch.", zh:"日本德国商会：在德日商业往来的核心从事传播工作。"},
    abroad:{
      visa:{en:"Required. AHK Japan provides the Certificate of Eligibility and supporting documents; you apply at the Japanese embassy.", de:"Erforderlich. AHK Japan stellt das Certificate of Eligibility und die Unterlagen, den Antrag stellst du bei der japanischen Botschaft.", zh:"需要签证。日本德国商会提供在留资格认定证明书及相关材料；由你本人向日本使馆申请。"},
      housing:{en:"Not provided – you find your own. AHK estimates living costs of at least €1,500 per month incl. rent.", de:"Nicht gestellt, du suchst selbst. Die AHK rechnet mit mind. 1.500 € Lebenshaltung im Monat inkl. Miete.", zh:"不提供——需自行寻找。商会估计含房租的生活费每月至少 1,500 欧元。"},
      flight:{en:"Not covered", de:"Wird nicht übernommen", zh:"不承担"},
      support:{en:"No insurance through AHK – check your own cover (health, accident, liability)", de:"Keine Versicherung über die AHK – eigenen Schutz prüfen (Kranken-, Unfall-, Haftpflicht)", zh:"商会不提供保险——请自行确认保险（健康、意外、责任险）"} },
    checked:"2026-12-23", added:"2026-10-06", src:"research", logo:"img/jobs/ahk-japan.svg", link:"https://japan.ahk.de/en/job-training/internship-at-ahk-japan" },

  // ---- Neu am 18.12.2026 (Scanner-Vorschläge vom 03.12., 14.12., 17.12., von David freigegeben) ----
  { org:"Kia Europe", role:"Intern Market Management (all genders welcome)", role_zh:"市场管理实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], posted:"2026-11-27",
    start:{en:"At least 6 months, extension up to 12 possible", de:"Mind. 6 Monate, Verlängerung bis 12 möglich", zh:"至少 6 个月，可延长至 12 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; another European language is a plus", de:"Englisch fließend; weitere europäische Sprache von Vorteil", zh:"英语流利；会另一门欧洲语言者优先"},
    req:{en:"Bachelor's or Master's in economics, business or engineering; enrolled at an EU university for the whole internship; work permit for Germany; Excel, PowerPoint, Tableau", de:"Bachelor oder Master VWL, BWL oder Ingenieurwesen; während des ganzen Praktikums an einer EU-Hochschule eingeschrieben; Arbeitserlaubnis für Deutschland; Excel, PowerPoint, Tableau", zh:"经济、商科或工程专业本科或硕士；实习期间须在欧盟高校注册；具备德国工作许可；熟悉 Excel、PowerPoint 和 Tableau"},
    why:{en:"Korean carmaker's European headquarters: market analysis, forecasting and business planning for almost 40 markets.", de:"Europazentrale des koreanischen Autobauers: Marktanalysen, Forecasting und Business Planning für fast 40 Märkte.", zh:"韩国汽车制造商的欧洲总部：为近 40 个市场开展市场分析、预测和业务规划。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-23", added:"2026-12-03", src:"research",
    link:"https://kia-europe.hirehive.com/intern-market-management-all-genders-welcome-frankfurt-am-main-nbnlT2" },

  { org:"Simon-Kucher", role:"Praktikum Associate Consultant (m/w/d) - Schwerpunkt Asien-Markt", role_zh:"助理顾问实习生（亚洲市场方向）",
    place:{en:"Frankfurt am Main and other German offices", de:"Frankfurt am Main und weitere deutsche Büros", zh:"法兰克福及德国其他办公室"}, types:["internship"],
    start:{en:"At least 10 weeks", de:"Mind. 10 Wochen", zh:"至少 10 周"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent Chinese, Japanese or Korean (C1); business-fluent German and English", de:"Chinesisch, Japanisch oder Koreanisch fließend (C1); Deutsch und Englisch verhandlungssicher", zh:"中文、日语或韩语流利（C1）；德语和英语达商务流利水平"},
    req:{en:"Advanced Bachelor's or Master's in business, psychology, engineering or natural sciences; first internships in or close to consulting; Excel and PowerPoint", de:"Fortgeschrittener Bachelor oder Master Wirtschaft, Psychologie, Ingenieur- oder Naturwissenschaften; erste Praktika in oder nahe der Beratung; Excel und PowerPoint", zh:"商科、心理学、工程或自然科学专业本科高年级或硕士；有咨询或相关领域实习经历；熟悉 Excel 和 PowerPoint"},
    why:{en:"Management consultancy looking for students with East Asian languages for automotive client projects.", de:"Unternehmensberatung sucht Studierende mit ostasiatischen Sprachen für Kundenprojekte im Automotive-Sektor.", zh:"管理咨询公司招募掌握东亚语言的学生参与汽车行业客户项目。"},
    checked:"2026-12-03", added:"2026-12-03", src:"research",
    link:"https://simon-kucher.csod.com/ux/ats/careersite/6/home/requisition/4100?c=simon-kucher" },

  { org:"SMBC", role:"Internship Corporate and Investment Banking (m/w/d)", role_zh:"企业与投资银行业务实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], posted:"2026-12-02",
    start:{en:"January 2027 or as soon as possible after, at least 3 months", de:"Januar 2027 oder so bald wie möglich, mind. 3 Monate", zh:"2027 年 1 月或之后尽快开始，至少 3 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent German and English", de:"Deutsch und Englisch fließend", zh:"德语和英语流利"},
    req:{en:"Strong academic background in business or finance; MS Office (Excel, Word, PowerPoint); corporate finance or banking experience is a plus", de:"Starker akademischer Hintergrund in BWL oder Finance; MS Office (Excel, Word, PowerPoint); Erfahrung in Corporate Finance oder Banking von Vorteil", zh:"商科或金融专业背景扎实；熟练使用 MS Office（Excel、Word、PowerPoint）；有公司金融或银行经验者优先"},
    why:{en:"Japanese major bank SMBC: client coverage, credit analysis and transactions for large corporate clients.", de:"Japanische Großbank SMBC: Kundenbetreuung, Kreditanalysen und Transaktionen für große Firmenkunden.", zh:"日本大型银行三井住友银行：参与大型企业客户服务、信贷分析和交易。"},
    checked:"2026-12-23", added:"2026-12-14", src:"research",
    link:"https://careersemea.smbcgroup.com/job/Frankfurt-Internship-Corporate-and-Investment-Banking-%28mwd%29-HE-60311/1453713033/" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Finance", role_zh:"2027 年夏/秋季实习 – 财务",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months between 1 May and 30 Nov 2027 (5–6 months across the summer, or autumn only)", de:"3–6 Monate zwischen 1. Mai und 30. Nov. 2027 (5–6 Monate über den Sommer oder nur Herbst)", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月（跨夏季 5–6 个月，或仅秋季）"},
    lang:{en:"Fluent German (C2) and advanced English", de:"Deutsch fließend (C2) und sehr gutes Englisch", zh:"德语流利（C2），英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience; confident with Excel and PowerPoint. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung; sicher in Excel und PowerPoint. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月；熟练使用 Excel 和 PowerPoint。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Planning, reporting and treasury at a listed asset manager, working with teams from the US to Asia-Pacific.", de:"Planung, Reporting und Treasury bei einem börsennotierten Asset Manager, mit Teams von den USA bis Asien-Pazifik.", zh:"在上市资产管理公司参与规划、报告和资金管理，与从美国到亚太地区的团队合作。"},
    checked:"2026-12-23", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-summer-fall-internship---finance---frankfurt" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Product Specialist & Strategy", role_zh:"2027 年夏/秋季实习 – 产品专家与战略",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months, starting between 1 May and 30 Nov 2027", de:"3–6 Monate, Start zwischen 1. Mai und 30. Nov. 2027", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月"},
    lang:{en:"Advanced German (C1) and English", de:"Sehr gutes Deutsch (C1) und Englisch", zh:"德语（C1）和英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Product strategy, business development and investment solutions at a global asset manager.", de:"Produktstrategie, Business Development und Anlagelösungen bei einem globalen Asset Manager.", zh:"在全球资产管理公司参与产品战略、业务拓展和投资解决方案工作。"},
    checked:"2026-12-23", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-dws-summer-fall-internship---product-specialist-strategy---frankfurt" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Product Management", role_zh:"2027 年夏/秋季实习 – 产品管理",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months, starting between 1 May and 30 Nov 2027", de:"3–6 Monate, Start zwischen 1. Mai und 30. Nov. 2027", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月"},
    lang:{en:"Intermediate German (B1/B2) and advanced English", de:"Deutsch B1/B2 und sehr gutes Englisch", zh:"德语中级（B1/B2），英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience; good MS Office, Excel and PowerPoint skills. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung; gute Kenntnisse in MS Office, Excel und PowerPoint. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月；良好的 MS Office、Excel 和 PowerPoint 技能。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Follow investment products through their full lifecycle at a global asset manager, with intermediate German being enough.", de:"Anlageprodukte über den ganzen Lebenszyklus begleiten, bei einem globalen Asset Manager; Deutsch auf B1/B2 reicht.", zh:"在全球资产管理公司参与投资产品的整个生命周期；德语达到 B1/B2 即可。"},
    checked:"2026-12-23", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-summer-fall-internship---product-management---frankfurt" },

  { org:"Mercedes-Benz", role:"Praktikant*in Controlling Zweit-/Drittkundengeschäft & Services China", role_zh:"中国业务财务控制实习生",
    place:{en:"Sindelfingen", de:"Sindelfingen", zh:"辛德尔芬根"}, types:["internship"], posted:"2026-12-07",
    start:{en:"From March 2027, 6 months", de:"Ab März 2027, 6 Monate", zh:"2027 年 3 月起，为期 6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Very good German and English", de:"Sehr gutes Deutsch und Englisch", zh:"德语和英语非常好"},
    req:{en:"Studies in business, economics, industrial engineering or similar; confident with MS Office; analytical mindset and intercultural skills", de:"Studium BWL, VWL, Wirtschaftsingenieurwesen o. ä.; sicher in MS Office; analytische Denkweise und interkulturelle Kompetenz", zh:"工商管理、经济学、工业工程或相关专业在读；熟练使用 MS Office；具备分析能力和跨文化能力"},
    why:{en:"Controlling for the China business: budget planning and projects with the joint venture Beijing Benz (BBAC).", de:"Controlling für das China-Geschäft: Budgetplanung und Projekte mit dem Joint Venture Beijing Benz (BBAC).", zh:"负责中国业务的财务控制：参与预算规划以及与合资企业北京奔驰（BBAC）的项目。"},
    checked:"2026-12-23", added:"2026-12-17", src:"research",
    link:"https://jobs.mercedes-benz.com/praktikantin-controlling-zweit-drittkundengeschaft-and-services-china-250078-mer0004bgz" },

  { org:"KPMG", role:"Praktikum International Country Practices - Audit (w/m/d)", role_zh:"国际国别业务审计实习生",
    place:{en:"Hamburg", de:"Hamburg", zh:"汉堡"}, types:["internship"],
    start:{en:"From April 2027", de:"Ab April 2027", zh:"2027 年 4 月起"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"German and English at C1 and/or another language", de:"Deutsch und Englisch auf C1-Niveau und/oder eine weitere Sprache", zh:"德语和英语达 C1 水平，和/或掌握另一门语言"},
    req:{en:"At least three completed semesters in business, economics or similar; a previous internship in audit or consulting; ideally work experience abroad; willingness to travel", de:"Mindestens drei abgeschlossene Fachsemester Wirtschaftswissenschaften o. ä.; vorheriges Praktikum in Wirtschaftsprüfung oder Beratung; idealerweise Arbeitserfahrung im Ausland; Reisebereitschaft", zh:"经济、商科或相关专业至少完成三个学期；曾在审计或咨询领域实习；最好有海外工作经验；愿意出差"},
    why:{en:"Big Four audit team focused on individual countries, including Japan and China.", de:"Big-Four-Prüfungsteam mit Fokus auf einzelne Länder, darunter Japan und China.", zh:"四大会计师事务所的审计团队，专注于包括日本和中国在内的特定国家业务。"},
    checked:"2026-12-21", added:"2026-12-17", src:"research",
    link:"https://jobs.kpmg.de/job/Hamburg-Praktikum-International-Country-Practices-Audit-(wmd)-20355/11944-de_DE/" },

  // ---- Neu am 18.12.2026: auf Davids Wunsch (Quelle: offizielle Fast-Retailing-Seite, gelesen am 18.12.2026) ----
  { org:"UNIQLO (Fast Retailing)", role:"Global Management Program 2027", role_zh:"优衣库全球管理项目 2027",
    place:{en:"Tokyo, Japan (Fast Retailing headquarters)", de:"Tokio, Japan (Konzernzentrale von Fast Retailing)", zh:"日本东京（迅销集团总部）"}, types:["abroad"], deadline:"2027-02-28",
    start:{en:"25–30 July 2027 (6 days on site; plan travel on 24 and 31 July). Offers by 30 May 2027", de:"25.–30. Juli 2027 (6 Tage vor Ort; An- und Abreise am 24. und 31. Juli einplanen). Zusagen bis 30. Mai 2027", zh:"2027 年 7 月 25 日至 30 日（现场 6 天，请预留 7 月 24 日和 31 日用于往返）。录取结果最迟 5 月 30 日公布"},
    deadlineNote:{en:"28 Feb 2027, 9:00 Japan time", de:"28. Feb. 2027, 9:00 Uhr japanischer Zeit", zh:"2027 年 2 月 28 日 9:00（日本时间）"},
    req:{en:"Undergraduate and postgraduate students from around the world with leadership and teamwork skills, who want to work in a multicultural environment and can attend the full programme in Tokyo. Selection: application, online assessment, online interviews (may vary by country)", de:"Bachelor- und Master-Studierende aus aller Welt mit Führungs- und Teamfähigkeit, die in einem multikulturellen Umfeld arbeiten möchten und das ganze Programm in Tokio besuchen können. Auswahl: Bewerbung, Online-Assessment, Online-Interviews (kann je nach Land variieren)", zh:"来自世界各地的本科生和研究生，具备领导力和团队合作能力，愿意在多元文化环境中工作，并能全程参加东京的项目。选拔流程：申请、线上测评、线上面试（各国可能有所不同）"},
    why:{en:"Six-day business programme at the headquarters of Asia's largest apparel retailer: sessions with global leaders, a store visit, a research task and a presentation to board management. Travel and hotel are paid.", de:"Sechs Tage Business-Programm in der Zentrale des größten asiatischen Modehändlers: Sessions mit Führungskräften, Filialbesuch, Recherche-Aufgabe und Präsentation vor dem Management. Reise und Hotel werden übernommen.", zh:"在亚洲最大服装零售商总部参加为期六天的商业项目：与全球管理者交流、门店参观、调研任务以及向董事会管理层汇报。差旅和酒店由主办方承担。"},
    abroad:{
      visa:{en:"Visa support is provided by the organiser", de:"Visa-Unterstützung durch den Veranstalter", zh:"主办方提供签证协助"},
      housing:{en:"Hotel during the programme is covered", de:"Hotel während des Programms wird übernommen", zh:"项目期间的酒店由主办方承担"},
      flight:{en:"Round-trip transportation to Japan is covered", de:"Hin- und Rückreise nach Japan wird übernommen", zh:"往返日本的交通由主办方承担"},
      support:{en:"Insurance during the programme period is covered; further benefits (\u201cetc.\u201d) are not specified on the official page", de:"Versicherung während des Programms ist abgedeckt; weitere Leistungen („etc.“) sind auf der offiziellen Seite nicht genannt", zh:"项目期间的保险由主办方承担；官方页面未说明其他福利（“etc.”）"} },
    checked:"2026-12-23", added:"2026-12-18", src:"research",
    link:"https://www.fastretailing.com/employment/en/uniqlo/graduate/gmp/" },

  { org:"BASF", partner:true, role:"Praktikum Strategy / Corporate Development PMO (m/w/d)", role_zh:"战略/企业发展项目管理办公室（PMO）实习生",
    place:{en:"Ludwigshafen am Rhein", de:"Ludwigshafen am Rhein", zh:"路德维希港"}, types:["internship"], posted:"2026-12-05",
    start:{en:"From June 2027, 3–6 months", de:"Ab Juni 2027, 3–6 Monate", zh:"2027 年 6 月起，为期 3–6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Presenting results in English and German", de:"Präsentation der Ergebnisse auf Englisch und Deutsch", zh:"能用英语和德语展示成果"},
    req:{en:"Studies in business or a technical field with above-average grades; first experience at a consultancy or similar environment; confident with Excel, PowerPoint and Teams", de:"Wirtschaftswissenschaftliches oder technisches Studium mit überdurchschnittlichen Noten; erste Berufserfahrung in einer Unternehmensberatung oder vergleichbarem Umfeld; sicherer Umgang mit Excel, PowerPoint und Teams", zh:"经济学或技术类专业，成绩优异；在咨询公司或类似环境有初步工作经验；熟练使用 Excel、PowerPoint 和 Teams"},
    why:{en:"APMC partner: help steer the BASF Group's global strategy implementation in the Corporate Center, with data analysis and board-level reporting.", de:"APMC-Partner: Mitarbeit an der Steuerung der globalen Konzernstrategie im Corporate Center, mit Datenanalysen und Aufbereitung für den Vorstand.", zh:"APMC 合作伙伴：在集团总部参与全球集团战略的落地与管控，负责数据分析并为董事会准备材料。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/partners/basf.png",
    link:"https://basf.jobs/dark_blue_EMEA/job/Ludwigshafen-am-Rhein-Praktikum-Strategy-Corporate-Development-PMO-%28mwd%29/1444789433/" },

  { org:"BASF", partner:true, role:"Internship Financing Subsidiaries & Joint Ventures (m/f/d)", role_zh:"子公司与合资企业融资实习生",
    place:{en:"Ludwigshafen am Rhein", de:"Ludwigshafen am Rhein", zh:"路德维希港"}, types:["internship"], posted:"2026-12-11",
    start:{en:"From April 2027, 3–6 months", de:"Ab April 2027, 3–6 Monate", zh:"2027 年 4 月起，为期 3–6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Excellent English and good German", de:"Sehr gutes Englisch und gutes Deutsch", zh:"英语优秀，德语良好"},
    req:{en:"Business administration with a focus on finance; strong affinity for numbers and analytical skills; ideally first internship experience; MS Office, especially Excel and PowerPoint", de:"BWL mit Schwerpunkt Finance; hohe Zahlenaffinität und analytische Stärke; idealerweise erste Praktika; MS Office, besonders Excel und PowerPoint", zh:"工商管理专业，侧重金融；对数字敏感、分析能力强；最好有实习经验；熟练使用 MS Office，尤其是 Excel 和 PowerPoint"},
    why:{en:"APMC partner: Corporate Finance at BASF, supporting financing decisions plus M&A and digitalisation projects for subsidiaries and joint ventures.", de:"APMC-Partner: Corporate Finance bei BASF, Unterstützung bei Finanzierungsentscheidungen sowie M&A- und Digitalisierungsprojekten für Tochtergesellschaften und Joint Ventures.", zh:"APMC 合作伙伴：巴斯夫集团财务部，协助子公司与合资企业的融资决策以及并购和数字化项目。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/partners/basf.png",
    link:"https://basf.jobs/job/Ludwigshafen-am-Rhein-Internship-Financing-Subsidiaries-&-Joint-Ventures-%28mfd%29/1465380033/" },

  { org:"BASF", partner:true, role:"Internship Counterparty Risk Management (m/f/d)", role_zh:"交易对手风险管理实习生",
    place:{en:"Ludwigshafen am Rhein", de:"Ludwigshafen am Rhein", zh:"路德维希港"}, types:["internship"], posted:"2026-11-25",
    start:{en:"From March 2027, 3–6 months", de:"Ab März 2027, 3–6 Monate", zh:"2027 年 3 月起，为期 3–6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Convincing English, written and spoken", de:"Überzeugendes Englisch in Wort und Schrift", zh:"英语书面和口语表达能力强"},
    req:{en:"Ongoing studies in economics, business engineering, computer science or mathematics (no gap year possible); strong academic results and interest in financial topics; basic knowledge of balance sheets, cash flow and P&L statements; Power BI, Tableau, SAP desirable", de:"Laufendes Studium der Wirtschaftswissenschaften, des Wirtschaftsingenieurwesens, der Informatik oder Mathematik (kein Gap Year möglich); überzeugende Studienleistungen und Interesse an Finanzthemen; Grundkenntnisse in Bilanz, Cashflow-Rechnung und GuV; Kenntnisse in Power BI, Tableau und SAP wünschenswert", zh:"在读经济学、工业工程、计算机或数学专业（不接受间隔年）；成绩突出并对金融议题感兴趣；了解资产负债表、现金流量表和利润表；会用 Power BI、Tableau、SAP 者优先"},
    why:{en:"APMC partner: Corporate Finance at BASF, working on customer credit risk, trade finance, bank and country risk, and hedging instruments.", de:"APMC-Partner: Corporate Finance bei BASF, Arbeit zu Kundenkreditrisiken, Handelsfinanzierung, Bank- und Länderrisiken sowie Absicherungsinstrumenten.", zh:"APMC 合作伙伴：巴斯夫集团财务部，负责客户信用风险、贸易融资、银行与国家风险以及对冲工具。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/partners/basf.png",
    link:"https://basf.jobs/dark_blue_EMEA/job/Ludwigshafen-am-Rhein-Internship-Counterparty-Risk-Management-%28mfd%29/1003055401/" },

  { org:"Commerzbank", partner:true, role:"Consulting Intern in der Commerz Business Consulting (m/w/divers)", role_zh:"Commerz Business Consulting 咨询实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-12", posted:"2026-12-01",
    start:{en:"From April 2027, ideally at least 10 weeks", de:"Ab April 2027, idealerweise mind. 10 Wochen", zh:"2027 年 4 月起，最好不少于 10 周"},
    lang:{en:"Very good German and English", de:"Sehr gutes Deutsch und Englisch", zh:"德语和英语都很好"},
    req:{en:"Advanced stage of studies (any subject); very good academic results; enthusiasm for banking; ideally first project experience, e.g. in consulting; confident with MS Office", de:"Fortgeschrittene Phase des Studiums (alle Fachrichtungen); sehr gute akademische Leistungen; Begeisterung für das Bankgeschäft; idealerweise erste Projekterfahrung, gern in der Beratung; sicherer Umgang mit MS Office", zh:"处于本科或硕士后期阶段（专业不限）；成绩优异；热爱银行业务；最好有项目经验，如咨询；熟练使用 MS Office"},
    why:{en:"APMC partner: Commerzbank's in-house consultancy; you work as a full team member on client projects and the bank's digital transformation.", de:"APMC-Partner: Die interne Unternehmensberatung der Commerzbank; du arbeitest als vollwertiges Teammitglied an Kundenprojekten und der digitalen Transformation der Bank.", zh:"APMC 合作伙伴：德国商业银行的内部咨询公司；作为正式团队成员参与客户项目和银行的数字化转型。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/partners/commerzbank.png",
    link:"https://jobs.commerzbank.com/index.php?ac=jobad&id=10024" },

  { org:"Commerzbank", partner:true, role:"Praktikant*in im Bereich Sales Management Germany - Corporate Clients (m/w/divers)", role_zh:"德国销售管理部（企业客户）实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-31", posted:"2026-10-13",
    start:{en:"1 February 2027", de:"1. Februar 2027", zh:"2027 年 2 月 1 日"},
    req:{en:"Advanced Bachelor's or Master's studies, ideally in economics or a similar field; interest in sales and strategy topics; excellent Excel and PowerPoint; enthusiasm for AI and confident use of LLMs", de:"Fortgeschrittenes Bachelor- oder Masterstudium, idealerweise in Wirtschaftswissenschaften oder einem vergleichbaren Studiengang; Interesse an vertriebsnahen und strategischen Fragestellungen; exzellente Kenntnisse in Excel und PowerPoint; Begeisterung für KI und sicherer Umgang mit LLMs", zh:"本科高年级或硕士阶段，最好是经济学或相近专业；对销售和战略议题感兴趣；Excel 和 PowerPoint 精通；热衷 AI，能熟练使用大语言模型"},
    why:{en:"APMC partner: sales strategy, digitalisation and AI projects for Commerzbank's corporate-client business.", de:"APMC-Partner: Projekte zu Vertriebsstrategie, Digitalisierung und KI im Firmenkundengeschäft der Commerzbank.", zh:"APMC 合作伙伴：参与德国商业银行企业客户业务的销售战略、数字化和 AI 项目。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/partners/commerzbank.png",
    link:"https://jobs.commerzbank.com/index.php?ac=jobad&id=62819" },

  { org:"Nomura", role:"2027 Investment Banking Off Cycle Internship – Frankfurt (January Q1 or April Q2 start)", role_zh:"2027 年投资银行非常规周期实习（法兰克福，1 月或 4 月入职）",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"],
    start:{en:"Q1 (January) or Q2 (April) 2027, 3 months", de:"Q1 (Januar) oder Q2 (April) 2027, 3 Monate", zh:"2027 年第一季度（1 月）或第二季度（4 月），为期 3 个月"},
    deadlineNote:{en:"Rolling; one application per recruitment year", de:"Laufend; eine Bewerbung pro Recruiting-Jahr", zh:"滚动招聘；每个招聘年度仅限投递一次"},
    lang:{en:"Fluent German and English", de:"Deutsch und Englisch fließend", zh:"德语和英语流利"},
    req:{en:"Strong academic and extra-curricular record; available for full-time employment in July 2027 or 2028; application online via the Nomura careers site, stating your availability dates", de:"Überdurchschnittliche akademische und außeruniversitäre Leistungen; für eine Vollzeitstelle ab Juli 2027 oder 2028 verfügbar; Bewerbung online über die Nomura-Karriereseite mit Angabe der Verfügbarkeit", zh:"学业与课外表现突出；可于 2027 年 7 月或 2028 年起全职入职；通过野村招聘网站在线申请并注明可实习的时间"},
    why:{en:"Japanese investment bank: M&A, financing and risk advisory for private equity firms and corporates in the Frankfurt German coverage team, plus a one-week training programme.", de:"Japanische Investmentbank: M&A-, Finanzierungs- und Risikoberatung für Private-Equity-Firmen und Unternehmen im Frankfurter Germany-Coverage-Team, inklusive einwöchigem Training.", zh:"日本投资银行：在法兰克福德国客户覆盖团队为私募基金和企业提供并购、融资和风险咨询，并含为期一周的培训。"},
    checked:"2026-12-23", added:"2026-12-21", src:"research", logo:"img/jobs/nomura.svg",
    link:"https://nomuracampus.tal.net/vx/lang-en-GB/mobile-0/appcentre-1/brand-4/candidate/so/pm/1/pl/1/opp/1432-2027-Investment-Banking-Off-Cycle-Internship-Frankfurt-January-Q1-or-April-Q2-start/en-GB" },

  ];

// Rückblick auf der Events-Seite: nur echte, richtig zugeordnete Fotos. Leer = Sektion unsichtbar.
// { img:"img/events/….webp", caption:{en:"",de:""}, sem:"HWS25" }
window.APMC_GALLERY = [];
