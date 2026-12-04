import type { Dictionary } from "@/dictionaries/types";

export const legalEn: Dictionary["legal"] = {
  // TODO: pregled advokata (dopune Evolio tracking paketa, decembar 2026).
  privacy: {
    eyebrow: "LEGAL NOTICE",
    title: "Privacy Policy",
    updated: "Last updated: 4 December 2026.",
    intro:
      "This policy explains what data we collect when you use mblaw.rs, why we use it, and what rights you have. It covers website visitors. A full client file is opened only after you formally instruct us.",
    otherPage: "Terms of Use",
    sections: [
      {
        heading: "Who processes the data",
        paragraphs: [
          "The controller is MB Law - Marković & Bogdanović Joint Law Office, Resavska 68, 11000 Belgrade, Serbia. Email: office@mblaw.rs. Phone: +381 65 389 4111.",
          "No data protection officer has been appointed. Send any question about your data to office@mblaw.rs.",
        ],
      },
      {
        heading: "What we collect",
        paragraphs: [
          "The contact form asks for your name, email, optional phone and practice area, and your message. When you submit an inquiry, the data is sent to our server and delivered to office@mblaw.rs through Resend, so we can reply.",
          "With the inquiry we also record the visit source: where you came to the site from (for example search, our Google profile, an ad or another site), campaign tags in the link and the first page you opened. Your name, contact details and visit source are recorded with the service provider Evolio. Evolio does not store the text of your message.",
          "In the form you can separately tick that you want updates by email. The box is unticked by default and is not a condition for sending an inquiry.",
          "If you call us, or write on Viber or WhatsApp, the exchange goes through your device and those services.",
          "The site is hosted on Vercel. When you visit, the server may log technical data such as IP address, browser and the page requested, for security and to keep the site running.",
          "The Contact page embeds Google Maps. Google may process data under its own rules.",
          "If you accept analytics cookies, Google Analytics records the pages you open, clicks on phone, email, Viber, WhatsApp and map links, approximate location and device type. We never send your name, email, phone or message to Google Analytics.",
        ],
      },
      {
        id: "kolacici",
        heading: "Cookies",
        paragraphs: [
          "We set analytics cookies (Google Analytics) only with your consent. We do not use marketing cookies. Embedded maps and links to Viber or WhatsApp may use cookies or similar technologies of those third parties.",
          "Without your consent Google Analytics is not loaded, and the visit source is kept only while the page is open. The site uses the following cookies:",
        ],
        table: {
          head: ["Cookie", "Purpose", "Duration", "Type"],
          rows: [
            ["evolio_consent", "Remembers your cookie choice.", "12 months", "Necessary"],
            ["_ga", "Google Analytics: distinguishes visitors.", "2 years", "Analytics, with consent"],
            ["_ga_36GHE8KWGH", "Google Analytics: keeps the visit state.", "2 years", "Analytics, with consent"],
            ["evolio_ft", "First visit source, for example search, an ad or a direct visit.", "90 days", "Analytics, with consent"],
            ["evolio_lt", "Latest visit source.", "90 days", "Analytics, with consent"],
          ],
        },
      },
      {
        heading: "Purpose and legal basis",
        paragraphs: [
          "We use an inquiry only to reply and to assess whether we can take the matter. The basis is your request and our legitimate interest in conducting correspondence.",
          "We use analytics cookies on the basis of consent. We record the visit source with an inquiry on the basis of our legitimate interest in knowing how clients find us. We send updates by email only if you ticked that box in the form.",
          "If you become a client, later processing follows the engagement agreement and attorney-client confidentiality.",
        ],
      },
      {
        heading: "Who we share data with",
        paragraphs: [
          "We do not sell personal data. Access is limited to the office and, where necessary, hosting (Vercel) and email delivery (Resend). If the law requires it, we may disclose data to a competent authority.",
          "Our processors are: Vercel (hosting), Resend (email delivery), Google Analytics (only with consent) and Evolio, Belgrade: provider of inquiry and visit source records.",
          "Vercel, Resend and Google may process data outside Serbia, including in the United States. Such transfers rely on standard contractual clauses and the data processing agreements these providers offer.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep messages as long as needed to reply and to keep a record of correspondence, or as required by law. Hosting logs are kept briefly, under the host's rules.",
          "Inquiries that do not lead to an engagement are kept for 12 months from the last contact. Client data is kept for the term of the engagement and for the periods required by accounting law. Technical logs are kept for up to 30 days. Google Analytics data is kept for at most 14 months. Cookie durations are listed in the table in the Cookies section.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You may request access, correction, deletion, restriction or object to processing by writing to office@mblaw.rs.",
          "You may withdraw consent to analytics cookies and to email updates at any time, through the Cookie settings link at the bottom of every page or by writing to office@mblaw.rs. Withdrawal does not affect processing carried out before it.",
          "You may lodge a complaint with the Commissioner for Information of Public Importance and Personal Data Protection of the Republic of Serbia. If you are in the European Union, you may also contact your local supervisory authority.",
        ],
      },
      {
        heading: "Attorney-client confidentiality",
        paragraphs: [
          "Sending an inquiry through the site does not, by itself, create an attorney-client relationship or automatically attract legal professional privilege. That relationship begins when the office accepts the matter and we agree the terms.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "If the way the site works changes, we will update this page.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL NOTICE",
    title: "Terms of Use",
    updated: "Updated 24 September 2026.",
    intro: "These terms apply to the use of mblaw.rs. By using the site, you accept them.",
    otherPage: "Privacy Policy",
    sections: [
      {
        heading: "This site is not legal advice",
        paragraphs: [
          "The texts on this site are general information about the firm and its practice areas. They are not legal advice and do not replace a conversation with a lawyer about your case.",
        ],
      },
      {
        heading: "An inquiry is not an engagement",
        paragraphs: [
          "The contact form, email, phone, Viber or WhatsApp are ways to reach us. An attorney-client relationship begins only when the office accepts the matter and we agree the terms.",
        ],
      },
      {
        heading: "Accuracy",
        paragraphs: [
          "We aim to keep the site accurate. Laws and practice change, so content may become outdated. We are not responsible for decisions made solely on the basis of this site.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The name, texts, photographs and design of the site belong to the firm or to those who licensed them to us. They may not be copied for commercial use without our consent.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Use the site lawfully. Interfering with the site, unauthorized access, and sending false or abusive inquiries are not allowed.",
        ],
      },
      {
        heading: "Links and embedded content",
        paragraphs: [
          "The site links to Google Maps, Viber and WhatsApp. Those services have their own terms.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "The site is provided as it stands. We are not liable for temporary unavailability, display errors, or damage arising from use of the site, except where the law requires otherwise.",
        ],
      },
      {
        heading: "Languages",
        paragraphs: [
          "The site is available in Serbian, English and Russian. If the versions differ, the Serbian text prevails.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "The law of the Republic of Serbia applies. Courts in Belgrade have jurisdiction, unless a mandatory rule requires otherwise.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions: office@mblaw.rs. Address: Resavska 68, 11000 Belgrade, Serbia. Phone: +381 65 389 4111.",
        ],
      },
    ],
  },
};
