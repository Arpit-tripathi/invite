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
      name: "Suresh Chandra Gupta",
    },
    mother: {
      name: "Meena Gupta",
    },
    contact: "+91 98765 12345",
    primaryPhone: "+919876512345",
    address: "15, Rose Garden Colony, Civil Lines, Delhi – 110054",
    city: "New Delhi",
    state: "Delhi",
  },

  // ── Wedding Date & Time (ISO 8601) ───────────────────────────
  weddingDate: "2027-01-23T20:00:00+05:30",

  // ── Events Schedule (Dates/times formatted dynamically by locale) ─
  events: [
    {
      id: "haldi" as const,
      emoji: "🌼",
      isoDate: "2027-01-22T10:00:00+05:30",
      venue: "Tripathi Residence",
      address: "100, Shyampark Sahibabad, Gzb, Uttar Pradesh",
      icon: "sun",
    },
    {
      id: "mehendi" as const,
      emoji: "🌿",
      isoDate: "2027-02-12T16:00:00+05:30",
      venue: "The Royal Garden",
      address: "Hotel Rajputana Palace, Jaipur, Rajasthan",
      icon: "leaf",
    },
    {
      id: "sangeet" as const,
      emoji: "🎶",
      isoDate: "2027-02-13T19:00:00+05:30",
      venue: "Crystal Ballroom",
      address: "The Leela Palace, Jaipur, Rajasthan",
      icon: "music",
    },
    {
      id: "wedding" as const,
      emoji: "💍",
      isoDate: "2027-01-23T20:00:00+05:30",
      venue: "The Grand Pavilion",
      address: "Rambagh Palace, Bhawani Singh Road, Jaipur, Rajasthan",
      icon: "rings",
    },
    {
      id: "reception" as const,
      emoji: "🥂",
      isoDate: "2027-01-25T19:30:00+05:30",
      venue: "The Royal Terrace",
      address: "Rambagh Palace, Bhawani Singh Road, Jaipur, Rajasthan",
      icon: "champagne",
    },
  ],

  // ── Primary Venue ────────────────────────────────────────────
  primaryVenue: {
    name: "Rambagh Palace",
    address: "Bhawani Singh Road, Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302005",
    fullAddress: "Rambagh Palace, Bhawani Singh Road, Jaipur, Rajasthan – 302005",
    googleMapsUrl:
      "https://www.google.com/maps/place/Rambagh+Palace/@26.8961,75.8249,17z",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8!2d75.8249!3d26.8961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db57eeccccccd%3A0x5a01ec29e9c0bab2!2sRambagh%20Palace!5e0!3m2!1sen!2sin!4v1234567890",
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
    src: "/music/background.mp3",
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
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
      "Join us in celebrating the wedding of Aviral Tripathi & Manisha Dubey on January 23, 2027 at Rambagh Palace, Jaipur. A celebration of love, family, and new beginnings.",
    ogImage: "/images/og-cover.jpg",
    keywords: "Aviral Manisha wedding, wedding invitation, Shyampark wedding 2027",
  },
};

export type WeddingConfig = typeof weddingConfig;
