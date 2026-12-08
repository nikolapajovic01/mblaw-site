import type { Locale } from "@/i18n/config";

/**
 * Search copy for the practice-area pages, phrased the way people search
 * ("advokat za prekršaje", "employment lawyer", "адвокат по трудовым спорам")
 * rather than by the name of the legal field ("Prekršajno pravo").
 *
 * - title: the <title>, without the " | MB Law" suffix the layout adds. Keep it under ~50 characters.
 * - heading: the page's H1. The field name stays above it as the eyebrow.
 * - description: meta description, under 160 characters, opening with the search phrase.
 * - lead: one sentence shown above the intro that says plainly who MB Law is and
 *   what it does, so search engines and AI assistants can quote it as is.
 *
 * Keyed by PracticeArea.slug, plus multi-area PracticeMenuGroup slugs. A page with no
 * entry falls back to its field name.
 */
export type PracticeSeo = {
  title: string;
  heading: string;
  description: string;
  lead: string;
};

const sr: Record<string, PracticeSeo> = {
  "korporativno-pravo": {
    title: "Advokat za privredna društva Beograd",
    heading: "Advokat za privredna društva",
    description:
      "Advokat za privredna društva u Beogradu: osnivanje firme, prenos udela, ugovori, M&A, due diligence i korporativno upravljanje.",
    lead: "MB Law je advokatska kancelarija iz Beograda koja kao advokat za privredna društva savetuje domaće i strane osnivače, vlasnike i direktore.",
  },
  "poresko-i-carinsko-pravo": {
    title: "Poreski advokat Beograd",
    heading: "Poreski i carinski advokat",
    description:
      "Poreski advokat u Beogradu: poreska kontrola, žalba na poresko rešenje, transferne cene, carinski postupci i upravni spor.",
    lead: "MB Law je poreski i carinski advokat iz Beograda koji zastupa privredna društva, preduzetnike i fizička lica pred Poreskom upravom, Upravom carina i Upravnim sudom.",
  },
  "prekrsajno-pravo": {
    title: "Advokat za prekršaje Beograd",
    heading: "Advokat za prekršaje",
    description:
      "Advokat za prekršaje u Beogradu: odbrana u prekršajnom postupku, prekršajni nalog, saobraćajni prekršaji, zastarelost i žalba.",
    lead: "MB Law je advokat za prekršaje iz Beograda koji brani fizička lica, preduzetnike, pravna i odgovorna lica u prekršajnim postupcima širom Srbije.",
  },
  "privredni-prestupi": {
    title: "Advokat za privredne prestupe Beograd",
    heading: "Advokat za privredne prestupe",
    description:
      "Advokat za privredne prestupe u Beogradu: odbrana pravnih i odgovornih lica pred privrednim sudom, od prijave do pravnosnažne presude.",
    lead: "MB Law je advokat za privredne prestupe iz Beograda koji brani privredna društva i odgovorna lica pred privrednim sudovima u Srbiji.",
  },
  "krivicno-pravo": {
    title: "Krivični advokat Beograd",
    heading: "Krivični advokat",
    description:
      "Krivični advokat u Beogradu: odbrana u krivičnom postupku, pritvor, privredni kriminal, zastupanje oštećenih i ekstradicija.",
    lead: "MB Law je krivični advokat iz Beograda koji brani osumnjičene i okrivljene i zastupa oštećene, od prvog saslušanja do pravnosnažne presude.",
  },
  "prava-stranaca": {
    title: "Advokat za strance Beograd",
    heading: "Advokat za strance u Srbiji",
    description:
      "Advokat za strance u Beogradu: jedinstvena dozvola za boravak i rad, vize, privremeni boravak, ulaganja, nekretnine i državljanstvo.",
    lead: "MB Law je advokat za strance iz Beograda koji stranim državljanima i kompanijama pomaže oko boravka, rada, ulaganja i državljanstva u Srbiji.",
  },
  "radno-pravo": {
    title: "Advokat za radno pravo Beograd",
    heading: "Advokat za radno pravo",
    description:
      "Advokat za radno pravo u Beogradu: ugovor o radu, otkaz, radni sporovi, zlostavljanje na radu i usklađenost poslodavca sa propisima.",
    lead: "MB Law je advokat za radno pravo iz Beograda koji zastupa i zaposlene i poslodavce, od ugovora o radu do radnog spora pred sudom.",
  },
  "gradjansko-pravo": {
    title: "Advokat za građansko pravo Beograd",
    heading: "Advokat za građansko pravo",
    description:
      "Advokat za građansko pravo u Beogradu: ugovori, imovinski sporovi, razvod braka, nasledstvo, naknada štete i medijacija.",
    lead: "MB Law je advokat za građansko pravo iz Beograda koji zastupa fizička i pravna lica u imovinskim, ugovornim, porodičnim i naslednim sporovima.",
  },
  nepokretnosti: {
    title: "Advokat za nekretnine Beograd",
    heading: "Advokat za nekretnine i gradnju",
    description:
      "Advokat za nekretnine u Beogradu: provera i kupoprodaja stana, ugovori, katastar, ozakonjenje, građevinski projekti i zakup.",
    lead: "MB Law je advokat za nekretnine iz Beograda koji kupce, prodavce, investitore i strane državljane vodi kroz kupoprodaju, gradnju i upis u katastar.",
  },
  "naplata-potrazivanja-i-izvrsenje": {
    title: "Advokat za naplatu potraživanja Beograd",
    heading: "Advokat za naplatu potraživanja",
    description:
      "Advokat za naplatu potraživanja u Beogradu: opomena pred tužbu, izvršenje na osnovu verodostojne isprave, tužba i naplata duga.",
    lead: "MB Law je advokat za naplatu potraživanja iz Beograda koji za firme i fizička lica naplaćuje dugove kroz opomenu, tužbu i izvršenje.",
  },
  "naknada-stete": {
    title: "Advokat za naknadu štete Beograd",
    heading: "Advokat za naknadu štete",
    description:
      "Advokat za naknadu štete u Beogradu: saobraćajne nezgode, telesne povrede, materijalna i nematerijalna šteta i sporovi sa osiguranjem.",
    lead: "MB Law je advokat za naknadu štete iz Beograda koji zastupa oštećene u postupcima protiv odgovornih lica i osiguravajućih društava.",
  },
  "upravni-postupci-i-sporovi": {
    title: "Advokat za upravne sporove Beograd",
    heading: "Advokat za upravne postupke i sporove",
    description:
      "Advokat za upravne sporove u Beogradu: zastupanje pred organima uprave, žalba na rešenje i tužba Upravnom sudu.",
    lead: "MB Law je advokat za upravne postupke i sporove iz Beograda koji zastupa građane i firme pred organima javne vlasti i Upravnim sudom.",
  },
  "zastita-podataka-o-licnosti": {
    title: "Advokat za zaštitu podataka Beograd",
    heading: "Advokat za zaštitu podataka o ličnosti",
    description:
      "Advokat za zaštitu podataka o ličnosti u Beogradu: usklađivanje sa zakonom i GDPR, politike privatnosti, ugovori i postupci pred Poverenikom.",
    lead: "MB Law je advokat za zaštitu podataka o ličnosti iz Beograda koji kompanijama pomaže da usklade poslovanje sa domaćim zakonom i GDPR.",
  },
  "posebne-oblasti-ekspertize": {
    title: "Advokat za IT i intelektualnu svojinu",
    heading: "Advokat za IT, inovacije i životnu sredinu",
    description:
      "Advokat za IT i intelektualnu svojinu u Beogradu: IT ugovori, softver, žigovi i autorska prava, inovativne industrije i pravo životne sredine.",
    lead: "MB Law je advokatska kancelarija iz Beograda koja savetuje IT kompanije, inovatore i investitore u oblastima intelektualne svojine, novih tehnologija i zaštite životne sredine.",
  },
  "krivicno-i-prekrsajno-pravo": {
    title: "Advokat za krivična dela i prekršaje",
    heading: "Advokat za krivična dela i prekršaje",
    description:
      "Krivični advokat i advokat za prekršaje u Beogradu: odbrana u krivičnom i prekršajnom postupku i postupku za privredne prestupe.",
    lead: "MB Law je krivični advokat i advokat za prekršaje iz Beograda koji brani fizička i pravna lica, od prvog kontakta sa policijom do pravnosnažne odluke.",
  },
};

