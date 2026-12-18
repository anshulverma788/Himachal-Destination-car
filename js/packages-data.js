/* ==========================================================
   Himachal Destination — Shared Package Data & Helpers
   ========================================================== */

window.HD_DATA = {
  WHATSAPP_NUMBER: "918219366010",
  DISPLAY_PHONE: "+91-8219366010",

  PICKUP_SURCHARGE: {
    Chandigarh: 500,
    Kalka: 400,
    Ambala: 800,
    Pathankot: 700,
    Amritsar: 1500,
    Delhi: 2200,
  },

  PACKAGES_DATA: {
    S: {
      heading: "SHIMLA TOUR",
      title: "Shimla Tour Package",
      days: 4,
      nights: 3,
      route: "Covers Mall Road, Jakhoo Temple, Kufri, Chail, Mashobra & Naldehra.",
      basePrice: 8500,
      variants: [
        {
          label: "1. Shimla Tour 3 Nights & 4 Days",
          days: 4,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri Fun World & Green Valley Sightseeing",
            "Naldehra Golf Course, Mashobra & Shimla Local (Mall Road, Jakhoo)",
            "Shimla To {PICKUP} Drop",
          ],
        },
        {
          label: "2. Shimla Chail Tour 3 Nights & 4 Days",
          days: 4,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Chail Sightseeing (Kali Ka Tibba, Chail Palace)",
            "Shimla Local Sightseeing (Mall Road, Ridge, Christ Church)",
            "Shimla To {PICKUP} Drop",
          ],
        },
        {
          label: "3. Shimla Local Tour 2 Nights & 3 Days",
          days: 3,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Shimla Local Sightseeing",
            "Shimla To {PICKUP} Drop",
          ],
        },
      ],
    },
    M: {
      heading: "MANALI TOUR",
      title: "Manali Tour Package",
      days: 4,
      nights: 3,
      route: "Covers Hadimba Temple, Kullu, Solang Valley, Atal Tunnel & Vashisht.",
      basePrice: 11500,
      variants: [
        {
          label: "1. Manali Tour 3 Nights & 4 Days",
          days: 4,
          itinerary: [
            "{PICKUP} To Manali Transfer via Kullu Valley",
            "Manali Local Sightseeing (Hadimba Temple, Vashisht, Mall Road)",
            "Solang Valley / Atal Tunnel & Sissu Snow Point",
            "Manali To {PICKUP} Drop",
          ],
        },
        {
          label: "2. Manali Tour 4 Nights & 5 Days",
          days: 5,
          itinerary: [
            "{PICKUP} To Manali Transfer via Sundernagar & Pandoh",
            "Old Manali, Hadimba Temple, Club House & Tibetan Monastery",
            "Solang Valley / Rohtang Pass Snow Excursion",
            "Kullu River Rafting & Manikaran Sahib Day Trip",
            "Manali To {PICKUP} Drop",
          ],
        },
      ],
    },
    SM: {
      heading: "SHIMLA-MANALI",
      title: "Shimla-Manali",
      days: 6,
      nights: 5,
      route: "Covers Shimla, Kufri, Kullu, Manali, Solang Valley & Rohtang Pass.",
      basePrice: 15500,
      variants: [
        {
          label: "1. Shimla Manali Tour 4 Nights & 5 Days",
          days: 5,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Shimla Local Sightseeing",
            "Shimla-Manali Via Kullu (260 Kms, 7-8 Hrs)",
            "Manali Snow-point / Rohtang Pass",
            "Manali To {PICKUP} Drop",
          ],
        },
        {
          label: "2. Shimla Manali Tour 5 Nights & 6 Days",
          days: 6,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Shimla Local Sightseeing",
            "Shimla-Manali Via Kullu (260 Kms, 7-8 Hrs)",
            "Manali Snow-point / Rohtang Pass",
            "Old Manali / Manali Local Sightseeing",
            "Manali To {PICKUP} Drop",
          ],
        },
        {
          label: "3. Shimla Manali Tour 6 Nights & 7 Days",
          days: 7,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Shimla Local Sightseeing",
            "Shimla-Manali Via Kullu (260 Kms, 7-8 Hrs)",
            "Manali Snow-point / Rohtang Pass",
            "Old Manali / Manali Local Sightseeing",
            "Manali-Kullu-Manikaran Sightseeing",
            "Manali To {PICKUP} Drop",
          ],
        },
      ],
    },
    CH: {
      heading: "COMPLETE HIMACHAL TOUR",
      title: "Shimla + Manali + Dharamshala + Dalhousie",
      days: 9,
      nights: 8,
      route: "Covers Shimla, Manali, Dharamshala, McLeodganj, Dalhousie & Khajjiar.",
      basePrice: 24500,
      variants: [
        {
          label: "1. Complete Himachal Tour 8 Nights & 9 Days",
          days: 9,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri & Shimla Local Sightseeing",
            "Shimla To Manali Via Kullu (260 Kms, 7-8 Hrs)",
            "Solang Valley / Rohtang Pass Snow Point",
            "Manali Local & Naggar Castle Sightseeing",
            "Manali To Dharamshala Transfer (240 Kms, 7 Hrs)",
            "McLeodganj & Dharamshala Local to Dalhousie",
            "Khajjiar (Mini Switzerland) & Kalatop Sightseeing",
            "Dalhousie To {PICKUP} Drop",
          ],
        },
        {
          label: "2. Complete Himachal Grand Tour 9 Nights & 10 Days",
          days: 10,
          itinerary: [
            "{PICKUP} To Shimla Transfer",
            "Kufri, Chail & Shimla Local Sightseeing",
            "Shimla To Manali Via Kullu",
            "Solang Valley / Atal Tunnel & Sissu",
            "Manali Local & Manikaran Excursion",
            "Manali To Dharamshala Via Palampur Tea Gardens",
            "McLeodganj, Bhagsu Falls & Cricket Stadium",
            "Dharamshala To Dalhousie Transfer",
            "Khajjiar & Chamba Sightseeing",
            "Dalhousie To {PICKUP} Drop",
          ],
        },
      ],
    },
    DD: {
      heading: "DHARAMSHALA DALHOUSIE",
      title: "Dharamshala + Dalhousie",
      days: 5,
      nights: 4,
      route: "Covers McLeodganj, Bhagsu Falls, Khajjiar (Mini Switzerland) & Chamba.",
      basePrice: 13800,
      variants: [
        {
          label: "1. Dharamshala Dalhousie Tour 4 Nights & 5 Days",
          days: 5,
          itinerary: [
            "{PICKUP} To Dharamshala Transfer",
            "McLeodganj, Dalai Lama Temple, Bhagsu Falls & Dal Lake",
            "Dharamshala To Dalhousie Transfer (120 Kms, 4 Hrs)",
            "Khajjiar (Mini Switzerland) & Kalatop Wildlife Sanctuary",
            "Dalhousie To {PICKUP} Drop",
          ],
        },
        {
          label: "2. Dharamshala Dalhousie Tour 5 Nights & 6 Days",
          days: 6,
          itinerary: [
            "{PICKUP} To Dharamshala Transfer",
            "McLeodganj & Naddi Sunset Point Sightseeing",
            "Dharamshala Cricket Stadium & Kangra Fort to Dalhousie",
            "Khajjiar & Dainkund Peak Sightseeing",
            "Chamba Valley & Panchpula Excursion",
            "Dalhousie To {PICKUP} Drop",
          ],
        },
      ],
    },
    KV: {
      heading: "KINNAUR VALLEY",
      title: "Kinnaur Valley",
      days: 6,
      nights: 5,
      route: "Covers Narkanda, Sarahan, Sangla Valley, Chitkul (Last Village) & Kalpa.",
      basePrice: 18500,
      variants: [
        {
          label: "1. Kinnaur Valley Tour 5 Nights & 6 Days",
          days: 6,
          itinerary: [
            "{PICKUP} To Shimla / Narkanda Transfer",
            "Narkanda To Sangla Valley Via Sarahan Bhimakali Temple",
            "Chitkul (Last Indian Village) & Sangla Local Sightseeing",
            "Sangla To Kalpa & Roghi Suicide Point (Kinner Kailash View)",
            "Kalpa To Shimla Return Transfer",
            "Shimla To {PICKUP} Drop",
          ],
        },
      ],
    },
    SVM: {
      heading: "SPITI VALLEY VIA MANALI",
      title: "Spiti Valley Via Manali",
      days: 7,
      nights: 6,
      route: "Covers Atal Tunnel, Kunzum Pass, Kaza, Key Monastery, Kibber & Chandratal.",
      basePrice: 24000,
      variants: [
        {
          label: "1. Spiti Valley Via Manali 6 Nights & 7 Days",
          days: 7,
          itinerary: [
            "{PICKUP} To Manali Transfer",
            "Manali To Kaza Via Atal Tunnel, Gramphu & Kunzum Pass",
            "Key Monastery, Kibber Village & Chicham Bridge",
            "Langza, Hikkim (Highest Post Office) & Komik Village",
            "Pin Valley, Tabo Monastery & Dhankar Excursion",
            "Kaza To Chandratal Lake Camp / Manali",
            "Manali To {PICKUP} Drop",
          ],
        },
      ],
    },
    KS: {
      heading: "KINNAUR + SPITI VALLEY",
      title: "Kinnaur Valley + Spiti Valley",
      days: 9,
      nights: 8,
      route: "Covers Shimla, Sangla, Kalpa, Nako, Tabo, Kaza, Chandratal & Manali.",
      basePrice: 31500,
      variants: [
        {
          label: "1. Kinnaur + Spiti Full Loop 8 Nights & 9 Days",
          days: 9,
          itinerary: [
            "{PICKUP} To Shimla / Narkanda Transfer",
            "Narkanda To Sangla & Chitkul Valley",
            "Sangla To Kalpa Sightseeing",
            "Kalpa To Nako Lake & Tabo Monastery",
            "Tabo To Kaza Via Dhankar & Pin Valley",
            "Kaza Local: Key, Kibber, Langza, Hikkim & Komik",
            "Kaza To Chandratal Lake Via Losar & Kunzum Pass",
            "Chandratal To Manali Via Atal Tunnel",
            "Manali To {PICKUP} Drop",
          ],
        },
      ],
    },
  },

  formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  },

  escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  },
};
