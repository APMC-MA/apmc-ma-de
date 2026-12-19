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
window.APMC_JOBS_UPDATED = "2026-12-18";
window.APMC_JOBS = [
  

  { org:"Kia Europe", role:"Intern CX Product & Connected Car (all genders welcome)", role_zh:"客户体验产品与智能网联实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"],
    start:{en:"Six months recommended", de:"Sechs Monate empfohlen", zh:"建议实习六个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; additional languages are a plus", de:"Englisch fließend; weitere Sprachen von Vorteil", zh:"英语流利；会其他语言者优先"},
    req:{en:"Enrolled at an EU university for the whole internship; valid visa and unrestricted work permit for Germany", de:"Während des ganzen Praktikums an einer EU-Hochschule eingeschrieben; gültiges Visum und uneingeschränkte Arbeitserlaubnis für Deutschland", zh:"实习期间须在欧盟高校注册；持有效签证及德国无限制工作许可"},
    why:{en:"Korean carmaker's European headquarters: benchmark competitors and analyse the market for connected services and e-mobility.", de:"Europazentrale des koreanischen Autobauers: Wettbewerbsvergleiche und Marktanalysen zu Connected Services und E-Mobilität.", zh:"韩国汽车制造商的欧洲总部：开展智能网联服务和电动出行领域的竞品对标与市场分析。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-17", added:"2026-11-09", src:"research",
    link:"https://kia-europe.hirehive.com/intern-cx-product-connected-car-all-genders-welcome-frankfurt-am-main-QH1ylo" },

  { org:"Kia Europe", role:"Intern People & Organization (all genders welcome)", role_zh:"人力与组织实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"],
    start:{en:"From January 2027, at least 6 months, preferably up to 12", de:"Ab Januar 2027, mind. 6 Monate, bevorzugt bis zu 12", zh:"2027 年 1 月起，至少 6 个月，最好不超过 12 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; German is a plus", de:"Englisch fließend; Deutsch von Vorteil", zh:"英语流利；会德语者优先"},
    req:{en:"Enrolled at an EU university for the whole internship, preferably in Germany; valid visa and unrestricted work permit for Germany", de:"Während des ganzen Praktikums an einer EU-Hochschule eingeschrieben, bevorzugt in Deutschland; gültiges Visum und uneingeschränkte Arbeitserlaubnis für Deutschland", zh:"实习期间须在欧盟高校（最好是德国高校）注册；持有效签证及德国无限制工作许可"},
    why:{en:"Korean carmaker's European headquarters: work on employer branding, HR concepts and projects across 14 European markets.", de:"Europazentrale des koreanischen Autobauers: Employer Branding, HR-Konzepte und Projekte für 14 europäische Märkte.", zh:"韩国汽车制造商的欧洲总部：参与雇主品牌建设、人力资源方案及覆盖 14 个欧洲市场的项目。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-07", added:"2026-11-09", src:"research",
    link:"https://kia-europe.hirehive.com/intern-people-organization-all-genders-welcome-frankfurt-am-main-HmNrYV" },

{ org:"RSM Ebner Stolz", role:"Praktikant in der Wirtschaftsprüfung / Audit – China Desk (m/w/d)", role_zh:"审计实习生 – 中国业务部（China Desk）",
    place:{en:"Frankfurt am Main, Munich, Stuttgart, Reutlingen", de:"Frankfurt am Main, München, Stuttgart, Reutlingen", zh:"法兰克福、慕尼黑、斯图加特、罗伊特林根"}, types:["internship"],
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"German; Chinese is a plus but not required", de:"Deutsch; Chinesisch von Vorteil, aber kein Muss", zh:"德语；会中文者优先，但非必需"},
    req:{en:"From 3rd semester in economics or business, ideally finance, accounting or controlling; confident with Excel and PowerPoint", de:"Ab 3. Semester Wirtschaftswissenschaften, ideal Finance, Accounting oder Controlling; sicher in Excel und PowerPoint", zh:"经济或商科第 3 学期起，最好主修金融、会计或管理控制；熟练使用 Excel 和 PowerPoint"},
    why:{en:"Join the Chinese-speaking China Desk and support audits for Chinese clients in Germany.", de:"Mitarbeit im chinesischsprachigen China Desk bei Prüfungen für chinesische Mandanten in Deutschland.", zh:"加入讲中文的中国业务部（China Desk），为在德中国客户提供审计支持。"},
    checked:"2026-12-17", added:"2026-10-06", src:"research", logo:"img/jobs/rsm-ebner-stolz.png", link:"https://www.ebnerstolz.de/de/karriere/stellenangebote/praktikant-in-der-wirtschaftspruefung-audit-china-desk-m-w-d-v34437.html" },

  { org:"AHK Japan", role:"Internship Communications", role_zh:"传播实习",
    place:{en:"Tokyo, Japan", de:"Tokio, Japan", zh:"日本东京"}, types:["internship","abroad"],
    start:{en:"From May 2027, 6 months", de:"Ab Mai 2027, 6 Monate", zh:"2027 年 5 月起，为期 6 个月"},
    deadlineNote:{en:"Apply about 6 months before your start (i.e. by around November 2026)", de:"Etwa 6 Monate vor Start bewerben (also bis ca. November 2026)", zh:"请在开始前约 6 个月申请（即约 2026 年 11 月前）"},
    pay:{en:"¥85,000 per month plus up to ¥15,000 for commuting", de:"85.000 Yen im Monat plus bis zu 15.000 Yen Fahrtkosten", zh:"每月 85,000 日元，另有最多 15,000 日元交通补贴"},
    lang:{en:"Native German, business English, basic Japanese", de:"Deutsch muttersprachlich, Englisch verhandlungssicher, Japanisch-Grundkenntnisse", zh:"德语为母语，商务英语，基础日语"},
    req:{en:"Enrolled students (mandatory internships preferred); very good MS Office skills. Apply by email to praktikum@dihkj.or.jp", de:"Eingeschriebene Studierende (Pflichtpraktikum bevorzugt); sehr gute MS-Office-Kenntnisse. Bewerbung per Mail an praktikum@dihkj.or.jp", zh:"在读学生（必修实习优先）；熟练使用 MS Office。请发送邮件至 praktikum@dihkj.or.jp 申请"},
    why:{en:"The German Chamber of Commerce in Japan: communications at the heart of German–Japanese business.", de:"Die Deutsche Industrie- und Handelskammer in Japan: Kommunikation mitten im deutsch-japanischen Wirtschaftsaustausch.", zh:"日本德国商会：在德日商业往来的核心从事传播工作。"},
    abroad:{
      visa:{en:"Required. AHK Japan provides the Certificate of Eligibility and supporting documents; you apply at the Japanese embassy.", de:"Erforderlich. AHK Japan stellt das Certificate of Eligibility und die Unterlagen, den Antrag stellst du bei der japanischen Botschaft.", zh:"需要签证。日本德国商会提供在留资格认定证明书及相关材料；由你本人向日本使馆申请。"},
      housing:{en:"Not provided – you find your own. AHK estimates living costs of at least €1,500 per month incl. rent.", de:"Nicht gestellt, du suchst selbst. Die AHK rechnet mit mind. 1.500 € Lebenshaltung im Monat inkl. Miete.", zh:"不提供——需自行寻找。商会估计含房租的生活费每月至少 1,500 欧元。"},
      flight:{en:"Not covered", de:"Wird nicht übernommen", zh:"不承担"},
      support:{en:"No insurance through AHK – check your own cover (health, accident, liability)", de:"Keine Versicherung über die AHK – eigenen Schutz prüfen (Kranken-, Unfall-, Haftpflicht)", zh:"商会不提供保险——请自行确认保险（健康、意外、责任险）"} },
    checked:"2026-12-17", added:"2026-10-06", src:"research", logo:"img/jobs/ahk-japan.svg", link:"https://japan.ahk.de/en/job-training/internship-at-ahk-japan" },

  // ---- Neu am 18.12.2026 (Scanner-Vorschläge vom 03.12., 14.12., 17.12., von David freigegeben) ----
  { org:"BASF", partner:true, role:"Internship Marketing & Sales - Global Training Projects & Digital Learning (m/f/d)", role_zh:"市场营销与销售实习生（全球培训项目与数字化学习）",
    place:{en:"Ludwigshafen, hybrid", de:"Ludwigshafen, hybrid", zh:"路德维希港，混合办公"}, types:["internship"],
    start:{en:"1 or 16 February 2027, 3 to ideally 6 months", de:"1. oder 16. Februar 2027, 3 bis idealerweise 6 Monate", zh:"2027 年 2 月 1 日或 16 日起，3 个月，最好 6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; German is a plus", de:"Englisch fließend; Deutsch von Vorteil", zh:"英语流利；会德语者优先"},
    req:{en:"Bachelor's or Master's in business, marketing and sales, international business or similar; ideally a mandatory internship; PowerPoint, Excel, AI tools; experience with digital media or digital learning", de:"Bachelor oder Master BWL, Marketing & Sales, International Business o. ä.; idealerweise Pflichtpraktikum; PowerPoint, Excel, KI-Tools; Erfahrung mit digitalen Medien oder digitalem Lernen", zh:"工商管理、市场营销与销售、国际商务或相关专业本科或硕士；最好为必修实习；熟悉 PowerPoint、Excel 和 AI 工具；有数字媒体或数字化学习经验"},
    why:{en:"APMC partner in the region: global marketing and sales training projects at BASF's in-house consulting.", de:"APMC-Partner in der Region: globale Trainingsprojekte für Marketing und Vertrieb in der Inhouse-Beratung der BASF.", zh:"APMC 本地合作伙伴：在巴斯夫内部咨询部门参与全球市场营销与销售培训项目。"},
    logo:"img/partners/basf.png", checked:"2026-12-03", added:"2026-12-03", src:"research",
    link:"https://basf.jobs/dark_blue_EMEA/job/Internship-Marketing-&-Sales-Global-Training-Projects-&-Digital-Learning-%28mfd%29/145368-en_US" },

  { org:"PwC", partner:true, role:"Praktikum Deals Strategy & Operations (w/m/d)", role_zh:"交易战略与运营实习生",
    place:{en:"Mannheim, Frankfurt and other locations", de:"Mannheim, Frankfurt und weitere Standorte", zh:"曼海姆、法兰克福及其他地点"}, types:["internship"], posted:"2026-11-13",
    start:{en:"From 1 January 2027, at least 3 months", de:"Ab 1. Januar 2027, mind. 3 Monate", zh:"2027 年 1 月 1 日起，至少 3 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Very good German and English", de:"Sehr gutes Deutsch und Englisch", zh:"德语和英语非常好"},
    req:{en:"At least 3 semesters completed in economics, business or industrial engineering; ideally previous internships in industry or consulting; Excel and PowerPoint", de:"Mind. 3 Fachsemester Wirtschaftswissenschaften oder (Wirtschafts-)Ingenieurwesen abgeschlossen; idealerweise erste Praktika in Industrie oder Beratung; Excel und PowerPoint", zh:"经济、商科或工业工程专业至少已完成 3 个学期；最好有企业或咨询实习经历；熟悉 Excel 和 PowerPoint"},
    why:{en:"APMC partner: consulting on transactions, post-merger integration and carve-outs.", de:"APMC-Partner: Beratung rund um Transaktionen, Post-Merger-Integration und Carve-outs.", zh:"APMC 合作伙伴：为交易、并购后整合和业务分拆提供咨询。"},
    logo:"img/partners/pwc.png", checked:"2026-12-03", added:"2026-12-03", src:"research",
    link:"https://jobs.pwc.de/de/de/job/780/Praktikum-Deals-Strategy-Operations-w-m-d" },

  { org:"PwC", partner:true, role:"Praktikum / Werkstudent National & International Tax (w/m/d)", role_zh:"国内与国际税务实习生 / 工读生",
    place:{en:"Mannheim, Frankfurt, Stuttgart and other locations", de:"Mannheim, Frankfurt, Stuttgart und weitere Standorte", zh:"曼海姆、法兰克福、斯图加特及其他地点"}, types:["internship","working"], posted:"2026-12-01",
    start:{en:"As soon as possible, at least 2 months", de:"Ab sofort, mind. 2 Monate", zh:"尽快开始，至少 2 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Very good German and English", de:"Sehr gutes Deutsch und Englisch", zh:"德语和英语非常好"},
    req:{en:"From 3rd semester in business, economics or finance with a tax focus, or in a gap year; first DATEV knowledge; ideally first practical experience", de:"Ab 3. Semester BWL, Wirtschaftswissenschaften oder Finanzwirtschaft mit Schwerpunkt Steuern oder Gap Year; erste DATEV-Kenntnisse; idealerweise erste Praxis", zh:"工商管理、经济或金融（税务方向）第 3 学期起，或处于间隔年；初步掌握 DATEV；最好有实践经验"},
    why:{en:"APMC partner: national and international tax work for mid-sized firms and global groups.", de:"APMC-Partner: nationales und internationales Steuerrecht für Mittelstand und Konzerne.", zh:"APMC 合作伙伴：为中型企业和跨国集团处理国内及国际税务。"},
    logo:"img/partners/pwc.png", checked:"2026-12-03", added:"2026-12-03", src:"research",
    link:"https://jobs.pwc.de/de/de/job/898/Praktikum-Werkstudent-National-International-Tax-w-m-d" },

  { org:"Kia Europe", role:"Intern Market Management (all genders welcome)", role_zh:"市场管理实习生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], posted:"2026-11-27",
    start:{en:"At least 6 months, extension up to 12 possible", de:"Mind. 6 Monate, Verlängerung bis 12 möglich", zh:"至少 6 个月，可延长至 12 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Fluent English; another European language is a plus", de:"Englisch fließend; weitere europäische Sprache von Vorteil", zh:"英语流利；会另一门欧洲语言者优先"},
    req:{en:"Bachelor's or Master's in economics, business or engineering; enrolled at an EU university for the whole internship; work permit for Germany; Excel, PowerPoint, Tableau", de:"Bachelor oder Master VWL, BWL oder Ingenieurwesen; während des ganzen Praktikums an einer EU-Hochschule eingeschrieben; Arbeitserlaubnis für Deutschland; Excel, PowerPoint, Tableau", zh:"经济、商科或工程专业本科或硕士；实习期间须在欧盟高校注册；具备德国工作许可；熟悉 Excel、PowerPoint 和 Tableau"},
    why:{en:"Korean carmaker's European headquarters: market analysis, forecasting and business planning for almost 40 markets.", de:"Europazentrale des koreanischen Autobauers: Marktanalysen, Forecasting und Business Planning für fast 40 Märkte.", zh:"韩国汽车制造商的欧洲总部：为近 40 个市场开展市场分析、预测和业务规划。"},
    logo:"img/jobs/kia.svg", checked:"2026-12-03", added:"2026-12-03", src:"research",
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
    checked:"2026-12-14", added:"2026-12-14", src:"research",
    link:"https://careersemea.smbcgroup.com/job/Frankfurt-Internship-Corporate-and-Investment-Banking-%28mwd%29-HE-60311/1453713033/" },

  { org:"SMBC", role:"Working Student ALM / Treasury", role_zh:"资产负债管理与资金部工读生",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["working"], posted:"2026-12-10",
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Professional English; German is a plus", de:"Englisch verhandlungssicher; Deutsch von Vorteil", zh:"英语达工作水平；会德语者优先"},
    req:{en:"Enrolled in a Bachelor's in finance, economics, banking, mathematics, business or similar; advanced Excel; experience in banking, finance, treasury, risk or accounting is a plus", de:"Eingeschrieben im Bachelor Finance, VWL, Banking, Mathematik, BWL o. ä.; sehr gutes Excel; Erfahrung in Bank, Finance, Treasury, Risk oder Accounting von Vorteil", zh:"金融、经济、银行、数学、工商管理或相关专业本科在读；精通 Excel；有银行、金融、资金、风险或会计经验者优先"},
    why:{en:"Japanese major bank SMBC: liquidity and funding management for its European bank.", de:"Japanische Großbank SMBC: Liquiditäts- und Refinanzierungssteuerung der Europabank.", zh:"日本大型银行三井住友银行：参与其欧洲银行的流动性与融资管理。"},
    checked:"2026-12-14", added:"2026-12-14", src:"research",
    link:"https://careersemea.smbcgroup.com/job/Frankfurt-ALM-Placement-Intern-Associate-HE-60311/1446790033/" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Finance", role_zh:"2027 年夏/秋季实习 – 财务",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months between 1 May and 30 Nov 2027 (5–6 months across the summer, or autumn only)", de:"3–6 Monate zwischen 1. Mai und 30. Nov. 2027 (5–6 Monate über den Sommer oder nur Herbst)", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月（跨夏季 5–6 个月，或仅秋季）"},
    lang:{en:"Fluent German (C2) and advanced English", de:"Deutsch fließend (C2) und sehr gutes Englisch", zh:"德语流利（C2），英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience; confident with Excel and PowerPoint. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung; sicher in Excel und PowerPoint. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月；熟练使用 Excel 和 PowerPoint。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Planning, reporting and treasury at a listed asset manager, working with teams from the US to Asia-Pacific.", de:"Planung, Reporting und Treasury bei einem börsennotierten Asset Manager, mit Teams von den USA bis Asien-Pazifik.", zh:"在上市资产管理公司参与规划、报告和资金管理，与从美国到亚太地区的团队合作。"},
    checked:"2026-12-17", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-summer-fall-internship---finance---frankfurt" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Product Specialist & Strategy", role_zh:"2027 年夏/秋季实习 – 产品专家与战略",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months, starting between 1 May and 30 Nov 2027", de:"3–6 Monate, Start zwischen 1. Mai und 30. Nov. 2027", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月"},
    lang:{en:"Advanced German (C1) and English", de:"Sehr gutes Deutsch (C1) und Englisch", zh:"德语（C1）和英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Product strategy, business development and investment solutions at a global asset manager.", de:"Produktstrategie, Business Development und Anlagelösungen bei einem globalen Asset Manager.", zh:"在全球资产管理公司参与产品战略、业务拓展和投资解决方案工作。"},
    checked:"2026-12-17", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-dws-summer-fall-internship---product-specialist-strategy---frankfurt" },

  { org:"DWS", partner:true, role:"2027 Summer / Fall Internship - Product Management", role_zh:"2027 年夏/秋季实习 – 产品管理",
    place:{en:"Frankfurt am Main", de:"Frankfurt am Main", zh:"法兰克福"}, types:["internship"], deadline:"2027-01-17",
    start:{en:"3–6 months, starting between 1 May and 30 Nov 2027", de:"3–6 Monate, Start zwischen 1. Mai und 30. Nov. 2027", zh:"2027 年 5 月 1 日至 11 月 30 日之间开始，为期 3–6 个月"},
    lang:{en:"Intermediate German (B1/B2) and advanced English", de:"Deutsch B1/B2 und sehr gutes Englisch", zh:"德语中级（B1/B2），英语高级水平"},
    req:{en:"Bachelor's graduating in 2027 or 2028 (or Master's in 2028, or gap year in between); less than 12 months of full-time work experience; good MS Office, Excel and PowerPoint skills. Only one application per person across all DWS early-careers roles", de:"Bachelorabschluss 2027 oder 2028 (oder Master 2028 bzw. Gap Year dazwischen); weniger als 12 Monate Vollzeit-Berufserfahrung; gute Kenntnisse in MS Office, Excel und PowerPoint. Nur eine Bewerbung pro Person bei DWS Early Careers", zh:"2027 或 2028 年本科毕业（或 2028 年硕士毕业，或处于本硕之间的间隔年）；全职工作经验少于 12 个月；良好的 MS Office、Excel 和 PowerPoint 技能。每人只能申请一个 DWS Early Careers 职位"},
    why:{en:"Follow investment products through their full lifecycle at a global asset manager, with intermediate German being enough.", de:"Anlageprodukte über den ganzen Lebenszyklus begleiten, bei einem globalen Asset Manager; Deutsch auf B1/B2 reicht.", zh:"在全球资产管理公司参与投资产品的整个生命周期；德语达到 B1/B2 即可。"},
    checked:"2026-12-17", added:"2026-12-17", src:"research", logo:"img/partners/dws.png",
    link:"https://www.dws-earlycareers.groupgti.com/roles/2027-summer-fall-internship---product-management---frankfurt" },

  { org:"Mercedes-Benz", role:"Praktikant*in Controlling Zweit-/Drittkundengeschäft & Services China", role_zh:"中国业务财务控制实习生",
    place:{en:"Sindelfingen", de:"Sindelfingen", zh:"辛德尔芬根"}, types:["internship"], posted:"2026-12-07",
    start:{en:"From March 2027, 6 months", de:"Ab März 2027, 6 Monate", zh:"2027 年 3 月起，为期 6 个月"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"Very good German and English", de:"Sehr gutes Deutsch und Englisch", zh:"德语和英语非常好"},
    req:{en:"Studies in business, economics, industrial engineering or similar; confident with MS Office; analytical mindset and intercultural skills", de:"Studium BWL, VWL, Wirtschaftsingenieurwesen o. ä.; sicher in MS Office; analytische Denkweise und interkulturelle Kompetenz", zh:"工商管理、经济学、工业工程或相关专业在读；熟练使用 MS Office；具备分析能力和跨文化能力"},
    why:{en:"Controlling for the China business: budget planning and projects with the joint venture Beijing Benz (BBAC).", de:"Controlling für das China-Geschäft: Budgetplanung und Projekte mit dem Joint Venture Beijing Benz (BBAC).", zh:"负责中国业务的财务控制：参与预算规划以及与合资企业北京奔驰（BBAC）的项目。"},
    checked:"2026-12-17", added:"2026-12-17", src:"research",
    link:"https://jobs.mercedes-benz.com/praktikantin-controlling-zweit-drittkundengeschaft-and-services-china-250078-mer0004bgz" },

  { org:"KPMG", role:"Praktikum International Country Practices - Audit (w/m/d)", role_zh:"国际国别业务审计实习生",
    place:{en:"Hamburg", de:"Hamburg", zh:"汉堡"}, types:["internship"],
    start:{en:"From April 2027", de:"Ab April 2027", zh:"2027 年 4 月起"},
    deadlineNote:{en:"Rolling", de:"Laufend", zh:"滚动招聘"},
    lang:{en:"German and English at C1 and/or another language", de:"Deutsch und Englisch auf C1-Niveau und/oder eine weitere Sprache", zh:"德语和英语达 C1 水平，和/或掌握另一门语言"},
    req:{en:"At least three completed semesters in business, economics or similar; a previous internship in audit or consulting; ideally work experience abroad; willingness to travel", de:"Mindestens drei abgeschlossene Fachsemester Wirtschaftswissenschaften o. ä.; vorheriges Praktikum in Wirtschaftsprüfung oder Beratung; idealerweise Arbeitserfahrung im Ausland; Reisebereitschaft", zh:"经济、商科或相关专业至少完成三个学期；曾在审计或咨询领域实习；最好有海外工作经验；愿意出差"},
    why:{en:"Big Four audit team focused on individual countries, including Japan and China.", de:"Big-Four-Prüfungsteam mit Fokus auf einzelne Länder, darunter Japan und China.", zh:"四大会计师事务所的审计团队，专注于包括日本和中国在内的特定国家业务。"},
    checked:"2026-12-17", added:"2026-12-17", src:"research",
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
    checked:"2026-12-18", added:"2026-12-18", src:"research",
    link:"https://www.fastretailing.com/employment/en/uniqlo/graduate/gmp/" },
  ];

// Rückblick auf der Events-Seite: nur echte, richtig zugeordnete Fotos. Leer = Sektion unsichtbar.
// { img:"img/events/….webp", caption:{en:"",de:""}, sem:"HWS25" }
window.APMC_GALLERY = [];
