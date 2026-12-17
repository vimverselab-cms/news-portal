/* ==========================================================================
   YOUR NEWS — site configuration
   --------------------------------------------------------------------------
   This is the only file most buyers need to edit. Brand, contact details,
   WhatsApp number, reference prefix, storage keys and the default language
   all live here. Every page reads these values through CONFIG.
   ========================================================================== */

const CONFIG = {
  /* Brand ----------------------------------------------------------------- */
  siteName: "YOUR NEWS",
  siteTagline: {
    bn: "স্বাধীন সাংবাদিকতা, নির্ভরযোগ্য সংবাদ",
    en: "Independent journalism, trusted reporting"
  },
  edition: {
    bn: "ঢাকা সংস্করণ",
    en: "Dhaka edition"
  },

  /* WhatsApp and references ----------------------------------------------- */
  // International format, digits only — no plus sign and no spaces.
  whatsappNumber: "8801817807594",
  // Used at the start of every desk reference: NW-261114-K7Q2
  refPrefix: "NW",

  /* Language -------------------------------------------------------------- */
  // "bn" or "en". Visitors can still switch; this is the first-visit default.
  defaultLang: "bn",

  /* Editorial team -------------------------------------------------------- */
  editor: "রায়হান কবির",
  editorEn: "Raihan Kabir",
  publisher: "সাবরিনা চৌধুরী",
  publisherEn: "Sabrina Chowdhury",

  /* Contact --------------------------------------------------------------- */
  contact: {
    phone: "+880 1817 807594",
    phoneHref: "+8801817807594",
    email: "desk@yournews.com.bd",
    address: "House 12, Road 5, Dhanmondi, Dhaka 1205",
    addressBn: "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা ১২০৫",
    hours: "Sat–Thu, 9:00 am – 9:00 pm",
    hoursBn: "শনি–বৃহস্পতি, সকাল ৯টা – রাত ৯টা"
  },

  /* Placeholder weather strip (replace with your own widget if you wish) -- */
  weather: {
    city: "Dhaka",
    cityBn: "ঢাকা",
    temp: "28°",
    label: "Light cloud",
    labelBn: "হালকা মেঘ"
  },

  /* Social links (the footer shows only the icons you fill in) ------------- */
  social: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    tiktok: "#",
    whatsappChannel: ""
  },

  /* Ad slots -------------------------------------------------------------- */
  // Set an image URL to replace the labelled placeholder artwork.
  ads: {
    leaderboard: { width: 970, height: 90, image: "" },
    box: { width: 300, height: 250, image: "" }
  },

  /* Local storage keys ---------------------------------------------------- */
  // Change the "nw" prefix if you run more than one site on the same domain.
  storageKeys: {
    bookmarks: "nw.bookmarks.v1",
    history: "nw.history.v1",
    fontSize: "nw.fontSize.v1",
    lang: "nw.lang.v1",
    theme: "nw.theme.v1",
    submissions: "nw.submissions.v1",
    profile: "nw.profile.v1",
    contacts: "nw.contacts.v1",
    newsletter: "nw.newsletter.v1",
    waTip: "nw.waTip.v1"
  }
};
