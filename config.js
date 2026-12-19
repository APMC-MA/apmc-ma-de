// ============================================================
// Alle externen Links der Website an EINER Stelle.
// Veraltete Links hier erneuern, nirgends sonst.
// Leerer String "" = Button weicht automatisch auf eine E-Mail aus.
// ============================================================
window.APMC_LINKS = {
  email: "contact@apmc-ma.de",
  instagram: "https://www.instagram.com/apmc.de",
  linkedin: "https://www.linkedin.com/company/asia-pacificmanagementclub/",

  // Mitgliedschaft: seit 18.12.2026 das Tally-Formular „Join APMC“ (10 € pro Semester).
  // Vorher (altes Google-Formular): https://docs.google.com/forms/d/e/1FAIpQLSdVmQ5TeNbJmH0ajrt_PoTNU38P51Hhh5wDEt4l6eVjnDdF3g/viewform
  membershipApply: "https://tally.so/r/WJ99kR",
  bylaws: "https://drive.google.com/file/d/1V53KzcacwyKbP8WWYzgvnxSqylmbBpMl/view?usp=sharing",
  languageBuddy: "https://forms.gle/vqw266mBukmPB6Vi6",

  // WhatsApp: QR-Codes laufen nach ca. 10 Minuten ab, hier einen dauerhaften Einladungslink eintragen
  whatsapp:"https://chat.whatsapp.com/EPRkJDwxSryB1ypcVQ3h35",

  // Event-Anmeldung, z. B. Luma-Kalender (https://lu.ma/...), sobald vorhanden
  eventCalendar: "",

  onePager: {en:"materials/APMC-China-Journey-One-Pager-EN.pdf", de:"materials/APMC-China-Journey-One-Pager-DE.pdf"},   // je Sprache; zh fällt auf en zurück
  presentation: {en:"materials/APMC-Club-Presentation-EN.pdf", de:"materials/APMC-Club-Praesentation-DE.pdf"},   // ohne Preise
  cjDeck: {en:"materials/APMC-China-Journey-Pitch-Deck-German-Companies-EN.pdf", de:"materials/APMC-China-Journey-Pitch-Deck-Deutsche-Unternehmen-DE.pdf", zh:"materials/APMC-China-Journey-Pitch-Deck-Chinese-Companies-EN.pdf"},
  imprint: "impressum.html",
  privacy: "datenschutz.html"
};

// Partner-Logos mit Link (Datei in img/partners/ ohne .png)
window.APMC_PARTNERS = [
  // Reihenfolge = zuletzt gemeinsame Events zuerst (Logo-Leiste und Logo-Raster). Einträge ohne bekanntes Datum am Ende.
  {n:"PwC",logo:"pwc",url:"https://www.pwc.com"},{n:"DWS",logo:"dws",url:"https://www.dws.com"},{n:"Commerzbank",logo:"commerzbank",url:"https://www.commerzbank.de"},{n:"Samsung",logo:"samsung",url:"https://www.samsung.com",region:"kr"},{n:"LBBW",logo:"lbbw",url:"https://www.lbbw.de"},{n:"BASF",logo:"basf",url:"https://www.basf.com"},{n:"Nintendo",logo:"nintendo",url:"https://www.nintendo.com",region:"jp"},{n:"Université Paris-Saclay",logo:"paris-saclay",url:"https://www.universite-paris-saclay.fr"},{n:"Deloitte",logo:"deloitte",url:"https://www.deloitte.com"},{n:"Bank of China",logo:"bank-of-china",url:"https://www.bankofchina.com",region:"cn"},{n:"NIO",logo:"nio",url:"https://www.nio.com",region:"cn"},{n:"Würth",logo:"wuerth",url:"https://www.wuerth.com"},{n:"SAP",logo:"sap",url:"https://www.sap.com"},{n:"OAV",logo:"oav",url:"https://www.oav.de"},{n:"JFY International",logo:"jfy"},{n:"Taylor Wessing",logo:"taylor-wessing",url:"https://www.taylorwessing.com"},
  // danach: weitere Unternehmen, dann Institutionen und Netzwerke
  {n:"Henkel",logo:"henkel",url:"https://www.henkel.com"},{n:"Huawei",logo:"huawei",url:"https://www.huawei.com",region:"cn"},{n:"Rödl & Partner",logo:"roedl",url:"https://www.roedl.com"},{n:"Red Bull",logo:"red-bull",url:"https://www.redbull.com"},{n:"innocent",logo:"innocent",url:"https://www.innocentdrinks.de"},{n:"LSE",logo:"lse",url:"https://www.lse.ac.uk"},{n:"DJW",logo:"djw",url:"https://www.djw.de"},{n:"China Netzwerk Baden-Württemberg",logo:"china-netzwerk-bw"},{n:"China Zentrum Bayern",logo:"china-zentrum-bayern"},{n:"Asienbrücke",logo:"asienbruecke"}
];

