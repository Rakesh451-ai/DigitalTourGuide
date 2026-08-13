export const SPOTS_DATA = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    hindiName: "ताज महल",
    location: "Agra, Uttar Pradesh",
    state: "Uttar Pradesh",
    category: "Monuments",
    subCategory: "Mughal Architecture & World Wonder",
    isUnesco: true,
    rating: 4.9,
    reviewsCount: 142800,
    totalVisitors: "7.8M / year",
    heroImage: "/images/taj_mahal_hero_1786605833719.jpg",
    tagline: "An Eternal Jewel of Mughal Architecture & Universal Symbol of Love",
    coords: { lat: 27.1751, lng: 78.0421 },
    qrCodeUrl: "https://digitaltouristguider.com/spot/taj-mahal",
    languages: ["en", "hi", "fr", "es", "ja", "de"],
    
    multilingual: {
      en: {
        title: "Taj Mahal",
        tagline: "Symbol of Immortal Love & Architectural Wonder",
        overview: "Commissioned in 1632 by Mughal Emperor Shah Jahan to house the tomb of his beloved wife, Mumtaz Mahal. Built entirely of ivory-white marble inlaid with precious lapis lazuli, turquoise, and carnelian, it stands on the southern bank of the Yamuna River.",
        history: "Construction began in 1632 and took over 20 years, employing more than 20,000 artisans, calligraphers, and stonemasons from across Asia under the direction of chief architect Ustad Ahmad Lahori. The complex incorporates elements of Islamic, Persian, and Indian architecture in perfect symmetry.",
        spiritual: "While primarily a mausoleum, the complex incorporates a red sandstone Mosque on its western side, functioning as an active place of Friday prayer. The intricate floral Quranic calligraphy in thuluth script symbolizes the gardens of Paradise (Jannah).",
        architecture: "Features an octagon marble plinth, a colossal double dome rising 73 meters, four minarets tilted slightly outward to protect the tomb in case of earthquakes, and flawless reflective symmetry along its central lotus pond (Charbagh design).",
        rules: {
          timings: "Sunrise to Sunset (Closed on Fridays for prayers)",
          dressCode: "Modest attire recommended. Shoe covers are mandatory inside the main mausoleum.",
          prohibitedItems: "No luggage, big bags, food, tobacco, lighters, tripod, or drone photography allowed inside.",
          bestTime: "Early sunrise (6:00 AM) for tranquil crowds and soft light, or full moon night viewing."
        }
      },
      hi: {
        title: "ताज महल",
        tagline: "अमर प्रेम का प्रतीक और वास्तुकला का अद्भुत अजूबा",
        overview: "1632 में मुग़ल सम्राट शाहजहाँ द्वारा अपनी प्रिय पत्नी मुमताज़ महल की याद में बनवाया गया सफेद संगमरमर का मकबरा। यह यमुना नदी के दक्षिणी तट पर स्थित विश्व धरोहर स्थल है।",
        history: "इसका निर्माण 1632 में शुरू हुआ और 20 वर्षों से अधिक समय में पूरा हुआ। इसमें 20,000 से अधिक कारीगरों, सुलेखकों और पत्थर तराशने वालों ने काम किया।",
        spiritual: "इसके परिसर में एक लाल बलुआ पत्थर की मस्जिद भी है, जहाँ आज भी शुक्रवार की नमाज़ अदा की जाती है।",
        architecture: "73 मीटर ऊँचा मुख्य गुंबद, चार मीनारें और चारबाग शैली का बगीचा इसकी वास्तुकला की प्रमुख विशेषताएँ हैं।",
        rules: {
          timings: "सूर्योदय से सूर्यास्त तक (शुक्रवार को बंद)",
          dressCode: "शालीन वस्त्र पहने। मुख्य मकबरे में शू-कवर पहनना अनिवार्य है।",
          prohibitedItems: "ड्रोन, ट्राइपॉड, खाने-पीने का सामान और बड़े बैग वर्जित हैं।",
          bestTime: "सुबह 6:00 बजे (सूर्योदय के समय)"
        }
      },
      fr: {
        title: "Taj Mahal",
        tagline: "Symbole de l'amour immortel et merveille architecturale",
        overview: "Commandé en 1632 par l'empereur moghol Shah Jahan pour abriter le tombeau de son épouse Mumtaz Mahal. Construit entièrement en marbre blanc de Makrana.",
        history: "Le chantier a duré plus de 20 ans avec plus de 20 000 artisans venus d'Asie centrale et d'Inde.",
        spiritual: "Le complexe abrite également une mosquée en grès rouge active sur le côté ouest.",
        architecture: "Dôme double de 73 mètres, minarets inclinés et jardin Charbagh parfaitement symétrique.",
        rules: {
          timings: "Du lever au coucher du soleil (Fermé le vendredi)",
          dressCode: "Tenue correcte exigée. Surchaussures obligatoires à l'intérieur.",
          prohibitedItems: "Pas de grands sacs, nourriture, trépieds ou drones.",
          bestTime: "Au lever du soleil à 06h00."
        }
      },
      es: {
        title: "Taj Mahal",
        tagline: "Símbolo de amor inmortal y maravilla del mundo",
        overview: "Construido por el emperador mogol Shah Jahan en memoria de su amada esposa Mumtaz Mahal.",
        history: "Comenzó en 1632 y requirió más de 20.000 artesanos durante dos décadas.",
        spiritual: "Incluye una mezquita de piedra arenisca roja orientada hacia la Meca.",
        architecture: "Destaca por su cúpula de mármol de 73 metros y simetría perfecta.",
        rules: {
          timings: "Amanecer a atardecer (Cerrado los viernes)",
          dressCode: "Ropa modesta. Cubrecalzados obligatorios.",
          prohibitedItems: "Sin equipaje grande, comida, trípodes ni drones.",
          bestTime: "6:00 AM durante el amanecer."
        }
      }
    },

    audioGuide: {
      narrator: "Dr. Vikramaditya Sharma (Archaeological Historian)",
      duration: "18 mins",
      languageAvailable: ["English", "Hindi", "French", "Spanish"],
      tracks: [
        { time: "00:00", title: "Introduction & Royal Entrance (Darwaza-i Rauza)", script: "Welcome to the Taj Mahal. Standing at the Royal Gate, observe how the Arabic inscriptions of Quranic verses expand in size as they go higher, creating an optical illusion of equal size." },
        { time: "03:45", title: "The Charbagh Gardens & Water Channels", script: "The gardens are split into four quadrants representing the four rivers of Paradise mentioned in ancient texts: water, milk, wine, and honey." },
        { time: "08:12", title: "Pietra Dura Inlay & Marble Carvings", script: "Look closely at the marble walls. The floral patterns use 'Pietra Dura' inlay work featuring semi-precious stones like lapis lazuli, onyx, and jade." },
        { time: "13:30", title: "The Inner Sanctum & Royal Cenotaphs", script: "Inside the central chamber rest the mock cenotaphs of Mumtaz Mahal and Shah Jahan. The actual graves lie in the lower crypt directly below." }
      ]
    },

    vrHotspots: [
      { id: 1, title: "Royal Gateway (Darwaza-i Rauza)", x: 20, y: 45, desc: "30-meter high red sandstone gateway inlaid with white marble calligraphic verses." },
      { id: 2, title: "Lotus Central Pool", x: 50, y: 70, desc: "The iconic spot for capturing the flawless upside-down mirror reflection of the marble dome." },
      { id: 3, title: "Marble Mausoleum Dome", x: 50, y: 25, desc: "73-meter high onion dome carved from Makrana marble with brass lotus finial." },
      { id: 4, title: "Mughal Red Mosque", x: 80, y: 40, desc: "Active mosque built with red sandstone and white marble dome facing West towards Mecca." }
    ],

    guides: [
      {
        id: "g1",
        name: "Rajeshwar Pratap Singh",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
        experience: "14 Years",
        languages: ["English", "Hindi", "French"],
        badge: "Govt. Licensed ASI Master Guide",
        licenseNo: "ASI-AGR-8842",
        rating: 4.9,
        reviewsCount: 420,
        pricePerHour: 800,
        phone: "+91 98765 43210",
        whatsapp: "919876543210",
        bio: "Specialist in Mughal architecture history, pietra dura art techniques, and photography spot guidance."
      },
      {
        id: "g2",
        name: "Priya Sharma",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
        experience: "9 Years",
        languages: ["English", "Hindi", "Spanish"],
        badge: "Ministry of Tourism Certified",
        licenseNo: "MOT-IND-1904",
        rating: 4.8,
        reviewsCount: 290,
        pricePerHour: 750,
        phone: "+91 98123 45678",
        whatsapp: "919812345678",
        bio: "Focused on immersive storytelling, family-friendly tours, and historical royal anecdotes."
      }
    ],

    hotels: [
      {
        id: "h1",
        name: "The Oberoi Amarvilas Agra",
        rating: 4.9,
        pricePerNight: 28500,
        distance: "600m from Taj Mahal",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400",
        amenities: ["Unobstructed Taj View", "Luxury Spa", "Pool", "Free WiFi", "Fine Dining"],
        coords: { lat: 27.1695, lng: 78.0475 },
        address: "Taj East Gate Road, Agra"
      },
      {
        id: "h2",
        name: "Taj Hotel & Convention Centre",
        rating: 4.7,
        pricePerNight: 8500,
        distance: "1.2 km from Taj Mahal",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=400",
        amenities: ["Rooftop Infinity Pool", "Fitness Center", "Buffet Breakfast", "Airport Shuttle"],
        coords: { lat: 27.1610, lng: 78.0510 },
        address: "Fatehabad Road, Tajganj, Agra"
      },
      {
        id: "h3",
        name: "Coral Tree Heritage Homestay",
        rating: 4.8,
        pricePerNight: 3200,
        distance: "800m from Taj Mahal",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=400",
        amenities: ["Garden Terrace", "Organic Home Food", "Free High-Speed WiFi"],
        coords: { lat: 27.1680, lng: 78.0490 },
        address: "Vip Chowk, Taj East Gate, Agra"
      }
    ],

    pricing: {
      indianAdult: 50,
      foreignAdult: 1100,
      saarcAdult: 540,
      mainMausoleumAddon: 200,
      fastTrackFee: 150,
      batteryCarFee: 30,
      audioGuideFee: 100,
      gstPercent: 18
    },

    emergencyContacts: {
      touristPolice: "+91 562 242 1204 / 112",
      nearestHospital: "SN Medical College & Hospital (+91 562 226 0400)",
      ambulance: "108",
      fireStation: "101",
      womenHelpline: "1090",
      monumentSecurity: "ASI Taj Security Desk (+91 562 223 0006)"
    },

    transportFares: {
      uber: { app: "Uber", mini: 140, sedan: 210, auto: 90, duration: "12 mins" },
      ola: { app: "Ola", mini: 135, prime: 205, auto: 85, duration: "14 mins" },
      rapido: { app: "Rapido", bike: 45, auto: 80, duration: "10 mins" },
      nearestTransit: "Agra Cantt Railway Station (6 km) | Electric Bus Stop: Taj East Gate (300m)"
    },

    digitalArchive: {
      books: [
        { title: "The Taj Mahal: Architecture & Symbolism", author: "Dr. Ebba Koch", year: "2006", pages: 288, cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300", excerpt: "Detailed study of Shahjahani architectural proportion manuals and marble stone sources." },
        { title: "Mughal Court & Royal Chronicles (Badshahnama)", author: "Abdul Hamid Lahori", year: "1654 (Archival)", pages: 520, cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300", excerpt: "The original court record documenting daily progress of Agra monument construction." }
      ],
      historicalSlider: {
        oldImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800",
        oldYear: "1865 (Samuel Bourne Lithograph)",
        newImage: "/images/taj_mahal_hero_1786605833719.jpg",
        newYear: "2026 (Present Day Digital HD)"
      }
    },

    itinerary: [
      { time: "06:00 AM - 07:30 AM", title: "Sunrise Gate Entry & Lotus Reflection Photography", details: "Enter through East Gate at sunrise to avoid long lines and see the glowing pinkish marble reflection." },
      { time: "07:30 AM - 09:00 AM", title: "Audio Guided Main Mausoleum & Crypt Walkthrough", timeSpent: "90 mins", details: "Explore Pietra dura floral carvings and pay respects at royal cenotaph chamber." },
      { time: "09:00 AM - 10:30 AM", title: "Red Sandstone Mosque & Jawab Architectural Study", details: "Photograph symmetrical twin buildings flanking the main dome." },
      { time: "11:00 AM - 12:30 PM", title: "Local Bedmi Puri Breakfast & Handicraft Pietra Dura Workshop", details: "Visit nearby craft shops showing live marble inlay techniques passed through 10 generations." }
    ]
  },

  {
    id: "kashi-vishwanath",
    name: "Kashi Vishwanath Temple & Dashashwamedh Ghat",
    hindiName: "श्री काशी विश्वनाथ मंदिर एवं दशाश्वमेध घाट",
    location: "Varanasi, Uttar Pradesh",
    state: "Uttar Pradesh",
    category: "Spiritual",
    subCategory: "Ancient Jyotirlinga & Ganga Ghats",
    isUnesco: false,
    rating: 4.9,
    reviewsCount: 189400,
    totalVisitors: "12M / year",
    heroImage: "/images/kashi_vishwanath_1786606168307.jpg",
    tagline: "The Sacred Eternal City of Lord Shiva & Divine Ganga Aarti",
    coords: { lat: 25.3109, lng: 83.0107 },
    qrCodeUrl: "https://digitaltouristguider.com/spot/kashi-vishwanath",
    languages: ["en", "hi", "fr", "es"],

    multilingual: {
      en: {
        title: "Kashi Vishwanath Temple",
        tagline: "One of the Twelve Sacred Jyotirlingas of Lord Shiva",
        overview: "Located on the western bank of the holy River Ganges in Varanasi, Kashi Vishwanath is one of the most revered Hindu temples dedicated to Lord Shiva (Vishveshwara or Ruler of the Universe). The newly constructed Kashi Vishwanath Corridor links the temple directly to the sacred Ganga Ghats.",
        history: "Mentions of Kashi date back over 3,000 years in the Skanda Purana. The current temple structure was rebuilt in 1780 AD by Queen Ahilyabai Holkar of Indore after historical destructions. In 1835, Maharaja Ranjit Singh of Punjab donated 1,000 kg of pure gold to crown the temple spires.",
        spiritual: "It is believed that a single dip in the holy River Ganges followed by darshan at the Jyotirlinga grants 'Moksha' (liberation from the cycle of rebirth). Millions gather daily for the auspicious Mangala Aarti, Bhog Aarti, and Saptarishi Aarti.",
        architecture: "Features gold-plated spires (Shikhara), a dome of solid gold, intricate stone carvings, and the spacious newly inaugurated Vishwanath Corridor connecting the Sanctum Sanctorum to Lalita Ghat.",
        rules: {
          timings: "03:00 AM to 11:00 PM Daily (Mangala Aarti 03:00 AM - 04:00 AM)",
          dressCode: "Traditional Indian attire required for Sparsh Darshan (Dhoti/Kurta for men, Saree/Salwar for women).",
          prohibitedItems: "Mobile phones, cameras, leather belts, shoes, metal objects are strictly prohibited inside the main temple. Locker facilities are available at Corridor gates.",
          bestTime: "Early morning 04:00 AM Darshan or Evening 06:30 PM for Dashashwamedh Ganga Aarti."
        }
      },
      hi: {
        title: "श्री काशी विश्वनाथ मंदिर",
        tagline: "भगवान शिव के 12 ज्योतिर्लिंगों में से एक प्रमुख पावन धाम",
        overview: "पवित्र गंगा नदी के तट पर स्थित काशी विश्वनाथ मंदिर दुनिया के सबसे प्राचीन और जीवंत आध्यात्मिक केंद्रों में से एक है।",
        history: "वर्तमान मंदिर का निर्माण 1780 में इंदौर की महारानी अहिल्याबाई होल्कर द्वारा कराया गया था। 1835 में महाराजा रणजीत सिंह ने मंदिर के शिखरों को 1000 किग्रा शुद्ध सोने से मढ़वाया था।",
        spiritual: "मान्यता है कि काशी में देह त्यागने और बाबा विश्वनाथ के दर्शन से मोक्ष की प्राप्ति होती है।",
        architecture: "स्वर्ण मढ़ित शिखर, विशाल कॉरिडोर और गंगा घाटों से सीधी कनेक्टिविटी इसकी भव्यता बढ़ाती है।",
        rules: {
          timings: "प्रातः 03:00 बजे से रात्रि 11:00 बजे तक",
          dressCode: "स्पर्श दर्शन हेतु पारम्परिक भारतीय परिधान (धोती-कुर्ता / साड़ी) अनिवार्य।",
          prohibitedItems: "मोबाइल, कैमरा, चमड़े की वस्तुएँ मंदिर परिसर में वर्जित हैं। लॉकर सुविधा उपलब्ध है।",
          bestTime: "प्रातः 4:00 बजे या शाम 6:30 बजे भव्य गंगा आरती"
        }
      },
      fr: {
        title: "Temple Kashi Vishwanath",
        tagline: "L'un des douze Jyotirlingas sacrés du Seigneur Shiva",
        overview: "Situé sur les berges du Gange à Varanasi, ce temple est l'un des plus importants sanctuaires hindous.",
        history: "Reconstruit en 1780 par la reine Ahilyabai Holkar et recouvert d'or par le Maharaja Ranjit Singh en 1835.",
        spiritual: "On croit qu'une baignade dans le Gange et la prière ici procurent la libération spirituelle (Moksha).",
        architecture: "Flèches recouvertes d'or et nouveau corridor reliant le temple aux ghats sacrés.",
        rules: {
          timings: "03:00 à 23:00 quotidiennement",
          dressCode: "Vêtements traditionnels exigés pour le Sparsh Darshan.",
          prohibitedItems: "Téléphones et appareils photo strictement interdits à l'intérieur.",
          bestTime: "Au petit matin à 04h00 ou en soirée pour la Ganga Aarti."
        }
      },
      es: {
        title: "Templo Kashi Vishwanath",
        tagline: "Uno de los doce Jyotirlingas sagrados del Señor Shiva",
        overview: "Ubicado en las orillas del sagrado río Gánges en Varanasi.",
        history: "Reconstruido en 1780 por la reina Ahilyabai Holkar y coronado con oro en 1835.",
        spiritual: "El baño sagrado en el Gánges y el darshan otorgan el Moksha espiritual.",
        architecture: "Agujas chapadas en oro y un nuevo corredor que conecta con los Ghats.",
        rules: {
          timings: "03:00 AM a 11:00 PM",
          dressCode: "Atire tradicional indio obligatorio.",
          prohibitedItems: "Móviles y cámaras no permitidos adentro.",
          bestTime: "Amanecer 04:00 AM o atardecer 06:30 PM para Ganga Aarti."
        }
      }
    },

    audioGuide: {
      narrator: "Pandit Shivnath Shastri (Varanasi Scholar)",
      duration: "16 mins",
      languageAvailable: ["English", "Hindi"],
      tracks: [
        { time: "00:00", title: "Significance of Kashi & Lord Shiva's Trishul Legend", script: "Kashi is said to rest on the tip of Lord Shiva's trident, immune to cosmic destruction." },
        { time: "04:10", title: "Golden Shikhara & Maharaja Ranjit Singh Donation", script: "Observe the glowing gold towers above the inner sanctum, crafted with 1 ton of pure gold leaf." },
        { time: "09:15", title: "The Kashi Vishwanath Corridor Expansion", script: "Walk through the 5-lakh sq. ft. corridor linking Ganga Lalita Ghat to the ancient temple." },
        { time: "12:50", title: "Dashashwamedh Ghat Evening Ganga Aarti", script: "As evening falls, brass lamps illuminated by priests create a mesmerising spectacle of light and chanting." }
      ]
    },

    vrHotspots: [
      { id: 1, title: "Golden Temple Spire (Shikhara)", x: 45, y: 20, desc: "1,000 kg gold-plated spire housing the sacred Jyotirlinga sanctum." },
      { id: 2, title: "Corridor Gateway & Lalita Ghat", x: 75, y: 65, desc: "Direct marble walkway connecting temple to river Ganges boat jetty." },
      { id: 3, title: "Dashashwamedh Aarti Stage", x: 25, y: 75, desc: "The grand riverfront platform for evening multi-tiered brass lamp ritual." },
      { id: 4, title: "Nandi Bull Statue", x: 50, y: 55, desc: "Monolithic stone Nandi facing the sanctum sanctorum in eternal prayer." }
    ],

    guides: [
      {
        id: "gk1",
        name: "Acharya Somnath Pandey",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
        experience: "18 Years",
        languages: ["English", "Hindi", "Sanskrit"],
        badge: "Varanasi Vedic Heritage Guide",
        licenseNo: "UPT-VNS-5521",
        rating: 4.9,
        reviewsCount: 610,
        pricePerHour: 700,
        phone: "+91 94152 11223",
        whatsapp: "919415211223",
        bio: "Vedic historian specializing in temple rituals, ghat boat tours, and spiritual philosophy."
      }
    ],

    hotels: [
      {
        id: "hk1",
        name: "BrijRama Palace Varanasi - Heritage Hotel on Ghats",
        rating: 4.9,
        pricePerNight: 24000,
        distance: "300m from Dashashwamedh Ghat",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400",
        amenities: ["Private Boat Arrival", "Ganga River View", "Live Classical Music", "Vegetarian Dining"],
        coords: { lat: 25.3050, lng: 83.0120 },
        address: "Darbhanga Ghat, Dashashwamedh, Varanasi"
      },
      {
        id: "hk2",
        name: "Taj Nadesar Palace Varanasi",
        rating: 4.8,
        pricePerNight: 31000,
        distance: "4.5 km from Temple",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=400",
        amenities: ["Horse Carriage Ride", "Royal Gardens", "Jiva Spa"],
        coords: { lat: 25.3350, lng: 82.9850 },
        address: "Nadesar Palace Grounds, Varanasi"
      }
    ],

    pricing: {
      indianAdult: 0,
      foreignAdult: 0,
      sugamDarshanTicket: 300,
      mangalaAartiTicket: 500,
      fastTrackFee: 150,
      batteryCarFee: 20,
      audioGuideFee: 100,
      gstPercent: 18
    },

    emergencyContacts: {
      touristPolice: "+91 542 250 8250 / 112",
      nearestHospital: "BHU Sir Sunderlal Hospital (+91 542 236 9242)",
      ambulance: "108",
      fireStation: "101",
      womenHelpline: "1090",
      monumentSecurity: "Kashi Temple Security HQ (+91 542 240 1324)"
    },

    transportFares: {
      uber: { app: "Uber", mini: 160, sedan: 240, auto: 95, duration: "18 mins" },
      ola: { app: "Ola", mini: 150, prime: 230, auto: 90, duration: "20 mins" },
      rapido: { app: "Rapido", bike: 50, auto: 85, duration: "12 mins" },
      nearestTransit: "Varanasi Junction Railway Station (4.2 km) | Maidagin E-Bus Terminal (800m)"
    },

    digitalArchive: {
      books: [
        { title: "Kashi Khanda (Skanda Purana English Translation)", author: "Ancient Manuscripts", year: "8th Century AD", pages: 412, cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300", excerpt: "Sacred verses describing the 84 ghats of Varanasi and liberation at Manikarnika." }
      ],
      historicalSlider: {
        oldImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800",
        oldYear: "1910 Vintage Ghat Photography",
        newImage: "/images/kashi_vishwanath_1786606168307.jpg",
        newYear: "2026 Modern Corridor & Ganga Aarti"
      }
    },

    itinerary: [
      { time: "05:00 AM - 06:30 AM", title: "Morning Ganga Boat Ride from Assi Ghat to Manikarnika Ghat", details: "Experience the sunrise over river Ganga and morning chanting along 84 ghats." },
      { time: "07:00 AM - 09:30 AM", title: "Kashi Vishwanath Sugam Darshan & Annapurna Temple", details: "Offer prayers at the Jyotirlinga and explore the newly built temple corridor." },
      { time: "01:00 PM - 03:00 PM", title: "Varanasi Malaiyo & Banarasi Saree Trail", details: "Taste famous local street foods and visit weaver colonies in Madanpura." },
      { time: "06:00 PM - 07:30 PM", title: "Grand Evening Ganga Aarti at Dashashwamedh Ghat", details: "Reserved front-row boat seating for the divine multi-tiered lamp ceremony." }
    ]
  },

  {
    id: "golden-temple",
    name: "Golden Temple (Sri Harmandir Sahib)",
    hindiName: "श्री हरिमंदिर साहिब (गोल्डन टेंपल)",
    location: "Amritsar, Punjab",
    state: "Punjab",
    category: "Spiritual",
    subCategory: "Sikh Shrine & Sacred Amrit Sarovar",
    isUnesco: false,
    rating: 5.0,
    reviewsCount: 210000,
    totalVisitors: "35M / year",
    heroImage: "/images/golden_temple_1786606439078.jpg",
    tagline: "The Holiest Shrine of Sikhism, Open to All Humanity",
    coords: { lat: 31.6200, lng: 74.8765 },
    qrCodeUrl: "https://digitaltouristguider.com/spot/golden-temple",
    languages: ["en", "hi", "pa", "fr"],

    multilingual: {
      en: {
        title: "Sri Harmandir Sahib (Golden Temple)",
        tagline: "Abode of God & World's Largest Free Kitchen (Guru Ka Langar)",
        overview: "Designed by Guru Arjan Dev Ji, the fifth Sikh Guru, and completed in 1604. Built in the center of a sacred water tank (Amrit Sarovar), the temple welcomes people of all religions, caste, and backgrounds with four entrance doors facing all cardinal directions.",
        history: "In 1604, Guru Arjan Dev installed the holy scripture Adi Granth inside Harmandir Sahib. In 1830, Maharaja Ranjit Singh overlaid the upper floors with 750 kg of pure gold foil, earning it the global title 'Golden Temple'.",
        spiritual: "The shrine operates 'Guru Ka Langar', serving free nutritious meals to over 100,000 pilgrims every single day without distinction. The continuous Gurbani Kirtan reverberates 24/7.",
        architecture: "Blend of Hindu and Mughal architecture featuring a double-storeyed gold structure, marble causeway (Bridge of the Gurus), and inlay work of precious stones.",
        rules: {
          timings: "Open 24 hours / 365 days",
          dressCode: "Head covering mandatory for all visitors (scarves provided free at entry). Shoes must be deposited at Jora Ghar.",
          prohibitedItems: "Tobacco, alcohol, leather items, shoes, photography inside the sanctum prohibited.",
          bestTime: "Night time 10:00 PM for Palki Sahib Ceremony or sunrise 04:00 AM."
        }
      },
      hi: {
        title: "श्री हरिमंदिर साहिब (गोल्डन टेंपल)",
        tagline: "सिख धर्म का सबसे पवित्र स्थल एवं विश्व का सबसे बड़ा लंगर",
        overview: "पवित्र अमृत सरोवर के मध्य स्थित यह पावन स्थल समानता और सेवा का वैश्विक प्रतीक है। यहाँ चारों दिशाओं में चार द्वार हैं जो हर धर्म के व्यक्ति का स्वागत करते हैं।",
        history: "1604 में गुरु अर्जुन देव जी ने यहाँ श्री आदि ग्रंथ साहिब का प्रकाश किया। 1830 में महाराजा रणजीत सिंह जी ने सोने का पत्तर लगवाया।",
        spiritual: "गुरु का लंगर प्रतिदिन 1,00,000 से अधिक श्रद्धालुओं को नि:शुल्क भोजन करवाता है।",
        architecture: "संगमरमर और शुद्ध सोने की पत्तरों से सुसज्जित वास्तुकला।",
        rules: {
          timings: "24 घंटे खुला",
          dressCode: "सिर ढकना अनिवार्य। जूते जमा केंद्र में जमा करें।",
          prohibitedItems: "तंबाकू, शराब, जूते वर्जित।",
          bestTime: "रात 10 बजे पालकी साहिब सेवा या प्रातः 4 बजे"
        }
      },
      fr: {
        title: "Temple d'Or (Sri Harmandir Sahib)",
        tagline: "Le sanctuaire le plus sacré du sikhisme",
        overview: "Situé au centre d'un bassin d'eau sacrée, ouvert à tous les êtres humains.",
        history: "Fondé en 1604 par Guru Arjan Dev et recouvert de feuille d'or en 1830.",
        spiritual: "Abrite le plus grand restaurant gratuit au monde (Guru Ka Langar).",
        architecture: "Harmonie d'architecture indo-islamique et sikhe en marbre et or.",
        rules: {
          timings: "Ouvert 24h/24",
          dressCode: "Couvre-chef obligatoire (fourni gratuitement).",
          prohibitedItems: "Pas de chaussures ni d'alcool.",
          bestTime: "En soirée à 22h00."
        }
      },
      es: {
        title: "Templo Dorado (Sri Harmandir Sahib)",
        tagline: "El santuario más sagrado del sijismo",
        overview: "Rodeado por el tanque sagrado Amrit Sarovar.",
        history: "Inaugurado en 1604 por el quinto Guru Sikh Arjan Dev.",
        spiritual: "Sirve más de 100.000 comidas gratuitas al día en el Langar.",
        architecture: "Estructura bañada en láminas de oro puro.",
        rules: {
          timings: "Abierto 24 horas",
          dressCode: "Cabeza cubierta obligatoria.",
          prohibitedItems: "Sin calzado ni tabaco.",
          bestTime: "4:00 AM amanecer."
        }
      }
    },

    audioGuide: {
      narrator: "Gurinder Singh (Heritage Researcher)",
      duration: "15 mins",
      languageAvailable: ["English", "Hindi", "Punjabi"],
      tracks: [
        { time: "00:00", title: "Entrance Clock Tower & Amrit Sarovar", script: "As you step down into the complex, notice how the temple requires walking downward, symbolizing humility." },
        { time: "04:30", title: "The Causeway & Sanctum Sanctorum", script: "Walk across the marble bridge where continuous Gurbani hymns resonate with Indian classical ragas." },
        { time: "08:45", title: "Guru Ka Langar Kitchen Demonstration", script: "Explore the volunteer-run community kitchen preparing 100,000 meals daily with automatic roti machines." },
        { time: "12:15", title: "Akal Takht - The Throne of the Timeless", script: "Facing the Harmandir Sahib stands Akal Takht, the highest temporal seat of Sikh authority." }
      ]
    },

    vrHotspots: [
      { id: 1, title: "Central Golden Sanctum", x: 50, y: 35, desc: "Golden shrine surrounded by holy water reflecting shimmering night lights." },
      { id: 2, title: "Bridge of the Gurus (Causeway)", x: 35, y: 60, desc: "Marble bridge where pilgrims queue for inner sanctum darshan." },
      { id: 3, title: "Guru Ka Langar Hall", x: 80, y: 50, desc: "World's largest free dining hall serving hot meals 24/7." },
      { id: 4, title: "Dukh Bhanjani Beri Tree", x: 20, y: 50, desc: "400-year-old sacred jujube tree with miraculous healing legends." }
    ],

    guides: [
      {
        id: "gg1",
        name: "Harpreet Singh Ahluwalia",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
        experience: "12 Years",
        languages: ["English", "Hindi", "Punjabi"],
        badge: "Amritsar Heritage Foundation Guide",
        licenseNo: "PB-ASR-3310",
        rating: 5.0,
        reviewsCount: 540,
        pricePerHour: 600,
        phone: "+91 98141 99887",
        whatsapp: "919814199887",
        bio: "Specialist in Sikh martial history, Langar volunteering tours, and Partition Museum stories."
      }
    ],

    hotels: [
      {
        id: "hg1",
        name: "Hyatt Regency Amritsar",
        rating: 4.8,
        pricePerNight: 6800,
        distance: "3.5 km from Golden Temple",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400",
        amenities: ["Free Temple Shuttle", "Pool", "Spa", "Vitality Dining"],
        coords: { lat: 31.6350, lng: 74.8900 },
        address: "MBM Farms, GT Road, Amritsar"
      }
    ],

    pricing: {
      indianAdult: 0,
      foreignAdult: 0,
      fastTrackFee: 0,
      batteryCarFee: 0,
      audioGuideFee: 0,
      gstPercent: 0
    },

    emergencyContacts: {
      touristPolice: "+91 183 222 5555 / 112",
      nearestHospital: "Guru Nanak Dev Hospital (+91 183 225 8507)",
      ambulance: "108",
      fireStation: "101",
      womenHelpline: "1090",
      monumentSecurity: "SGPC Control Room (+91 183 255 3957)"
    },

    transportFares: {
      uber: { app: "Uber", mini: 120, sedan: 180, auto: 70, duration: "10 mins" },
      ola: { app: "Ola", mini: 115, prime: 175, auto: 65, duration: "12 mins" },
      rapido: { app: "Rapido", bike: 35, auto: 60, duration: "8 mins" },
      nearestTransit: "Amritsar Junction Railway Station (2.1 km) | Free SGPC Bus from Railway Station"
    },

    digitalArchive: {
      books: [
        { title: "The Golden Temple: History, Art & Architecture", author: "Dr. Madanjit Kaur", year: "1983", pages: 310, cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300", excerpt: "An authoritative study on the frescoes, gold repoussé work, and spiritual architecture of Harmandir Sahib." }
      ],
      historicalSlider: {
        oldImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800",
        oldYear: "1880 Historic Archival Photograph",
        newImage: "/images/golden_temple_1786606439078.jpg",
        newYear: "2026 Night Reflection HD"
      }
    },

    itinerary: [
      { time: "04:00 AM - 06:00 AM", title: "Prakash Ceremony & Amrit Sarovar Holy Parikrama", details: "Witness the holy scripture carried from Akal Takht to Harmandir Sahib amidst trumpet music." },
      { time: "08:00 AM - 09:30 AM", title: "Langar Volunteering (Seva) & Cooking Experience", details: "Help roll chapattis or serve hot tea in the world's largest community kitchen." },
      { time: "11:00 AM - 01:00 PM", title: "Jallianwala Bagh Memorial & Partition Museum Walk", details: "Pay homage to martyrs 200 meters away at the historic memorial park." },
      { time: "03:30 PM - 06:30 PM", title: "Attari-Wagah Border Beating Retreat Ceremony", details: "Watch the electrifying military parade at the India-Pakistan border (28 km)." }
    ]
  }
];

export const SPOT_CATEGORIES = [
  "All Spots",
  "Monuments",
  "Spiritual",
  "Temples",
  "Forts & Palaces",
  "UNESCO Heritage"
];
