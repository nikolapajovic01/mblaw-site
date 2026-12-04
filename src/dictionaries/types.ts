export type Dictionary = {
  meta: {
    homeTitle: string;
    homeDescription: string;
    /** Suffix appended to practice-area titles, e.g. "Radno pravo - advokat Beograd". */
    practiceTitleSuffix: string;
    aboutDescription: string;
    practiceAreasDescription: string;
    teamDescription: string;
    insightsDescription: string;
    contactDescription: string;
    privacyDescription: string;
    termsDescription: string;
    /** Used for attorney pages: "{name}, {role} | MB Law". */
    attorneyTitleSuffix: string;
  };
  nav: {
    home: string;
    about: string;
    practiceAreas: string;
    team: string;
    insights: string;
    contact: string;
  };
  langSwitch: {
    label: string;
  };
  header: {
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    headingLine1: string;
    headingLine2: string;
    paragraph: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    link: string;
    heroLead: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    howEyebrow: string;
    howTitle: string;
    howSteps: { no: string; title: string; text: string }[];
    stepLabel: string;
    approachNavLabel: string;
  };
  practiceAreas: {
    eyebrow: string;
    heading: string;
    details: string;
    viewAll: string;
    menuAll: string;
    groups: Record<string, { title: string; navTitle?: string; navLine: string }>;
    indexLead: string;
    onThisPage: string;
    inThisGroup: string;
    tocLabel: string;
    groupNavLabel: string;
    pagerLabel: string;
    breadcrumbLabel: string;
    groupPrefix: string;
  };
  team: {
    eyebrow: string;
    heading: string;
    partnersLabel: string;
    moreAboutAttorney: string;
    linkedIn: string;
    comingSoon: string;
    allPartners: string;
    networkEyebrow: string;
    networkHeading: string;
    networkLead: string;
    networkSupport: string;
    attorneys: Record<
      string,
      { role: string; bio: string; detail: string; paragraphs: string[] }
    >;
  };
  insights: {
    eyebrow: string;
    heading: string;
    prev: string;
    next: string;
    viewAll: string;
    readMore: string;
    indexLead: string;
    filterAll: string;
    filterAriaLabel: string;
    moreInsights: string;
    // On non-Serbian locales this explains that articles exist in Serbian only.
    emptyState: string;
    // Link to the Serbian list, shown on non-Serbian locales (empty on sr).
    serbianOnlyLink: string;
    authorLabel: string;
    readingTime: string;
    faqHeading: string;
    /** Shown next to the publish date when the article was edited on a later day. */
    updatedLabel: string;
    tocHeading: string;
    shareLabel: string;
    copyLink: string;
    linkCopied: string;
  };
  cta: {
    eyebrow: string;
    heading: string;
    paragraph: string;
    button: string;
    orContact: string;
    phoneLabel: string;
    addressLabel: string;
    emailLabel: string;
    city: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    practiceHeading: string;
    contactHeading: string;
    city: string;
    rights: string;
    privacyPolicy: string;
    termsOfUse: string;
    cookieSettings: string;
  };
  mobileActions: {
    scrollTop: string;
    openViber: string;
    openWhatsapp: string;
    openTelegram: string;
    callOffice: string;
  };
  contactPage: {
    lead: string;
    formEyebrow: string;
    formTitle: string;
    formLead: string;
    openInMaps: string;
  };
  contactForm: {
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    areaLabel: string;
    areaPlaceholder: string;
    messageLabel: string;
    footnote: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    errorName: string;
    errorEmail: string;
    errorMessage: string;
    errorSend: string;
    /** Marketing consent checkbox: before + link (privacy policy) + after, shown as one sentence. */
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
  };
  consent: {
    title: string;
    body: string;
    learnMore: string;
    acceptAll: string;
    reject: string;
    settings: string;
    save: string;
    necessary: string;
    necessaryDesc: string;
    alwaysOn: string;
    analytics: string;
    analyticsDesc: string;
    marketing: string;
    marketingDesc: string;
  };
  common: {
    firstStepCta: string;
  };
  legal: {
    privacy: LegalDocument;
    terms: LegalDocument;
  };
};

export type LegalDocument = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    /** Anchor id, e.g. "kolacici" for /politika-privatnosti#kolacici. */
    id?: string;
    table?: { head: string[]; rows: string[][] };
  }[];
  otherPage: string;
};