// Aktueller Vorstand (nur bestätigte Personen eintragen). photo: Pfad in img/, linkedin: Profil-URL
window.APMC_BOARD = [
  {name:"Isabel Hänig", role:{en:"Chair", de:"Vorsitzende", zh:"主席"}, photo:"img/team/isabel-haenig.jpg?v=2", linkedin:"https://www.linkedin.com/in/isabel-haenig/"},
  {name:"Kai Yi Bayer", role:{en:"Vice Chair", de:"Stellvertretender Vorsitz", zh:"副主席"}, photo:"img/team/kai-yi-bayer.jpg"},
  {name:"Hanfei Wen", role:{en:"Treasurer", de:"Kassenwart", zh:"财务主管"}, photo:"img/team/hanfei-wen.jpg"},
  {name:"Xiangyu Dirk Jin", role:{en:"Accountant", de:"Buchhaltung", zh:"会计"}, photo:"img/team/dirk-jin.jpg"}
];

// Teamfotos für die Teams-Seite: Datei in img/team/ ablegen und Pfad eintragen (Querformat, ca. 3:2).
// Mehrere Fotos (z. B. Unterteams): Liste aus {src, cap:{en,de,zh}}.
// Leer = dunkelblaue Fläche mit Logo und Teamname.
window.APMC_TEAM_PHOTOS = {
  marketing: "img/team/marketing.jpg",
  strategy: "img/team/strategy-it.jpg",
  culture: "img/team/culture-events.jpg",
  conference: "img/team/conference.jpg",
  relations: [
    {src:"img/team/relations.jpg", cap:{en:"Whole team", de:"Ganzes Team", zh:"全体成员"}},
    {src:"img/team/relations-national.jpg", cap:{en:"National Relations", de:"National Relations", zh:"国内关系"}},
    {src:"img/team/relations-international.jpg", cap:{en:"International Relations", de:"International Relations", zh:"国际关系"}}
  ]
};

// Team-Heads auf der Teams-Seite: Porträt (quadratisch) in img/team/, Name und Rolle. Mehrere Heads pro Team möglich.
// Advisory Board: ehemalige Vorstände und Ehrenmitglieder (Quelle: alte Website, Stand Juli 2026).
// Fotos in img/team/advisory/ (quadratisch; Schmidt vom LinkedIn-Profilbild); ohne photo werden Initialen gezeigt.
// now = aktuelle Position laut LinkedIn (Stand 30.10.2026), erscheint klein unter der Rolle.
window.APMC_ADVISORY = [   // Beirat laut Alexander Li (Call 02.11.2026): Alexander, Etienne, Dominik, Sophia; dazu Lukas Erthal (Isabel, 02.11.2026)
  {name:"Alexander Xiaolong Li", role:{en:"Chair 2023–2025 · Honorary member", de:"Vorsitzender 2023–2025 · Ehrenmitglied", zh:"2023–2025 年主席 · 荣誉会员"}, bio:{en:"Led the club for four semesters and rebuilt it around four core teams, a new brand and its own digital infrastructure. (Co-)organised 15 professional and 8 social events, including the first Asia-Pacific Talks.", de:"Leitete den Club vier Semester lang und baute ihn mit vier Kernteams, neuem Design und eigener digitaler Infrastruktur neu auf. (Mit-)Organisation von 15 Fach- und 8 Social-Events, darunter die ersten Asia-Pacific Talks.", zh:"带领俱乐部四个学期，以四个核心团队、全新品牌形象和自有数字基础设施重塑俱乐部。参与组织 15 场专业活动和 8 场社交活动，其中包括首届 Asia-Pacific Talks。"}, linkedin:"https://www.linkedin.com/in/alexanderxli/", now:{en:"Today: German Desk Coordinator, Forvis Mazars China (Beijing)", de:"Heute: German Desk Coordinator, Forvis Mazars China (Peking)", zh:"现任：Forvis Mazars 中国德国业务协调员（北京）"}, photo:"img/team/advisory/alexander-li.jpg"},
  {name:"Marc Etienne Sander", role:{en:"Treasurer 2023–2025 · Honorary member", de:"Kassenwart 2023–2025 · Ehrenmitglied", zh:"2023–2025 年财务主管 · 荣誉会员"}, bio:{en:"Put the club's finances on a professional footing with structured bookkeeping, financial statements and SEPA direct debit for membership fees. Co-organised the first Asia-Pacific Talks.", de:"Stellte die Finanzen des Clubs professionell auf, mit strukturierter Buchhaltung, Jahresabschlüssen und SEPA-Lastschrift für die Mitgliedsbeiträge. Mitorganisation der ersten Asia-Pacific Talks.", zh:"以规范的记账、财务报表和会费 SEPA 直接扣款，使俱乐部财务走向专业化。参与组织首届 Asia-Pacific Talks。"}, linkedin:"https://www.linkedin.com/in/marc-etienne-sander-65a751253/", photo:"img/team/advisory/marc-sander.jpg"},
  {name:"Dominic Kevin Mack", role:{en:"Former Executive Director · Honorary member", de:"Ehem. Executive Director · Ehrenmitglied", zh:"前执行董事 · 荣誉会员"}, bio:{en:"Initiator of the first Asia-Pacific Talks and organiser of the Nintendo keynote, which made Mannheim the first university in Europe to host a Nintendo event. Conceived the Language Buddy programme and (co-)organised 6 professional and 11 social events.", de:"Initiator der ersten Asia-Pacific Talks und Organisator der Nintendo-Keynote, mit der Mannheim als erste Universität Europas ein Nintendo-Event ausrichtete. Entwickelte das Language-Buddy-Konzept und (mit-)organisierte 6 Fach- und 11 Social-Events.", zh:"首届 Asia-Pacific Talks 发起人，并组织任天堂主题演讲，使曼海姆大学成为欧洲首所举办任天堂活动的大学。构思语言伙伴项目，参与组织 6 场专业活动和 11 场社交活动。"}, linkedin:"https://www.linkedin.com/in/dominic-mack-unima/", now:{en:"Today: App Growth Manager, Liebscher & Bracht", de:"Heute: App Growth Manager, Liebscher & Bracht", zh:"现任：Liebscher & Bracht 应用增长经理"}, photo:"img/team/advisory/dominic-mack.jpg"},
  {name:"Sophia Rebecca Müller", role:{en:"Chair 2025–2026 · Honorary member", de:"Vorsitzende 2025–2026 · Ehrenmitglied", zh:"2025–2026 年主席 · 荣誉会员"}, bio:{en:"Hosted a China summit with more than 100 attendees and speakers, grew the club to 100 student members and ran the Language Buddy programme for 70 language learners.", de:"Richtete einen China-Gipfel mit mehr als 100 Teilnehmenden und Speakern aus, baute den Club auf 100 studentische Mitglieder aus und begleitete das Language-Buddy-Programm mit 70 Sprachlernenden.", zh:"举办逾百人参与的中国峰会，将俱乐部学生会员发展至 100 人，并为 70 名语言学习者开展语言伙伴项目。"}, linkedin:"https://de.linkedin.com/in/sophiam%C3%BC11er", photo:"img/team/advisory/sophia-mueller.jpg?v=2"},
  {name:"Lukas Erthal", role:{en:"Honorary member since 2026", de:"Ehrenmitglied seit 2026", zh:"2026 年起荣誉会员"}, bio:{en:"Economics (MSc) student at the University of Mannheim with experience in consulting and sustainable investment banking at PwC and Crédit Agricole CIB.", de:"Studiert Economics (MSc) an der Universität Mannheim und bringt Erfahrung aus Consulting und Sustainable Investment Banking bei PwC und Crédit Agricole CIB mit.", zh:"曼海姆大学经济学硕士在读，曾在普华永道和东方汇理银行从事咨询及可持续投资银行工作。"}, linkedin:"https://www.linkedin.com/in/lukas-erthal-4b462628b/", photo:"img/team/advisory/lukas-erthal.jpg?v=2"}
];

