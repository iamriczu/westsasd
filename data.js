// WestMTA Penal Code 2026 - Adatbázis
const CHARGES = [
  // ─── KÖZLEKEDÉSI SZABÁLYSÉRTÉS ───────────────────────────────
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Forgalom Feltartása",
    code: "1(01)",
    minFine: 25000,
    maxFine: 40000,
    prison: 0,
    description: "Tilos a gépjárművel indokolatlanul olyan lassan haladni, vagy közúton megállni úgy, hogy az a forgalmat akadályozza."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Gondatlan Vezetés / Közúti Veszélyeztetés",
    code: "1(02)",
    minFine: 30000,
    maxFine: 48000,
    prison: 0,
    description: "Tilos a közúti közlekedés szabályainak megszegésével más személy testi épségét veszélyeztetni."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Kanyarodási Szabályzat Megszegése",
    code: "1(03)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: "Tilos úgy bekanyarodni, hogy nem használ az illető indexet."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Tilos Jelzésen Való Áthaladás",
    code: "1(04)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Forgalmi Engedély Hiánya",
    code: "1(05)",
    minFine: 24500,
    maxFine: 39200,
    prison: 0,
    description: "Tilos olyan gépjárművel közúton közlekedni, amelynek hiányoznak a hatósági engedélyei."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Kötelező Felszerelés Hiánya",
    code: "1(06)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: "Tilos olyan gépjárművel közúton közlekedni, amelynek hiányoznak a kötelező felszerelései."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Tilosban Parkolás",
    code: "1(08)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: "Tilos olyan helyen megállni és/vagy várakozni, mely TILOS tábla hatálya alatt áll."
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Bukósisak Hiánya",
    code: "1(09)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Közlekedési Szabálysértés",
    categoryCode: "1",
    name: "Engedély Nélküli Vezetés",
    code: "1(10)",
    minFine: 30000,
    maxFine: 48000,
    prison: 0,
    description: "Tilos olyan személynek közúton gépjárművet vezetni, akinek vezetői engedélye lejárt vagy nem létezik."
  },

  // ─── ILLEGÁLIS AUTÓALKATRÉSZ ──────────────────────────────────
  {
    category: "Illegális Autóalkatrész",
    categoryCode: "2",
    name: "Neoncső",
    code: "2(01)",
    minFine: 5000,
    maxFine: 8000,
    prison: 0,
    description: ""
  },
  {
    category: "Illegális Autóalkatrész",
    categoryCode: "2",
    name: "Színesített Tompított Fényszóró",
    code: "2(02)",
    minFine: 5000,
    maxFine: 8000,
    prison: 0,
    description: ""
  },
  {
    category: "Illegális Autóalkatrész",
    categoryCode: "2",
    name: "Nitro",
    code: "2(03)",
    minFine: 7500,
    maxFine: 12000,
    prison: 0,
    description: ""
  },

  // ─── RONGÁLT JÁRMŰVEL VALÓ KÖZLEKEDÉS ────────────────────────
  {
    category: "Rongált Járművel Való Közlekedés",
    categoryCode: "3",
    name: "Első szélvédő sérülése",
    code: "3(01)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: ""
  },
  {
    category: "Rongált Járművel Való Közlekedés",
    categoryCode: "3",
    name: "Hátsó szélvédő sérülése",
    code: "3(02)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: ""
  },
  {
    category: "Rongált Járművel Való Közlekedés",
    categoryCode: "3",
    name: "Karosszériaelemek sérülése",
    code: "3(03)",
    minFine: 5000,
    maxFine: 8000,
    prison: 0,
    description: ""
  },
  {
    category: "Rongált Járművel Való Közlekedés",
    categoryCode: "3",
    name: "Működésképtelen izzó",
    code: "3(04)",
    minFine: 7500,
    maxFine: 12000,
    prison: 0,
    description: ""
  },

  // ─── MEGENGEDETT SEBESSÉG TÚLLÉPÉSE ──────────────────────────
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "50-es zónában – 20% (60 km/h)",
    code: "4(01-50)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "50-es zónában – 100% (100 km/h)",
    code: "4(02-50)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "50-es zónában – 200% (150 km/h)",
    code: "4(03-50)",
    minFine: 15000,
    maxFine: 24000,
    prison: 30,
    description: "Börtön opcionális."
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "50-es zónában – 300%+ (200+ km/h)",
    code: "4(04-50)",
    minFine: 40000,
    maxFine: 64000,
    prison: 45,
    description: "Börtön opcionális."
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "70-es zónában – 20% (84 km/h)",
    code: "4(05-70)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "70-es zónában – 100% (140 km/h)",
    code: "4(06-70)",
    minFine: 12000,
    maxFine: 19200,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "70-es zónában – 200% (210 km/h)",
    code: "4(07-70)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "70-es zónában – 300%+ (280+ km/h)",
    code: "4(08-70)",
    minFine: 35000,
    maxFine: 56000,
    prison: 30,
    description: "Börtön opcionális."
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "90-es zónában – 10% (99 km/h)",
    code: "4(09-90)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "90-es zónában – 50% (135 km/h)",
    code: "4(10-90)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "90-es zónában – 100% (180 km/h)",
    code: "4(11-90)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "90-es zónában – 150% (225 km/h)",
    code: "4(12-90)",
    minFine: 35000,
    maxFine: 56000,
    prison: 30,
    description: "Börtön opcionális."
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "130-as zónában – 10% (143 km/h)",
    code: "4(13-130)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "130-as zónában – 50% (195 km/h)",
    code: "4(14-130)",
    minFine: 35000,
    maxFine: 56000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "130-as zónában – 100% (260 km/h)",
    code: "4(15-130)",
    minFine: 45000,
    maxFine: 72000,
    prison: 0,
    description: ""
  },
  {
    category: "Megengedett Sebesség Túllépése",
    categoryCode: "4",
    name: "130-as zónában – 150% (325 km/h)",
    code: "4(16-130)",
    minFine: 55000,
    maxFine: 88000,
    prison: 0,
    description: ""
  },

  // ─── ENYHE SZABÁLYSÉRTÉSEK ────────────────────────────────────
  {
    category: "Enyhe Szabálysértések",
    categoryCode: "5",
    name: "Személyi Igazolvány Hiánya",
    code: "5(01)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: ""
  },
  {
    category: "Enyhe Szabálysértések",
    categoryCode: "5",
    name: "Jogosítvány Hiánya",
    code: "5(02)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Enyhe Szabálysértések",
    categoryCode: "5",
    name: "Állami Szerv Indokolatlan Riasztása",
    code: "5(03)",
    minFine: 25000,
    maxFine: 40000,
    prison: 0,
    description: "Tilos állami szervezetet indokolatlanul riasztani."
  },
  {
    category: "Enyhe Szabálysértések",
    categoryCode: "5",
    name: "Közrend Megzavarása",
    code: "5(04)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: "Aki közterületen az alapvető viselkedési normákat nem tartja be."
  },

  // ─── VÉTSÉGEK ─────────────────────────────────────────────────
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Közúti Baleset – Sérülés Esetén",
    code: "6(01)",
    minFine: 40000,
    maxFine: 64000,
    prison: 0,
    description: "Tilos a közúti közlekedés szabályainak megsértésével másoknak gondatlanságból kárt okozni."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Közúti Baleset – Sérülés Nélkül",
    code: "6(02)",
    minFine: 25000,
    maxFine: 40000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Közúti Baleset – Halál Esetén",
    code: "6(03)",
    minFine: 55000,
    maxFine: 88000,
    prison: 90,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Járművezetés Ittas Állapotban",
    code: "6(04)",
    minFine: 15000,
    maxFine: 24000,
    prison: 30,
    description: "Tilos közúti közlekedésben részt venni, ha a sofőr véralkoholszintje eléri a 0.08%-t."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Garázdaság – Magányosan",
    code: "6(05)",
    minFine: 40000,
    maxFine: 64000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Garázdaság – Csoportosan",
    code: "6(06)",
    minFine: 65000,
    maxFine: 104000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Garázdaság – Fegyveresen",
    code: "6(07)",
    minFine: 75000,
    maxFine: 120000,
    prison: 30,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hatóság Félrevezetése",
    code: "6(08)",
    minFine: 50000,
    maxFine: 80000,
    prison: 30,
    description: "Tilos olyan bejelentést tenni, amely valótlan információt tartalmaz."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Rendőr Előli Menekülés",
    code: "6(09)",
    minFine: 75000,
    maxFine: 120000,
    prison: 45,
    description: "Tilos a hatósági utasítás ellenére tovább haladni."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Rendőr Utasítás Megszegése",
    code: "6(10)",
    minFine: 75000,
    maxFine: 120000,
    prison: 45,
    description: "Tilos a felszólítást követően a rendfenntartó parancsának ellent mondani."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hivatali Személy Elleni Erőszak",
    code: "6(11)",
    minFine: 75000,
    maxFine: 120000,
    prison: 90,
    description: "Tilos bármely hivatali személlyel szemben erőszakosan fellépni."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Könnyű Testi Sértés",
    code: "6(12)",
    minFine: 25000,
    maxFine: 40000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Fokozott Testi Sértés",
    code: "6(13)",
    minFine: 30000,
    maxFine: 48000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Súlyos Testi Sértés",
    code: "6(14)",
    minFine: 45000,
    maxFine: 72000,
    prison: 30,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Segítségnyújtás Elmulasztása",
    code: "6(15)",
    minFine: 10000,
    maxFine: 16000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Zaklatás",
    code: "6(16)",
    minFine: 15000,
    maxFine: 24000,
    prison: 0,
    description: "Tilos fenyegető üzeneteket, hívásokat címezni másnak."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Rongálás",
    code: "6(17)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Veszélyeztetés",
    code: "6(18)",
    minFine: 35000,
    maxFine: 56000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hamis Vádaskodás",
    code: "6(19)",
    minFine: 15000,
    maxFine: 24000,
    prison: 30,
    description: "Tilos más személyt a hatóságok előtt hamisan vádolni."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hatósági Eljárás Megzavarása",
    code: "6(20)",
    minFine: 30000,
    maxFine: 48000,
    prison: 30,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Illegális Anyagok Gyártásának Előkészülete",
    code: "6(21)",
    minFine: 45000,
    maxFine: 72000,
    prison: 45,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Autó Lopás",
    code: "6(22)",
    minFine: 20000,
    maxFine: 32000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Kis Értékben Elkövetett Lopás",
    code: "6(23)",
    minFine: 30000,
    maxFine: 48000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Nagy Értékben Elkövetett Lopás",
    code: "6(25)",
    minFine: 40000,
    maxFine: 64000,
    prison: 0,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Okirattal Visszaélés",
    code: "6(26)",
    minFine: 45000,
    maxFine: 72000,
    prison: 60,
    description: "Tilos más közokiratát megszerezni, megsemmisíteni vagy megrongálni."
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hatósági Rendelkezés Akadályozása",
    code: "6(27)",
    minFine: 45000,
    maxFine: 72000,
    prison: 45,
    description: ""
  },
  {
    category: "Vétségek",
    categoryCode: "6",
    name: "Hatósági Rendelkezés Elleni Uszítás",
    code: "6(28)",
    minFine: 57500,
    maxFine: 92000,
    prison: 60,
    description: "Tilos az elrendelt hatósági rendelkezés elleni uszítás."
  },

  // ─── BŰNCSELEKMÉNYEK ──────────────────────────────────────────
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Hivatali Területre Való Behatolás",
    code: "7(01)",
    minFine: 15000,
    maxFine: 24000,
    prison: 30,
    description: "Börtön opcionális."
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Nyomozás Hátráltatása/Akadályozása",
    code: "7(02)",
    minFine: 60000,
    maxFine: 96000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Bűnszövetkezetben Való Részvétel",
    code: "7(03)",
    minFine: 70000,
    maxFine: 112000,
    prison: 240,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Hivatal Személy Megvesztegetése",
    code: "7(04)",
    minFine: 35000,
    maxFine: 56000,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Terrorcselekmény (7[06])",
    code: "7(06)",
    minFine: 50000,
    maxFine: 80000,
    prison: 240,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Okirathamisítás",
    code: "7(07)",
    minFine: 35000,
    maxFine: 56000,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Cserbenhagyás",
    code: "7(08)",
    minFine: 30000,
    maxFine: 48000,
    prison: 30,
    prisonNote: "30-60 nap",
    description: "Tilos a balesetben érintett felet segítségnyújtás nélkül cserbenhagyni."
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Illegális Fegyver – Engedélyköteles Lőfegyver",
    code: "7(09)",
    minFine: 15500,
    maxFine: 24800,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Illegális Fegyver – Egyéb Lőfegyver",
    code: "7(10)",
    minFine: 40000,
    maxFine: 64000,
    prison: 75,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Fegyver Árusítás – Kézifegyver",
    code: "7(11)",
    minFine: 25000,
    maxFine: 40000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Fegyver Árusítás – Egyéb Lőfegyver",
    code: "7(12)",
    minFine: 40000,
    maxFine: 64000,
    prison: 120,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Illegális Alkotóelemek Birtoklása",
    code: "7(13)",
    minFine: 12750,
    maxFine: 20400,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Illegális Alkotóelemek Árusítása",
    code: "7(14)",
    minFine: 13550,
    maxFine: 21680,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Lőfegyver Gyártása",
    code: "7(15)",
    minFine: 20000,
    maxFine: 32000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Kábítószer Gyártása",
    code: "7(16)",
    minFine: 15000,
    maxFine: 24000,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Kábítószer Birtoklás – Kis Tétel (15-20 db)",
    code: "7(17)",
    minFine: 15750,
    maxFine: 25200,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Kábítószer Birtoklás – Nagy Tétel (20+ db)",
    code: "7(18)",
    minFine: 25000,
    maxFine: 40000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Emberrablás – Magányosan",
    code: "7(19)",
    minFine: 30000,
    maxFine: 48000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Emberrablás – Bűnszervezetben",
    code: "7(20)",
    minFine: 50000,
    maxFine: 80000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Emberrablás – Fegyverrel",
    code: "7(21)",
    minFine: 15000,
    maxFine: 24000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Emberrablás – Hivatali Személlyel Szemben",
    code: "7(22)",
    minFine: 60000,
    maxFine: 96000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Rablás – Magányosan",
    code: "7(23)",
    minFine: 15750,
    maxFine: 25200,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Rablás – Fegyverrel és Bűnszervezetben",
    code: "7(24)",
    minFine: 60000,
    maxFine: 96000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Rablás – Fegyverrel",
    code: "7(25)",
    minFine: 45000,
    maxFine: 72000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Rablás – Hivatali Személyt",
    code: "7(26)",
    minFine: 45000,
    maxFine: 72000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "ATM Rablás",
    code: "7(27)",
    minFine: 35000,
    maxFine: 56000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Kifosztás – Magányosan",
    code: "7(28)",
    minFine: 35000,
    maxFine: 56000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Kifosztás – Bűnszervezetben",
    code: "7(29)",
    minFine: 40000,
    maxFine: 64000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Hivatalos Személynek Való Kiadás",
    code: "7(30)",
    minFine: 40000,
    maxFine: 64000,
    prison: 30,
    description: "Tilos hivatalos személy személyazonosságát eltulajdonítani."
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Gyilkosság Kísérlet",
    code: "7(31)",
    minFine: 60000,
    maxFine: 96000,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Gyilkossági Kísérlet – Hivatali Személlyel Szemben",
    code: "7(32)",
    minFine: 75000,
    maxFine: 120000,
    prison: 90,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Hivatali Személy Meggyilkolása",
    code: "7(33)",
    minFine: 155000,
    maxFine: 248000,
    prison: 240,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Terrorcselekmény (7[34])",
    code: "7(34)",
    minFine: 155000,
    maxFine: 248000,
    prison: 120,
    description: "Tilos állami szervezetet arra kényszeríteni, hogy valamit tegyen, ne tegyen."
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Vesztegetés Kínálása",
    code: "7(35)",
    minFine: 15500,
    maxFine: 24800,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Vesztegetés Elfogadása",
    code: "7(36)",
    minFine: 30000,
    maxFine: 48000,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Prostitúció – Önmagában",
    code: "7(37)",
    minFine: 7500,
    maxFine: 12000,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Prostitúció – Más Személyre Kényszerítése",
    code: "7(38)",
    minFine: 12500,
    maxFine: 20000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Illegális Rendezvények Szervezése",
    code: "7(39)",
    minFine: 15000,
    maxFine: 24000,
    prison: 45,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Határzár Tiltott Átlépése",
    code: "7(40)",
    minFine: 60000,
    maxFine: 96000,
    prison: 60,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Egyéb Csalás(ok)",
    code: "7(41)",
    minFine: 18000,
    maxFine: 28800,
    prison: 30,
    description: ""
  },
  {
    category: "Bűncselekmények",
    categoryCode: "7",
    name: "Járműlopás",
    code: "7(42)",
    minFine: 60000,
    maxFine: 96000,
    prison: 60,
    description: ""
  },

  // ─── RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK ────────────
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Szolgálati Kellékkel Való Visszaélés",
    code: "8(01)",
    minFine: 32000,
    maxFine: 51200,
    prison: 60,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Korrupció",
    code: "8(02)",
    minFine: 60000,
    maxFine: 96000,
    prison: 240,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Nyomozás Szándékos Félrevezetése",
    code: "8(03)",
    minFine: 37750,
    maxFine: 60400,
    prison: 240,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Vesztegetés Elfogadása (Rendészet)",
    code: "8(04)",
    minFine: 24500,
    maxFine: 39200,
    prison: 120,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Lakosság Biztonságát Veszélyeztető Magatartás",
    code: "8(05)",
    minFine: 45750,
    maxFine: 73200,
    prison: 60,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Szakmai Normáink Megsértése",
    code: "8(06)",
    minFine: 35250,
    maxFine: 56400,
    prison: 30,
    description: ""
  },
  {
    category: "Rendészeti Tagokra Vonatkozó Szabálysértések",
    categoryCode: "8",
    name: "Hivatali Visszaélés",
    code: "8(07)",
    minFine: 60000,
    maxFine: 96000,
    prison: 120,
    description: ""
  },

  // ─── KÖZIGAZGATÁS RENDJE ELLENI BŰNCSELEKMÉNYEK ──────────────
  {
    category: "Közigazgatási Rendje Elleni Bűncselekmények",
    categoryCode: "9",
    name: "Határzár Megrongálása",
    code: "9(01)",
    minFine: 12500,
    maxFine: 20000,
    prison: 15,
    description: ""
  },
  {
    category: "Közigazgatási Rendje Elleni Bűncselekmények",
    categoryCode: "9",
    name: "Embercsempészés",
    code: "9(02)",
    minFine: 25500,
    maxFine: 40800,
    prison: 30,
    description: ""
  },
  {
    category: "Közigazgatási Rendje Elleni Bűncselekmények",
    categoryCode: "9",
    name: "Adócsalás – Adásvételi Esetén",
    code: "9(03)",
    minFine: 50000,
    maxFine: 80000,
    prison: 60,
    description: ""
  },
  {
    category: "Közigazgatási Rendje Elleni Bűncselekmények",
    categoryCode: "9",
    name: "Adócsalás – Cégek Esetén",
    code: "9(04)",
    minFine: 50000,
    maxFine: 80000,
    prison: 60,
    description: ""
  }
];
