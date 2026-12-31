// ============================================================
//  CENTRALIZED WEDDING CONFIGURATION FILE
//  Personal details (names, contacts, addresses, dates, venues)
//  are stored here. Edit this file to customize for any couple.
// ============================================================

export const weddingConfig = {
  // ── Couple (Personal names remain unchanged across languages) ─
  groom: {
    firstName: "Aviral",
    lastName: "Tripathi",
    fullName: "Aviral Tripathi",
    photo: "/images/groom.jpg",
  },
  bride: {
    firstName: "Manisha",
    lastName: "Dubey",
    fullName: "Manisha Dubey",
    photo: "/images/bride.jpg",
  },

  // ── Groom's Family ───────────────────────────────────────────
  groomFamily: {
    surname: "Tripathi",
    father: {
      name: "Sunil Tripathi",
    },
    mother: {
      name: "Saroj Tripathi",
    },
    contact: "+91 9350485083, +91 9211544056, +91 8510042901",
    primaryPhone: "+919350485083",
    address: "100, Shyampark Sahibabad gzb, – 201005",
    city: "Sahibabad",
    state: "UP",
  },

  // ── Bride's Family ───────────────────────────────────────────
  brideFamily: {
    surname: "Dubey",
    father: {
      name: "Rajendra Dubey",
    },
    mother: {
      name: "Rajeshwari Dubey",
    },
    contact: "+91 8750616273",
    // primaryPhone: "+919876512345",
    address: "Agra, Uttar Pradesh – 282001",
    city: "Agra",
    // state: "Delhi",
  },

  // ── Wedding Date & Time (ISO 8601) ───────────────────────────
  weddingDate: "2027-01-23T20:00:00+05:30",

  // ── Events Schedule (Dates/times formatted dynamically by locale) ─
  events: [
    {
      id: "haldi" as const,
      emoji: "🌼",
      isoDate: "2027-01-20T10:00:00+05:30",
      venue: "Tripathi Residence",
      address: "100, Shyam park Sahibabad, Gzb, Uttar Pradesh",
      icon: "sun",
    },
    {
      id: "mehendi" as const,
      emoji: "🌿",
      isoDate: "2027-01-22T20:00:00+05:30",
      venue: "Tripathi Residence",
      address: "100, Shyam park Sahibabad, Gzb, Uttar Pradesh",
      icon: "leaf",
    },
    {
      id: "sangeet" as const,
      emoji: "🎶",
      isoDate: "2027-01-22T22:00:00+05:30",
      venue: "Tripathi Residence",
      address: "100, Shyampark Sahibabad, Gzb, Uttar Pradesh",
      icon: "music",
    },
    {
      id: "wedding" as const,
      emoji: "💍",
      isoDate: "2027-01-23T20:00:00+05:30",
      venue: "Krishna Marriage Home",
      address: "Agra",
      icon: "rings",
    },
    {
      id: "reception" as const,
      emoji: "🥂",
      isoDate: "2027-01-25T19:30:00+05:30",
      venue: "Royal Orchid Banquet ",
      address: "98, Grand Trunk Rd A Block Shyam park ext, Sahibabad, Ghaziabad, Uttar Pradesh 201005",
      icon: "champagne",
    },
  ],

  // ── Primary Venue ────────────────────────────────────────────
  primaryVenue: {
    name: "Royal Orchid Banquet",
    address: "98, Grand Trunk Rd A Block Shyam park ext, Sahibabad, Ghaziabad, Uttar Pradesh 201005",
    city: "Sahibabad",
    state: "Uttar Pradesh",
    pincode: "201005",
    fullAddress: "98, Grand Trunk Rd A Block Shyam park ext, Sahibabad, Ghaziabad, Uttar Pradesh 201005",
    googleMapsUrl:
      "https://www.google.com/maps/place/royal+orchid+banquet+shyam+park/data=!4m2!3m1!1s0x390cfa8604dc8d0b:0x658bf7d0c228cb7f?sa=X&ved=1t:242&ictx=111",
   googleMapsEmbed:
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8!2d77.23745279999999!3d28.5376512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfa8604dc8d0b%3A0x658bf7d0c228cb7f!2sRoyal%20Orchid%20Banquet%2C%20Shyam%20Park!5e0!3m2!1sen!2sin!4v1710000000000",
phone: "+91 141 238 5700",
  },

  // ── RSVP Settings ────────────────────────────────────────────
  rsvp: {
    enabled: true,
    deadlineIso: "2027-01-10T23:59:59+05:30",
    whatsappNumber: "919350485083",
    groomWhatsapp: "919350485083",
    brideWhatsapp: "919876512345",
  },

  // ── Music ────────────────────────────────────────────────────
  music: {
    enabled: true,
    src: "/music/saathiya.mp3",
    title: "Saathiya",
    artist: "A. R. Rahman",
  },

  // ── Gallery / Photography ────────────────────────────────────
  gallery: [
    "/images/couple-1.jpg",
    "/images/couple-2.jpg",
    "/images/couple-3.jpg",
    "/images/couple-4.jpg",
    "/images/couple-5.jpg",
    "/images/couple-6.jpg",
  ],

  // ── SEO & Open Graph ─────────────────────────────────────────
  seo: {
    title: "Aviral & Manisha — Wedding Invitation | Jan 23, 2027",
    description:
      "Join us in celebrating the wedding of Aviral Tripathi & Manisha Dubey on January 23, 2027 at Krishna Marriage Home Agra. A celebration of love, family, and new beginnings.",
    ogImage: "/images/og-cover.jpg",
    keywords: "Aviral Manisha wedding, wedding invitation, Shyampark wedding 2027",
  },
};

export type WeddingConfig = typeof weddingConfig;