const en: Record<string, PracticeSeo> = {
  "korporativno-pravo": {
    title: "Corporate Lawyer in Belgrade, Serbia",
    heading: "Corporate Lawyer in Serbia",
    description:
      "Corporate lawyer in Belgrade, Serbia: company formation, share transfers, contracts, M&A, due diligence and corporate governance.",
    lead: "MB Law is a Belgrade law firm that acts as corporate lawyer for local and foreign founders, owners and directors of companies in Serbia.",
  },
  "poresko-i-carinsko-pravo": {
    title: "Tax Lawyer in Belgrade, Serbia",
    heading: "Tax and Customs Lawyer",
    description:
      "Tax lawyer in Belgrade, Serbia: tax audits, appeals against tax decisions, transfer pricing, customs proceedings and administrative disputes.",
    lead: "MB Law is a tax and customs lawyer in Belgrade, representing companies, entrepreneurs and individuals before the Tax Administration, Customs and the Administrative Court.",
  },
  "prekrsajno-pravo": {
    title: "Misdemeanor Lawyer in Belgrade, Serbia",
    heading: "Misdemeanor Lawyer",
    description:
      "Misdemeanor lawyer in Belgrade, Serbia: defense in misdemeanor proceedings, penalty orders, traffic offenses, limitation periods and appeals.",
    lead: "MB Law is a misdemeanor lawyer in Belgrade, defending individuals, entrepreneurs, companies and responsible persons in misdemeanor proceedings across Serbia.",
  },
  "privredni-prestupi": {
    title: "Economic Offense Lawyer in Belgrade",
    heading: "Economic Offense Lawyer",
    description:
      "Economic offense lawyer in Belgrade, Serbia: defense of companies and responsible persons before the commercial court, from charge to final judgment.",
    lead: "MB Law is an economic offense lawyer in Belgrade, defending companies and responsible persons before the commercial courts of Serbia.",
  },
  "krivicno-pravo": {
    title: "Criminal Defense Lawyer in Belgrade",
    heading: "Criminal Defense Lawyer",
    description:
      "Criminal defense lawyer in Belgrade, Serbia: defense in criminal proceedings, detention, white-collar crime, victims' representation and extradition.",
    lead: "MB Law is a criminal defense lawyer in Belgrade, defending suspects and defendants and representing victims, from the first interview to the final judgment.",
  },
  "prava-stranaca": {
    title: "Immigration Lawyer in Belgrade, Serbia",
    heading: "Lawyer for Foreigners in Serbia",
    description:
      "Immigration lawyer in Belgrade, Serbia: single residence and work permit, visas, temporary residence, investment, property and citizenship.",
    lead: "MB Law is an immigration lawyer in Belgrade, helping foreign nationals and companies with residence, work, investment and citizenship in Serbia.",
  },
  "radno-pravo": {
    title: "Employment Lawyer in Belgrade, Serbia",
    heading: "Employment Lawyer",
    description:
      "Employment lawyer in Belgrade, Serbia: employment contracts, dismissals, labor disputes, workplace harassment and employer compliance.",
    lead: "MB Law is an employment lawyer in Belgrade, representing both employees and employers, from the employment contract to a labor dispute in court.",
  },
  "gradjansko-pravo": {
    title: "Civil Litigation Lawyer in Belgrade",
    heading: "Civil Law and Litigation Lawyer",
    description:
      "Civil lawyer in Belgrade, Serbia: contracts, property disputes, divorce and family law, inheritance, damages and mediation.",
    lead: "MB Law is a civil litigation lawyer in Belgrade, representing individuals and companies in property, contract, family and inheritance disputes.",
  },
  nepokretnosti: {
    title: "Real Estate Lawyer in Belgrade, Serbia",
    heading: "Real Estate and Construction Lawyer",
    description:
      "Real estate lawyer in Belgrade, Serbia: property due diligence, buying and selling, contracts, cadastre, legalization, construction and leases.",
    lead: "MB Law is a real estate lawyer in Belgrade, guiding buyers, sellers, investors and foreign nationals through purchases, construction and cadastre registration.",
  },
  "naplata-potrazivanja-i-izvrsenje": {
    title: "Debt Collection Lawyer in Belgrade",
    heading: "Debt Collection Lawyer",
    description:
      "Debt collection lawyer in Belgrade, Serbia: demand letters, enforcement based on authentic documents, lawsuits and recovery of debts.",
    lead: "MB Law is a debt collection lawyer in Belgrade, recovering debts for companies and individuals through demand letters, lawsuits and enforcement.",
  },
  "naknada-stete": {
    title: "Personal Injury Lawyer in Belgrade",
    heading: "Damages and Personal Injury Lawyer",
    description:
      "Personal injury lawyer in Belgrade, Serbia: traffic accidents, bodily injury, pecuniary and non-pecuniary damage and insurance disputes.",
    lead: "MB Law is a damages and personal injury lawyer in Belgrade, representing injured parties against those liable and against insurance companies.",
  },
  "upravni-postupci-i-sporovi": {
    title: "Administrative Lawyer in Belgrade",
    heading: "Administrative Proceedings Lawyer",
    description:
      "Administrative lawyer in Belgrade, Serbia: representation before public authorities, appeals against decisions and claims before the Administrative Court.",
    lead: "MB Law is an administrative lawyer in Belgrade, representing individuals and companies before public authorities and the Administrative Court.",
  },
  "zastita-podataka-o-licnosti": {
    title: "Data Protection Lawyer in Belgrade",
    heading: "Data Protection and GDPR Lawyer",
    description:
      "Data protection lawyer in Belgrade, Serbia: compliance with Serbian law and GDPR, privacy policies, processing agreements and Commissioner proceedings.",
    lead: "MB Law is a data protection lawyer in Belgrade, helping companies bring their business in line with Serbian data protection law and the GDPR.",
  },
  "posebne-oblasti-ekspertize": {
    title: "IT and IP Lawyer in Belgrade, Serbia",
    heading: "IT, Innovation and Environmental Lawyer",
    description:
      "IT and IP lawyer in Belgrade, Serbia: IT contracts, software, trademarks and copyright, innovative industries and environmental law.",
    lead: "MB Law is a Belgrade law firm advising IT companies, innovators and investors on intellectual property, new technologies and environmental protection.",
  },
  "krivicno-i-prekrsajno-pravo": {
    title: "Criminal and Misdemeanor Lawyer Belgrade",
    heading: "Criminal and Misdemeanor Defense Lawyer",
    description:
      "Criminal and misdemeanor lawyer in Belgrade, Serbia: defense in criminal, misdemeanor and economic offense proceedings.",
    lead: "MB Law is a criminal and misdemeanor defense lawyer in Belgrade, defending individuals and companies from the first police contact to the final decision.",
  },
};

