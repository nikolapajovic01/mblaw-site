import type { Dictionary } from "@/dictionaries/types";

export const legalSr: Dictionary["legal"] = {
  // TODO: pregled advokata (dopune Evolio tracking paketa, decembar 2026).
  privacy: {
    eyebrow: "PRAVNA NAPOMENA",
    title: "Politika privatnosti",
    updated: "Poslednja izmena: 4. decembra 2026.",
    intro:
      "Ova politika objašnjava koje podatke prikupljamo kada koristite sajt mblaw.rs, zašto ih koristimo i koja prava imate. Odnosi se na posetioce sajta. Pun dosije nastaje tek kada nas formalno angažujete.",
    otherPage: "Uslovi korišćenja",
    sections: [
      {
        heading: "Ko obrađuje podatke",
        paragraphs: [
          "Rukovalac je MB Law - Zajednička advokatska kancelarija Marković i Bogdanović, Resavska 68, 11000 Beograd. Email: office@mblaw.rs. Telefon: 065 389 4111.",
          "Lice za zaštitu podataka o ličnosti nije određeno. Sva pitanja o podacima šaljite na office@mblaw.rs.",
        ],
      },
      {
        heading: "Koje podatke prikupljamo",
        paragraphs: [
          "Kontakt forma traži ime i prezime, email, po izboru telefon i oblast rada, i tekst upita. Kada pošaljete upit, podaci idu na naš server i putem Resend servisa stižu na office@mblaw.rs, da bismo vam odgovorili.",
          "Uz upit beležimo i izvor posete: odakle ste došli na sajt (na primer pretraga, Google profil, oglas ili drugi sajt), oznake kampanje iz linka i prvu stranicu koju ste otvorili. Ime, kontakt i izvor posete evidentiramo kod pružaoca usluge Evolio. Tekst poruke Evolio ne čuva.",
          "U formi možete posebno da označite da želite obaveštenja na email. Polje je podrazumevano neoznačeno i nije uslov za slanje upita.",
          "Ako nas zovete, pišete na Viber ili WhatsApp, razmena ide preko vašeg uređaja i tih servisa.",
          "Sajt je hostovan na Vercel-u. Prilikom posete, server može da zabeleži tehničke podatke kao što su IP adresa, pregledač i tražena stranica, radi bezbednosti i rada sajta.",
          "Na stranici Kontakt ugrađene su Google mape. Google može da obrađuje podatke prema svojim pravilima.",
          "Ako prihvatite analitičke kolačiće, Google Analytics beleži koje stranice ste otvorili, klikove na telefon, email, Viber, WhatsApp i mapu, okvirnu lokaciju i vrstu uređaja. U Google Analytics ne šaljemo ime, email, telefon ni tekst upita.",
        ],
      },
      {
        id: "kolacici",
        heading: "Kolačići",
        paragraphs: [
          "Analitičke kolačiće (Google Analytics) postavljamo samo uz vaš pristanak. Marketinške kolačiće ne koristimo. Ugrađene mape i linkovi ka Viberu ili WhatsApp-u mogu da koriste kolačiće ili slične tehnologije trećih lica.",
          "Bez vašeg pristanka Google Analytics se ne učitava, a izvor posete pamtimo samo dok je stranica otvorena. Sajt koristi sledeće kolačiće:",
        ],
        table: {
          head: ["Kolačić", "Svrha", "Trajanje", "Vrsta"],
          rows: [
            ["evolio_consent", "Pamti vaš izbor o kolačićima.", "12 meseci", "Neophodan"],
            ["_ga", "Google Analytics: razlikuje posetioce.", "2 godine", "Analitički, uz pristanak"],
            ["_ga_36GHE8KWGH", "Google Analytics: pamti stanje posete.", "2 godine", "Analitički, uz pristanak"],
            ["evolio_ft", "Prvi izvor posete, na primer pretraga, oglas ili direktan ulaz.", "90 dana", "Analitički, uz pristanak"],
            ["evolio_lt", "Poslednji izvor posete.", "90 dana", "Analitički, uz pristanak"],
          ],
        },
      },
      {
        heading: "Svrha i osnov",
        paragraphs: [
          "Upit koristimo samo da odgovorimo i procenimo da li možemo da preuzmemo predmet. Osnov je vaš zahtev i naš opravdani interes da vodimo korespondenciju.",
          "Analitičke kolačiće koristimo na osnovu pristanka. Izvor posete uz upit beležimo na osnovu opravdanog interesa da znamo kako nas klijenti pronalaze. Obaveštenja na email šaljemo samo ako ste to označili u formi.",
          "Ako postanete klijent, dalja obrada ide po ugovoru o zastupanju i pravilima advokatske tajne.",
        ],
      },
      {
        heading: "Kome ustupamo podatke",
        paragraphs: [
          "Ne prodajemo lične podatke. Pristup imaju kancelarija i, gde je nužno, hosting (Vercel) i slanje emaila (Resend). Ako zakon nalaže, podatke možemo dati nadležnom organu.",
          "Obrađivači podataka su: Vercel (hosting), Resend (slanje emaila), Google Analytics (samo uz pristanak) i Evolio, Beograd: pružalac usluge evidencije upita i izvora posete.",
          "Vercel, Resend i Google mogu da obrađuju podatke van Srbije, uključujući SAD. Prenos se zasniva na standardnim ugovornim klauzulama i ugovorima o obradi podataka koje ovi pružaoci usluga nude.",
        ],
      },
      {
        heading: "Rok čuvanja",
        paragraphs: [
          "Poruke čuvamo onoliko koliko je potrebno za odgovor i evidenciju korespondencije, odnosno koliko nalažu propisi. Tehnički zapisi hostinga traju kratko, prema njihovim pravilima.",
          "Upite koji nisu doveli do saradnje čuvamo 12 meseci od poslednjeg kontakta. Podatke klijenata čuvamo tokom trajanja ugovora i u rokovima koje propisuje zakon o računovodstvu. Tehničke zapise (logove) čuvamo do 30 dana. Podaci u Google Analytics-u čuvaju se najviše 14 meseci. Rokovi kolačića navedeni su u tabeli u odeljku Kolačići.",
        ],
      },
      {
        heading: "Vaša prava",
        paragraphs: [
          "Možete da zatražite uvid, ispravku, brisanje, ograničenje obrade ili prigovor, na office@mblaw.rs.",
          "Pristanak za analitičke kolačiće i za obaveštenja na email možete povući u svakom trenutku, preko linka Podešavanja kolačića u dnu svake stranice, odnosno pisanjem na office@mblaw.rs. Povlačenje ne utiče na obradu pre povlačenja.",
          "Pravo pritužbe imate kod Poverenika za informacije od javnog značaja i zaštitu podataka o ličnosti. Ako ste u Evropskoj uniji, možete se obratiti i nadležnom nadzornom organu.",
        ],
      },
      {
        heading: "Advokatska tajna",
        paragraphs: [
          "Slanje upita sa sajta samo po sebi ne otvara advokatsko-klijentski odnos i ne znači automatski advokatsku tajnu. Taj odnos nastaje kada kancelarija prihvati zastupanje i dogovorimo uslove.",
        ],
      },
      {
        heading: "Izmene",
        paragraphs: [
          "Ako se način rada sajta promeni, ažuriraćemo ovu stranicu.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "PRAVNA NAPOMENA",
    title: "Uslovi korišćenja",
    updated: "Ažurirano 24. septembra 2026.",
    intro:
      "Ovi uslovi važe za korišćenje sajta mblaw.rs. Korišćenjem sajta prihvatate ih.",
    otherPage: "Politika privatnosti",
    sections: [
      {
        heading: "Sajt nije pravni savet",
        paragraphs: [
          "Tekstovi na sajtu su opšte informacije o kancelariji i oblastima rada. Nisu pravni savet i ne zamenjuju razgovor sa advokatom o vašem slučaju.",
        ],
      },
      {
        heading: "Upit nije angažman",
        paragraphs: [
          "Kontakt forma, email, telefon, Viber ili WhatsApp su način da nas kontaktirate. Advokatsko-klijentski odnos nastaje tek kada kancelarija prihvati zastupanje i dogovorimo uslove.",
        ],
      },
      {
        heading: "Tačnost",
        paragraphs: [
          "Trudimo se da podaci na sajtu budu tačni. Propisi i praksa se menjaju, pa sadržaj može zastareti. Ne odgovaramo za odluke donete samo na osnovu sajta.",
        ],
      },
      {
        heading: "Intelektualna svojina",
        paragraphs: [
          "Naziv, tekstovi, fotografije i dizajn sajta pripadaju kancelariji ili licima koja su nam ustupila prava. Ne smeju se umnožavati radi komercijalne upotrebe bez naše saglasnosti.",
        ],
      },
      {
        heading: "Dozvoljeno korišćenje",
        paragraphs: [
          "Sajt koristite zakonito. Zabranjeno je ometanje rada sajta, neovlašćen pristup i slanje lažnih ili uvredljivih upita.",
        ],
      },
      {
        heading: "Linkovi i ugrađeni sadržaj",
        paragraphs: [
          "Sajt sadrži linkove ka Google mapama, Viberu i WhatsApp-u. Za te servise važe njihova pravila.",
        ],
      },
      {
        heading: "Odgovornost",
        paragraphs: [
          "Sajt se pruža u datom stanju. Ne odgovaramo za privremenu nedostupnost, greške u prikazu ili štetu nastalu korišćenjem sajta, osim gde zakon nalaže drugačije.",
        ],
      },
      {
        heading: "Jezici",
        paragraphs: [
          "Sajt je na srpskom, engleskom i ruskom. Ako se verzije razlikuju, merodavna je srpska.",
        ],
      },
      {
        heading: "Merodavno pravo",
        paragraphs: [
          "Važi pravo Republike Srbije. Za sporove su nadležni sudovi u Beogradu, osim ako prinudni propis nalaže drugačije.",
        ],
      },
      {
        heading: "Kontakt",
        paragraphs: [
          "Pitanja šaljite na office@mblaw.rs. Adresa: Resavska 68, 11000 Beograd. Telefon: 065 389 4111.",
        ],
      },
    ],
  },
};
