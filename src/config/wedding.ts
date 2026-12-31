/**
 * Everything guests read on the site lives in this file.
 * Optional values are empty strings or empty arrays: leave them empty and the
 * matching feature stays hidden.
 */

export type EventId = "haldi" | "wedding" | "reception";

export interface WeddingEvent {
  id: EventId;
  name: string;
  /** Title used in calendar entries. */
  calendarTitle: string;
  day: string;
  date: string;
  time: string;
  /** Short place name, shown in bold. */
  place: string;
  /** Rest of the address, shown under the place name. */
  address: string;
  /** Full location written into calendar entries. */
  calendarLocation: string;
  description: string;
  /** UTC, in the iCalendar format YYYYMMDDTHHMMSSZ. */
  startUtc: string;
  endUtc: string;
}

export interface CouplePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FamilyMember {
  names: string;
  relation: string;
}

export interface WeddingConfig {
  couple: {
    groom: string;
    bride: string;
    names: string;
    monogram: string;
    groomLine: string;
    brideLine: string;
    brideGrandparentLine: string;
    /** Family village, shown under each name. Leave empty to hide. */
    groomVillage: string;
    brideVillage: string;
  };
  date: {
    long: string;
    short: string;
    /** Wedding muhurat, with the IST offset, so it is right in every time zone. */
    muhuratIso: string;
    /** When the last event ends. */
    celebrationsEndIso: string;
    muhuratTime: string;
  };
  venue: {
    heading: string;
    shortPlace: string;
    fullAddress: string;
    travelNote: string;
    mapEmbedUrl: string;
    mapTitle: string;
    fallbackDirectionsUrl: string;
    directionsLabel: string;
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    mapLoadingNote: string;
  };
  events: Record<EventId, WeddingEvent>;
  copy: {
    skipLink: string;
    gate: { blessing: string; intro: string; button: string; label: string };
    hero: {
      before: string;
      after: string;
      dateLine: string;
      eventsButton: string;
      directionsButton: string;
    };
    traditions: { heading: string; text: string; villageLabel: string };
    scratch: {
      heading: string;
      hint: string;
      caption: string;
      revealButton: string;
      revealedMessage: string;
    };
    countdown: {
      heading: string;
      units: { days: string; hours: string; minutes: string; seconds: string };
      during: string;
      after: string;
    };
    events: {
      heading: string;
      directions: string;
      addToCalendar: string;
      googleCalendar: string;
      icsCalendar: string;
    };
    blessings: {
      heading: string;
      text: string;
      lampLabel: string;
      litStatus: string;
      allLit: string;
    };
    rsvp: {
      heading: string;
      note: string;
      name: string;
      attending: string;
      guests: string;
      blessing: string;
      optional: string;
      submit: string;
      opened: string;
      openedLink: string;
      errors: { name: string; attending: string; guests: string; blessing: string };
      messageIntro: string;
    };
    gallery: {
      heading: string;
      open: string;
      close: string;
      previous: string;
      next: string;
    };
    family: { heading: string; bride: string; groom: string };
    footer: { closing: string };
    music: { play: string; pause: string };
    notFound: { title: string; text: string; button: string };
    error: { title: string; text: string; button: string };
  };
  family: { bride: FamilyMember[]; groom: FamilyMember[] };
  contact: { whatsappNumber: string };
  media: { musicSrc: string; couplePhotos: CouplePhoto[] };
  maps: { weddingUrl: string; haldiUrl: string };
  features: { scratchCard: boolean; familyList: boolean; venueMap: boolean };
  meta: { siteUrl: string; title: string; shortTitle: string; description: string };
}

const weddingAddress =
  "Ground opposite Shri Valmikeshwar Temple, Naigaon Koliwada, Naigaon West, Vasai 401207";