const ru: Record<string, PracticeSeo> = {
  "korporativno-pravo": {
    title: "Корпоративный адвокат в Белграде",
    heading: "Корпоративный адвокат в Сербии",
    description:
      "Корпоративный адвокат в Белграде: регистрация компании, передача долей, договоры, M&A, due diligence и корпоративное управление.",
    lead: "MB Law - адвокатская контора в Белграде, которая как корпоративный адвокат консультирует местных и иностранных учредителей, владельцев и директоров компаний.",
  },
  "poresko-i-carinsko-pravo": {
    title: "Налоговый адвокат в Белграде",
    heading: "Налоговый и таможенный адвокат",
    description:
      "Налоговый адвокат в Белграде: налоговые проверки, обжалование налоговых решений, трансфертное ценообразование, таможня и административный спор.",
    lead: "MB Law - налоговый и таможенный адвокат в Белграде, представляющий компании, предпринимателей и физических лиц в Налоговой управе, Таможенной управе и Административном суде.",
  },
  "prekrsajno-pravo": {
    title: "Адвокат по правонарушениям в Белграде",
    heading: "Адвокат по административным правонарушениям",
    description:
      "Адвокат по правонарушениям в Белграде: защита по делам о правонарушениях, штрафные постановления, нарушения ПДД, сроки давности и обжалование.",
    lead: "MB Law - адвокат по правонарушениям в Белграде, защищающий физических лиц, предпринимателей, компании и ответственных лиц по всей Сербии.",
  },
  "privredni-prestupi": {
    title: "Адвокат по хозяйственным правонарушениям",
    heading: "Адвокат по хозяйственным правонарушениям",
    description:
      "Адвокат по хозяйственным правонарушениям в Белграде: защита компаний и ответственных лиц в хозяйственном суде, от обвинения до окончательного решения.",
    lead: "MB Law - адвокат по хозяйственным правонарушениям в Белграде, защищающий компании и ответственных лиц в хозяйственных судах Сербии.",
  },
  "krivicno-pravo": {
    title: "Уголовный адвокат в Белграде",
    heading: "Адвокат по уголовным делам",
    description:
      "Адвокат по уголовным делам в Белграде: защита в уголовном процессе, содержание под стражей, экономические преступления, потерпевшие и экстрадиция.",
    lead: "MB Law - адвокат по уголовным делам в Белграде, защищающий подозреваемых и обвиняемых и представляющий потерпевших, от первого допроса до окончательного приговора.",
  },
  "prava-stranaca": {
    title: "Адвокат для иностранцев в Сербии",
    heading: "Адвокат для иностранцев в Сербии",
    description:
      "Адвокат для иностранцев в Белграде: ВНЖ и единое разрешение на пребывание и работу, визы, инвестиции, недвижимость и гражданство Сербии.",
    lead: "MB Law - адвокат для иностранцев в Белграде, помогающий иностранным гражданам и компаниям с ВНЖ, работой, инвестициями и гражданством в Сербии.",
  },
  "radno-pravo": {
    title: "Адвокат по трудовым спорам в Белграде",
    heading: "Адвокат по трудовому праву",
    description:
      "Адвокат по трудовым спорам в Белграде: трудовой договор, увольнение, трудовые споры, моббинг и соблюдение трудового законодательства работодателем.",
    lead: "MB Law - адвокат по трудовому праву в Белграде, представляющий и работников, и работодателей, от трудового договора до трудового спора в суде.",
  },
  "gradjansko-pravo": {
    title: "Адвокат по гражданским делам в Белграде",
    heading: "Адвокат по гражданским делам",
    description:
      "Адвокат по гражданским делам в Белграде: договоры, имущественные споры, развод и семейное право, наследство, возмещение ущерба и медиация.",
    lead: "MB Law - адвокат по гражданским делам в Белграде, представляющий физических и юридических лиц в имущественных, договорных, семейных и наследственных спорах.",
  },
  nepokretnosti: {
    title: "Адвокат по недвижимости в Белграде",
    heading: "Адвокат по недвижимости и строительству",
    description:
      "Адвокат по недвижимости в Белграде: проверка и покупка квартиры, договоры, кадастр, легализация, строительные проекты и аренда.",
    lead: "MB Law - адвокат по недвижимости в Белграде, сопровождающий покупателей, продавцов, инвесторов и иностранцев при покупке, строительстве и регистрации в кадастре.",
  },
  "naplata-potrazivanja-i-izvrsenje": {
    title: "Адвокат по взысканию долгов в Белграде",
    heading: "Адвокат по взысканию задолженности",
    description:
      "Адвокат по взысканию долгов в Белграде: досудебная претензия, исполнение на основании достоверных документов, иск и взыскание задолженности.",
    lead: "MB Law - адвокат по взысканию задолженности в Белграде, взыскивающий долги для компаний и физических лиц через претензию, иск и исполнительное производство.",
  },
  "naknada-stete": {
    title: "Адвокат по возмещению ущерба в Белграде",
    heading: "Адвокат по возмещению ущерба",
    description:
      "Адвокат по возмещению ущерба в Белграде: ДТП, телесные повреждения, материальный и моральный вред и споры со страховыми компаниями.",
    lead: "MB Law - адвокат по возмещению ущерба в Белграде, представляющий потерпевших в спорах с виновными лицами и страховыми компаниями.",
  },
  "upravni-postupci-i-sporovi": {
    title: "Адвокат по административным спорам",
    heading: "Адвокат по административным делам",
    description:
      "Адвокат по административным спорам в Белграде: представительство в органах власти, обжалование решений и иски в Административный суд.",
    lead: "MB Law - адвокат по административным делам в Белграде, представляющий граждан и компании в органах публичной власти и Административном суде.",
  },
  "zastita-podataka-o-licnosti": {
    title: "Адвокат по защите персональных данных",
    heading: "Адвокат по защите персональных данных",
    description:
      "Адвокат по защите персональных данных в Белграде: соответствие закону Сербии и GDPR, политики конфиденциальности, договоры и дела у Уполномоченного.",
    lead: "MB Law - адвокат по защите персональных данных в Белграде, помогающий компаниям привести бизнес в соответствие с законом Сербии и GDPR.",
  },
  "posebne-oblasti-ekspertize": {
    title: "IT-адвокат в Белграде",
    heading: "Адвокат по IT, инновациям и экологии",
    description:
      "IT-адвокат в Белграде: IT-договоры, программное обеспечение, товарные знаки и авторское право, инновационные отрасли и экологическое право.",
    lead: "MB Law - адвокатская контора в Белграде, консультирующая IT-компании, инноваторов и инвесторов по интеллектуальной собственности, новым технологиям и экологии.",
  },
  "krivicno-i-prekrsajno-pravo": {
    title: "Адвокат по уголовным делам в Белграде",
    heading: "Адвокат по уголовным делам и правонарушениям",
    description:
      "Адвокат по уголовным делам и правонарушениям в Белграде: защита в уголовном процессе, по правонарушениям и хозяйственным правонарушениям.",
    lead: "MB Law - адвокат по уголовным делам и правонарушениям в Белграде, защищающий физических и юридических лиц от первого контакта с полицией до окончательного решения.",
  },
};

const practiceSeo: Record<Locale, Record<string, PracticeSeo>> = { sr, en, ru };

export function getPracticeSeo(slug: string, locale: Locale): PracticeSeo | undefined {
  return practiceSeo[locale][slug];
}