window.APMC_TEAM_HEADS = {
  marketing: [{name:"Athanasia Coloudas", role:{en:"Head of Marketing", de:"Head of Marketing", zh:"市场部负责人"}, photo:"img/team/athanasia-coloudas.jpg"}],
  strategy: [{name:"David Stefanou", role:{en:"Head of Strategic Development & IT", de:"Head of Strategic Development & IT", zh:"战略发展与IT负责人"}, photo:"img/team/david-stefanou.jpg"}],
  culture: [{name:"Sofia Stork Budia", role:{en:"Head of Social & Events", de:"Head of Social & Events", zh:"社交与活动负责人"}, photo:"img/team/sofia-stork-budia.jpg"}],
  conference: [{name:"Kai Yi Bayer", role:{en:"Head of Conference", de:"Head of Conference", zh:"会议负责人"}, photo:"img/team/kai-yi-bayer.jpg"}],
  relations: [{name:"Colin Faes", role:{en:"Head of Relations", de:"Head of Relations", zh:"对外关系负责人"}, photo:"img/team/colin-faes.jpg"}]
};

// Globus-Klick: Ländernamen für die Städte im Globus
window.APMC_REGIONS = {
  cn:{en:"China", de:"China", zh:"中国"}, kr:{en:"South Korea", de:"Südkorea", zh:"韩国"}, jp:{en:"Japan", de:"Japan", zh:"日本"}, sg:{en:"Singapore", de:"Singapur", zh:"新加坡"},
  in:{en:"India", de:"Indien", zh:"印度"}, th:{en:"Thailand", de:"Thailand", zh:"泰国"}, tw:{en:"Taiwan", de:"Taiwan", zh:"台湾"}, vn:{en:"Vietnam", de:"Vietnam", zh:"越南"}, id:{en:"Indonesia", de:"Indonesien", zh:"印度尼西亚"}
};
// Ehemalige Speaker mit Asien-Bezug, die keine Partner sind (für den Globus-Klick). logo optional (Datei in img/partners/)
window.APMC_SPEAKERS_REGION = [
  {n:"LVMH Japan", region:"jp"}
];

// Zitate von Partnern und Mitgliedern – NUR mit Freigabe der Person eintragen. Leer = Sektion unsichtbar.
// { name:"", role:{en:"",de:""}, text:{en:"",de:""}, photo:"img/team/…jpg" (optional) }
window.APMC_QUOTES = [];
