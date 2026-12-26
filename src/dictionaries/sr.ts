import type { Dictionary } from "@/dictionaries/types";
import { legalSr } from "@/dictionaries/legal/sr";

const sr = {
  meta: {
    homeTitle: "MB Law Beograd - Advokatska kancelarija Marković i Bogdanović",
    homeDescription:
      "MB Law - Zajednička advokatska kancelarija Marković i Bogdanović iz Beograda pruža sveobuhvatne pravne usluge domaćim i inostranim klijentima.",
    practiceTitleSuffix: "advokat Beograd",
    aboutDescription:
      "MB Law je zajednička advokatska kancelarija Marković i Bogdanović iz Beograda. Saznajte ko vodi vaš predmet i kako radimo sa domaćim i stranim klijentima.",
    practiceAreasDescription:
      "Oblasti rada advokatske kancelarije MB Law u Beogradu: korporativno, krivično, građansko, radno i poresko pravo, nepokretnosti i prava stranaca.",
    teamDescription:
      "Partneri advokatske kancelarije MB Law u Beogradu: Dušan S. Marković, Milovan M. Bogdanović i Isidora V. Marković. Upoznajte advokate koji vode vaš predmet.",
    insightsDescription:
      "Analize propisa i sudske prakse advokatske kancelarije MB Law iz Beograda: privredno pravo, nepokretnosti, radno pravo i kazneno pravo.",
    contactDescription:
      "Kontakt advokatske kancelarije MB Law: Resavska 68, Beograd. Telefon 065 389 4111, e-mail office@mblaw.rs. Zakažite razgovor sa partnerom.",
    privacyDescription:
      "Politika privatnosti sajta MB Law: koji podaci se prikupljaju na mblaw.rs, kako se koriste i koja prava imate.",
    termsDescription:
      "Uslovi korišćenja sajta MB Law. Sajt nije pravni savet. Upit sa sajta nije automatski angažman kancelarije.",
    attorneyTitleSuffix: "advokat u Beogradu",
  },
  nav: {
    home: "Početna",
    about: "O nama",
    practiceAreas: "Oblasti rada",
    team: "Tim",
    insights: "Blog",
    contact: "Kontakt",
  },
  langSwitch: {
    label: "Jezik",
  },
  header: {
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
  },
  hero: {
    eyebrowLeft: "ADVOKATSKA KANCELARIJA",
    eyebrowRight: "BEOGRAD, SRBIJA",
    headingLine1: "Gde pravo postaje",
    headingLine2: "vaša prednost",
    paragraph:
      "Sveobuhvatna pravna podrška domaćim i međunarodnim klijentima - uz strateški pristup, razumevanje njihovih potreba i pouzdanu zaštitu poslovnih i ličnih interesa.",
    ctaPrimary: "ZAKAŽITE KONSULTACIJU",
    ctaSecondary: "ISTRAŽITE OBLASTI RADA",
  },
  about: {
    eyebrow: "O NAMA",
    heading: "Od pitanja do rešenja",
    paragraph1:
      "MB Law - Zajednička advokatska kancelarija Marković i Bogdanović pruža pravnu podršku domaćim i međunarodnim klijentima u korporativnim, građanskim i kaznenim pitanjima.",
    paragraph2:
      "Klijent od početka zna ko vodi njegov predmet, ko donosi ključne odluke i kome se obraća.",
    link: "SAZNAJTE VIŠE O NAMA",
    heroLead:
      "Pravna podrška domaćim i međunarodnim klijentima u korporativnim, građanskim i kaznenim pitanjima.",
    storyEyebrow: "O KANCELARIJI",
    storyTitle: "O nama",
    storyParagraphs: [
      "MB Law - Zajednička advokatska kancelarija Marković i Bogdanović pruža pravnu podršku domaćim i međunarodnim klijentima u korporativnim, građanskim i kaznenim pitanjima.",
      "Naš način rada je jednostavan: klijent od početka zna ko vodi njegov predmet, ko donosi ključne odluke i kome se obraća. Partneri su neposredno uključeni u vođenje predmeta, dok tim kancelarije obezbeđuje kapacitet za svakodnevni rad, analizu i realizaciju.",
      "Cilj nam je da predmet bude vođen brzo, jasno i sa konkretnom odgovornošću advokata koji ga preuzima.",
      "Pored partnera, kancelariju čini i širi tim internih saradnika, uz razvijenu mrežu saradnje sa advokatskim kancelarijama i pravnim profesionalcima širom Evrope i Bliskog istoka.",
    ],
    howEyebrow: "PRISTUP",
    howTitle: "Naš način rada je jednostavan.",
    howSteps: [
      {
        no: "01",
        title: "Ko vodi predmet.",
        text: "Klijent od početka zna ko vodi njegov predmet, ko donosi ključne odluke i kome se obraća.",
      },
      {
        no: "02",
        title: "Partneri vode, tim realizuje.",
        text: "Partneri su neposredno uključeni u vođenje predmeta, dok tim kancelarije obezbeđuje kapacitet za svakodnevni rad, analizu i realizaciju.",
      },
      {
        no: "03",
        title: "Brzo, jasno, sa odgovornošću.",
        text: "Cilj nam je da predmet bude vođen brzo, jasno i sa konkretnom odgovornošću advokata koji ga preuzima.",
      },
    ],
    stepLabel: "Korak",
    approachNavLabel: "Koraci vođenja predmeta",
  },
  practiceAreas: {
    eyebrow: "OBLASTI RADA",
    heading: "Ključne oblasti naše pravne prakse",
    details: "DETALJI",
    viewAll: "SVE OBLASTI RADA",
    menuAll: "SVE OBLASTI",
    indexLead: "Svaka celina okuplja srodne oblasti. Otvorite temu koja vas se tiče.",
    onThisPage: "NA OVOJ STRANICI",
    inThisGroup: "U OVOJ CELINI",
    tocLabel: "Sadržaj stranice",
    groupNavLabel: "Navigacija oblasti",
    pagerLabel: "Susedne oblasti",
    breadcrumbLabel: "Putanja",
    groupPrefix: "OBLASTI RADA",
    groups: {
      "korporativno-pravo": {
        title: "Korporativno pravo",
        navLine: "Osnivanje, M&A, ugovori i usklađenost",
      },
      "krivicno-i-prekrsajno-pravo": {
        title: "Krivično i prekršajno pravo",
        navLine: "Prekršaji, prestupi i krivična odbrana",
      },
      "gradjansko-pravo": {
        title: "Građansko pravo",
        navLine: "Imovina, ugovori, porodica i nasledstvo",
      },
      nepokretnosti: {
        title: "Nepokretnosti i građevinarstvo",
        navTitle: "Nepokretnosti",
        navLine: "Kupoprodaja, projekti i katastar",
      },
      "prava-stranaca": {
        title: "Prava stranaca",
        navLine: "Boravak, rad, ulaganja i državljanstvo",
      },
      "poresko-i-carinsko-pravo": {
        title: "Poresko i carinsko pravo",
        navTitle: "Poresko pravo",
        navLine: "Kontrola, žalbe, carina i upravni spor",
      },
      "ostale-oblasti-rada": {
        title: "Ostale oblasti rada",
        navLine: "Rad, naplata, šteta, uprava i podaci",
      },
    },
  },
  team: {
    eyebrow: "TIM",
    heading: "Upoznajte Vaš pravni tim",
    partnersLabel: "Partneri",
    moreAboutAttorney: "VIŠE O ADVOKATU",
    linkedIn: "LINKEDIN",
    comingSoon: "PROFIL USKORO",
    allPartners: "Svi partneri",
    networkEyebrow: "BEOGRAD, EVROPA, BLISKI ISTOK",
    networkHeading: "Izvan granica Srbije",
    networkLead:
      "Pored partnera, kancelariju čini i širi tim internih saradnika, uz razvijenu mrežu saradnje sa advokatskim kancelarijama i pravnim profesionalcima širom Evrope i Bliskog istoka.",
    networkSupport:
      "Ovakva organizacija advokatskoj kancelariji omogućava da, kada priroda predmeta to zahteva, klijentima pruži koordinisanu pravnu podršku i izvan granica Srbije.",
    attorneys: {
      "dusan-s-markovic": {
        role: "Senior Partner",
        bio: "Praksa usmerena na korporativno i privredno pravo, radno pravo, rešavanje sporova, nepokretnosti, investicije i zastupanje u složenim postupcima.",
        detail:
          "Njegov pristup zasniva se na detaljnoj analizi pravnog i činjeničnog okvira, jasnoj strategiji i neposrednom radu sa klijentom tokom celog angažmana.",
        paragraphs: [
          "Dušan S. Marković je advokat i jedan od osnivača MB Law - Zajedničke advokatske kancelarije Marković i Bogdanović. Njegova praksa usmerena je na korporativno i privredno pravo, radno pravo, rešavanje sporova, nepokretnosti, investicije, kao i zastupanje klijenata u složenim sudskim i drugim postupcima.",
          "Tokom dosadašnje prakse savetovao je domaće i međunarodne privredne subjekte u vezi sa osnivanjem i poslovanjem u Srbiji, ugovornim odnosima, korporativnim promenama i investicionim pitanjima, dok značajan deo njegove prakse čini i zastupanje fizičkih i pravnih lica u građanskim, privrednim, odštetnim i drugim sporovima.",
          "Značajan deo njegove prakse čini zastupanje pred sudovima različite stvarne i mesne nadležnosti, u predmetima koji zahtevaju detaljnu procesnu strategiju, pažljivu analizu dokaza i kontinuirano vođenje postupka od njegovog pokretanja do pravnosnažnog okončanja.",
          "Pored advokatske prakse, redovno učestvuje u televizijskim emisijama na nacionalnim frekvencijama, gde kao pravni komentator govori o aktuelnim pravnim pitanjima i temama od šireg društvenog značaja. Kroz takve nastupe nastoji da složena pravna pitanja približi široj javnosti i doprinese boljem razumevanju prava, pravnih postupaka i njihovih praktičnih posledica.",
          "Njegov pristup zasniva se na detaljnoj analizi pravnog i činjeničnog okvira, jasnoj strategiji i neposrednom radu sa klijentom tokom celog angažmana.",
        ],
      },
      "milovan-m-bogdanovic": {
        role: "Senior Partner",
        bio: "Praksa usmerena na korporativno i privredno pravo, finansijsko pravo, pravnu podršku privrednim subjektima, nepokretnosti, građansko pravo i prava stranaca.",
        detail:
          "Njegov pristup zasniva se na povezivanju pravne analize sa poslovnim ciljevima klijenta, uz fokus na jasno strukturirana, praktična i dugoročno održiva pravna rešenja.",
        paragraphs: [
          "Milovan M. Bogdanović je advokat i jedan od osnivača MB Law - Zajednička advokatska kancelarija Marković i Bogdanović. Njegova praksa prvenstveno je usmerena na korporativno i privredno pravo, finansijsko pravo, pravnu podršku privrednim subjektima, kao i na oblasti nepokretnosti i građevinarstva, građanskog prava i prava stranaca.",
          "Pre osnivanja zajedničke advokatske kancelarije, sarađivao je sa međunarodnom advokatskom kancelarijom, gde je stekao iskustvo u radu na složenim korporativnim pitanjima, poslovnim transakcijama i pravnom savetovanju domaćih i međunarodnih klijenata.",
          "Značajan deo njegove prakse obuhvata pravne due diligence procese, korporativno strukturiranje, pripremu i analizu ugovora, kao i savetovanje u vezi sa poslovnim transakcijama, promenama vlasničke strukture i investicionim projektima.",
          "Posebno iskustvo ima u pravnim pitanjima vezanim za nepokretnosti i građevinarstvo, uključujući pravnu proveru nepokretnosti, ugovorno strukturiranje projekata, investicione transakcije i rešavanje imovinskopravnih pitanja povezanih sa razvojem i korišćenjem nepokretnosti.",
          "Njegov pristup zasniva se na povezivanju pravne analize sa poslovnim ciljevima klijenta, uz fokus na jasno strukturirana, praktična i dugoročno održiva pravna rešenja.",
        ],
      },
      "isidora-markovic": {
        role: "Partner",
        bio: "Praksa usmerena na građansko pravo, rešavanje sporova, naknadu štete, osiguranje i zastupanje pred sudovima.",
        detail:
          "Njen pristup zasniva se na detaljnoj analizi činjenica i dokaza, jasnoj procesnoj strategiji i neposrednoj komunikaciji sa klijentom tokom čitavog postupka.",
        paragraphs: [
          "Isidora V. Marković je advokat i partner u MB Law - Zajednička advokatska kancelarija Marković i Bogdanović. Njena praksa prvenstveno je usmerena na građansko pravo, rešavanje sporova, naknadu štete, osiguranje i druga pitanja koja zahtevaju zastupanje pred sudovima i pažljivo vođenje parničnog postupka.",
          "Tokom dosadašnje prakse stekla je značajno iskustvo u zastupanju fizičkih i pravnih lica u širokom spektru parničnih i drugih građanskopravnih postupaka pred sudovima i drugim nadležnim organima.",
          "Poseban deo njene prakse čine predmeti naknade materijalne i nematerijalne štete, uključujući sporove sa društvima za osiguranje, kao i druga pitanja koja zahtevaju pažljivu pravnu analizu i zastupanje interesa klijenta.",
          "Pored zastupanja u sporovima, bavi se i savetovanjem klijenata u vezi sa različitim pitanjima iz oblasti građanskog prava, sa ciljem da se pravni rizici prepoznaju i reše pre nego što prerastu u spor.",
          "Njen pristup zasniva se na detaljnoj analizi činjenica i dokaza, jasnoj procesnoj strategiji i neposrednoj komunikaciji sa klijentom tokom čitavog postupka.",
        ],
      },
    },
  },
  insights: {
    eyebrow: "BLOG",
    heading: "Najnovije analize i pravna praksa",
    prev: "Prethodni tekstovi",
    next: "Sledeći tekstovi",
    viewAll: "SVI TEKSTOVI",
    readMore: "PROČITAJTE",
    indexLead: "Kratki tekstovi o propisima i praksi. Otvorite temu koja vas se tiče.",
    filterAll: "Sve",
    filterAriaLabel: "Filter tekstova po oblasti",
    moreInsights: "JOŠ TEKSTOVA",
    emptyState: "Prvi tekstovi uskoro.",
    serbianOnlyLink: "",
    authorLabel: "AUTOR",
    readingTime: "min čitanja",
    faqHeading: "Česta pitanja",
    updatedLabel: "AŽURIRANO",
    tocHeading: "Sadržaj",
    shareLabel: "PODELITE",
    copyLink: "Kopiraj link",
    linkCopied: "Link je kopiran",
  },
  cta: {
    eyebrow: "KONSULTACIJA",
    heading: "Prvi korak je razgovor",
    paragraph:
      "Zakažite inicijalni sastanak i dobijte jasan pregled opcija pre nego što donesete odluku. Diskretno, precizno i usmereno ka vašem cilju.",
    button: "ZAKAŽITE KONSULTACIJU",
    orContact: "Ili nas kontaktirajte direktno.",
    phoneLabel: "TELEFON",
    addressLabel: "ADRESA",
    emailLabel: "EMAIL",
    city: "Beograd",
  },
  footer: {
    tagline:
      "Sveobuhvatna pravna podrška domaćim i međunarodnim klijentima, uz strateški pristup i pouzdanu zaštitu poslovnih i ličnih interesa.",
    navHeading: "NAVIGACIJA",
    practiceHeading: "OBLASTI RADA",
    contactHeading: "KONTAKT",
    city: "Beograd",
    rights: "Sva prava zadržana.",
    privacyPolicy: "Politika privatnosti",
    termsOfUse: "Uslovi korišćenja",
    cookieSettings: "Podešavanja kolačića",
  },
  mobileActions: {
    scrollTop: "Na vrh strane",
    openViber: "Otvori Viber",
    openWhatsapp: "Otvori WhatsApp",
    openTelegram: "Otvori Telegram",
    callOffice: "Pozovi kancelariju",
  },
  contactPage: {
    lead: "Nazovite, pišite ili pošaljite upit. Odgovaramo ko vodi predmet, i da li možemo da ga preuzmemo.",
    formEyebrow: "UPIT",
    formTitle: "Napišite nam.",
    formLead:
      "Kratko šta se desilo i šta vam treba. Nije potrebno da šaljete spise u prvom koraku.",
    openInMaps: "OTVORI U MAPAMA",
  },
  contactForm: {
    nameLabel: "IME I PREZIME",
    emailLabel: "EMAIL",
    phoneLabel: "TELEFON",
    areaLabel: "OBLAST, NIJE OBAVEZNO",
    areaPlaceholder: "Izaberite celinu rada",
    messageLabel: "UPIT",
    footnote:
      "Nije potrebno da šaljete spise u prvom koraku. Upit koristimo samo da vam odgovorimo.",
    submit: "POŠALJITE UPIT",
    sending: "ŠALJE SE",
    successTitle: "Upit je poslat.",
    successBody: "Odgovorićemo na adresu koju ste ostavili. Ako je hitno, pišite na",
    errorName: "Unesite ime i prezime.",
    errorEmail: "Unesite ispravnu email adresu.",
    errorMessage: "Napišite ukratko šta vam treba, bar dve rečenice.",
    errorSend: "Slanje nije uspelo. Pozovite nas na 065 389 4111 ili pišite na office@mblaw.rs.",
    consentBefore:
      "Želim da povremeno primam obaveštenja i stručne tekstove MB Law na email. Pristanak mogu da povučem u svakom trenutku. Više u ",
    consentLink: "politici privatnosti",
    consentAfter: ".",
  },
  consent: {
    title: "Kolačići",
    body: "Neophodne kolačiće koristimo da bi sajt radio. Uz vaš pristanak koristimo i analitičke kolačiće (Google Analytics), da vidimo kako posetioci pronalaze i koriste sajt. Izbor možete promeniti u svakom trenutku.",
    learnMore: "Više o kolačićima",
    acceptAll: "Prihvati sve",
    reject: "Odbij",
    settings: "Podešavanja",
    save: "Sačuvaj izbor",
    necessary: "Neophodni",
    necessaryDesc: "Pamte vaš izbor o kolačićima.",
    alwaysOn: "uvek uključeni",
    analytics: "Analitički",
    analyticsDesc: "Google Analytics i izvor posete. Pomažu nam da vidimo koje stranice se čitaju i kako nas posetioci pronalaze.",
    marketing: "Marketinški",
    marketingDesc: "Trenutno ih ne koristimo. Ako ih uvedemo, ponovo ćemo tražiti vaš pristanak.",
  },
  common: {
    firstStepCta: "Ako je ovo vaš predmet, prvi korak je razgovor.",
  },
  legal: legalSr,
} satisfies Dictionary;

export default sr;