export const wedding: WeddingConfig = {
  /* ------------------------------------------------------------------ */
  /* Optional extras: fill these in when you have them                   */
  /* ------------------------------------------------------------------ */
  contact: {
    // Country code + number, digits only, e.g. "91XXXXXXXXXX".
    whatsappNumber: "",
  },
  media: {
    // e.g. "/audio/nadaswaram.mp3" (put the file in public/audio)
    musicSrc: "/audio/invitation.mp3",
    // e.g. { src: "/images/one.jpg", alt: "Ninaad and Anuja", width: 1600, height: 1067 }
    couplePhotos: [],
  },
  maps: {
    // Exact Google Maps share links. If weddingUrl is empty, a search link is used.
    // If haldiUrl is empty, the Haldi card shows no Directions button.
    weddingUrl: "",
    haldiUrl: "",
  },
  features: {
    scratchCard: true,
    familyList: false,
    // Set to true to show the Google map in "Find Your Way".
    venueMap: false,
  },

  /* ------------------------------------------------------------------ */
  /* The couple, the date and the venue                                  */
  /* ------------------------------------------------------------------ */
  couple: {
    groom: "Ninaad",
    bride: "Anuja",
    names: "Ninaad & Anuja",
    monogram: "N & A",
    groomLine: "son of Mr. Santosh & Mrs. Shailashree Suvarna",
    brideLine: "daughter of Mr. Mahendra & Mrs. Manisha Patil",
    brideGrandparentLine: "",
    groomVillage: "Mangalore",
    brideVillage: "Alibaug",
  },
  date: {
    long: "Sunday, 14 March 2027",
    short: "14 March 2027",
    muhuratIso: "2027-03-14T18:15:00+05:30",
    celebrationsEndIso: "2027-03-14T23:00:00+05:30",
    muhuratTime: "6:15 PM",
  },
  venue: {
    heading: "Find Your Way",
    shortPlace: "Naigaon, Vasai",
    fullAddress: weddingAddress,
    travelNote: "Nearest railway station: Naigaon (Western Line)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=19.3437609,72.8358921&z=17&output=embed",
    mapTitle:
      "Google Map showing Shri Valmikeshwar Temple in Naigaon Koliwada. The wedding ground is opposite the temple.",
    fallbackDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Valmikeshwar%20Mandir%2C%20Naigaon%20West&query_place_id=ChIJo3TV7kSu5zsR3RZRSIDIU68",
    directionsLabel: "Get Directions",
    copyLabel: "Copy Address",
    copiedLabel: "Copied",
    copyFailedLabel: "Press and hold the address to copy it",
    mapLoadingNote: "The map shows the temple. The ground is opposite it.",
  },
  events: {
    haldi: {
      id: "haldi",
      name: "Haldi",
      calendarTitle: "Haldi: Ninaad & Anuja",
      day: "Saturday",
      date: "13 March 2027",
      time: "7:00 PM to 10:00 PM",
      place: "Patil Niwas",
      address:
        "Near Ice Factory, Naigaon Koliwada, Naigaon West, Taluka Vasai, District Palghar",
      calendarLocation:
        "Patil Niwas, near Ice Factory, Naigaon Koliwada, Naigaon West, Taluka Vasai, District Palghar",
      description: "An evening of dance, music and laughter.",
      startUtc: "20270313T133000Z",
      endUtc: "20270313T163000Z",
    },
    wedding: {
      id: "wedding",
      name: "Wedding",
      calendarTitle: "Wedding: Ninaad & Anuja",
      day: "Sunday",
      date: "14 March 2027",
      time: "Muhurat 6:15 PM",
      place: "Ground opposite Shri Valmikeshwar Temple",
      address: "Naigaon Koliwada, Naigaon West, Vasai 401207",
      calendarLocation: weddingAddress,
      description: "Join us as Ninaad and Anuja begin their life together.",
      startUtc: "20270314T124500Z",
      endUtc: "20270314T133000Z",
    },
    reception: {
      id: "reception",
      name: "Reception",
      calendarTitle: "Reception: Ninaad & Anuja",
      day: "Sunday",
      date: "14 March 2027",
      time: "7:00 PM to 11:00 PM",
      place: "Same ground as the wedding",
      address: "Opposite Shri Valmikeshwar Temple, Naigaon Koliwada",
      calendarLocation: weddingAddress,
      description: "Stay for an evening of blessings, good food and good company.",
      startUtc: "20270314T133000Z",
      endUtc: "20270314T173000Z",
    },
  },

  /* ------------------------------------------------------------------ */
  /* Words on the page                                                   */
  /* ------------------------------------------------------------------ */
  copy: {
    skipLink: "Skip to the invitation",
    gate: {
      blessing: "Shree Ganeshaya Namah",
      intro: "The Wedding of",
      button: "Open Invitation",
      label: "Wedding invitation",
    },
    hero: {
      before: "Together with their families",
      after: "invite you to celebrate their wedding",
      dateLine: "Sunday, 14 March 2027 · Naigaon, Vasai",
      eventsButton: "View Events",
      directionsButton: "Get Directions",
    },
    traditions: {
      heading: "Two Traditions. One Celebration.",
      text: "From temple lamps to the Koli shore, two families bring their customs, their songs and their blessings together.",
      villageLabel: "Village",
    },
    scratch: {
      heading: "The Auspicious Hour",
      hint: "Scratch the gold to reveal the muhurat",
      caption: "Wedding Muhurat",
      revealButton: "Reveal",
      revealedMessage: "Muhurat revealed: Sunday, 14 March 2027, 6:15 PM",
    },
    countdown: {
      heading: "Until the muhurat",
      units: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      during: "The celebrations have begun",
      after: "Thank you for celebrating with us",
    },
    events: {
      heading: "The Celebrations",
      directions: "Directions",
      addToCalendar: "Add to Calendar",
      googleCalendar: "Google Calendar",
      icsCalendar: "Apple / Outlook (.ics)",
    },
    blessings: {
      heading: "Light a Lamp, Leave a Blessing",
      text: "Tap each lamp to light it.",
      lampLabel: "Lamp",
      litStatus: "lamps lit",
      allLit: "May their life together always be full of light.",
    },
    rsvp: {
      heading: "Will you join us?",
      note: "This opens WhatsApp with your message ready. Press send there to share it with us.",
      name: "Your name",
      attending: "I will attend",
      guests: "Number of guests",
      blessing: "Your blessing",
      optional: "optional",
      submit: "Send on WhatsApp",
      opened: "Your message is ready in WhatsApp. Press send there to share it.",
      openedLink: "WhatsApp did not open? Open it here",
      errors: {
        name: "Please enter your name.",
        attending: "Please choose at least one event.",
        guests: "Please enter a number from 1 to 10.",
        blessing: "Please keep your blessing within 300 characters.",
      },
      messageIntro: "RSVP for the wedding of Ninaad & Anuja",
    },
    gallery: {
      heading: "Ninaad & Anuja, in Pictures",
      open: "Open photo",
      close: "Close photo",
      previous: "Previous photo",
      next: "Next photo",
    },
    family: {
      heading: "With Blessings From",
      bride: "The Patil family",
      groom: "The Suvarna family",
    },
    footer: { closing: "With love from the Suvarna and Patil families" },
    music: { play: "Play music", pause: "Pause music" },
    notFound: {
      title: "This doorway leads nowhere",
      text: "The page you are looking for is not here, but the celebration is.",
      button: "Go to the invitation",
    },
    error: {
      title: "The lamp went out for a moment",
      text: "Something did not load as it should. Please try again.",
      button: "Try again",
    },
  },

  /* ------------------------------------------------------------------ */
  /* Family list: shown only when features.familyList is true            */
  /* ------------------------------------------------------------------ */
  family: {
    bride: [
      {
        names: "Late Mr. Rohidas Balkrishna Patil and Late Mrs. Parvati Rohidas Patil",
        relation: "Grandparents",
      },
      {
        names: "Mr. Rama Tukaram Patil and Mrs. Devyani Rama Patil",
        relation: "Grandparents",
      },
      {
        names: "Mr. Nandkumar Rohidas Patil and Mrs. Kaveri Nandkumar Patil",
        relation: "Uncle and Aunt",
      },
      {
        names: "Mr. Sachin Rama Patil and Mrs. Sonali Sachin Patil",
        relation: "Maternal Uncle and Aunt",
      },
      { names: "Late Mrs. Rajshri Gajendra Bhoir", relation: "Paternal Aunt" },
    ],
    groom: [],
  },

  meta: {
    // The public address of the site, used for link previews.
    siteUrl: "https://anuja-ninaad-wedding.vercel.app",
    title: "Ninaad & Anuja | 14 March 2027",
    shortTitle: "Ninaad & Anuja",
    description:
      "Together with their families, Ninaad and Anuja invite you to their wedding on Sunday, 14 March 2027 at Naigaon, Vasai.",
  },
};
