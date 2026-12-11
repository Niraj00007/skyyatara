export interface MonumentDetail {
  id: string;
  cityId: string;
  name: string;
  subtitle: string;
  shortDesc: string;
  location: string;
  description: string;
  builtIn: string;
  architecturalStyle: string;
  unescoStatus: string;
  heroImage: string;
  gallery: {
    url: string;
    caption: string;
  }[];
  history: string;
  architecture: string;
  visitorInfo: {
    timings: string;
    entryFee: string;
    bestTime: string;
    dressCode: string;
  };
  coordinates: { x: number; y: number };
}

export interface ExperienceItem {
  id: string;
  cityId: string;
  cityName: string;
  title: string;
  subtitle: string;
  bookingSubtitle: string;
  duration: string;
  price: number;
  formattedPrice: string;
  rating: string;
  reviews: string;
  category: "Heritage" | "Culture" | "Food" | "Adventure" | "Photography";
  image: string;
  inclusions: string[];
  featuredOnAll?: boolean;
}

export interface CityData {
  id: string;
  name: string;
  tagline: string;
  state: string;
  region: "Rajasthan" | "North India" | "Himalayas" | "South India" | "Spiritual" | "West India";
  description: string;
  aboutText: string;
  videoDuration: string;
  heroImage: string;
  overviewImage: string;
  avatarImage: string;
  stats: {
    founded: string;
    knownFor: string;
    language: string;
    idealDuration: string;
  };
  sidebarDetails: {
    localCulture: {
      title: string;
      text: string;
      highlights: string[];
    };
    foodCuisine: {
      title: string;
      text: string;
      dishes: { name: string; desc: string }[];
    };
    howToReach: {
      byAir: string;
      byTrain: string;
      byRoad: string;
    };
    bestTimeToVisit: {
      peakSeason: string;
      weather: string;
      festivals: string;
    };
  };
  introThumbnails: {
    id: string;
    title: string;
    image: string;
  }[];
  attractions: MonumentDetail[];
  experiences: ExperienceItem[];
}

export const HERO_CATEGORIES = [
  { id: "monuments", label: "Monuments", filterTag: "Heritage" },
  { id: "culture", label: "Culture", filterTag: "Culture" },
  { id: "nature", label: "Nature", filterTag: "Photography" },
  { id: "adventure", label: "Adventure", filterTag: "Adventure" },
  { id: "food", label: "Food", filterTag: "Food" },
  { id: "spirituality", label: "Spirituality", filterTag: "Culture" },
] as const;

export const HERO_STATS = [
  { value: "100+", label: "Destinations" },
  { value: "500+", label: "Curated Experiences" },
  { value: "4.9", isStar: true, label: "Traveler Rating" },
  { value: "24/7", label: "Travel Support" },
];

export const CITIES_DATA: Record<string, CityData> = {
  goa: {
    id: "goa",
    name: "Goa",
    tagline: "Sun, Sand & Coastal Serenity",
    state: "Goa",
    region: "West India",
    description:
      "Golden sun-kissed coastlines, 16th-century Portuguese architecture, vibrant seaside shacks, and romantic river dinner cruises.",
    aboutText:
      "Goa effortlessly weaves tropical relaxation with historic colonial grandeur. From the lively beach cafes and historic forts of North Goa to the quiet temples and sacred basilicas of South Goa, SkyYatraa curates the quintessential beach holiday.",
    videoDuration: "2:10",
    heroImage:
      "/travel/goa.jpg",
    overviewImage:
      "/travel/goa-beach.jpg",
    avatarImage:
      "/travel/goa.jpg",
    stats: {
      founded: "1510",
      knownFor: "Beaches & Heritage",
      language: "Konkani, English, Hindi",
      idealDuration: "3–4 Days",
    },
    sidebarDetails: {
      localCulture: {
        title: "Goan-Portuguese Fusion & Vibrant Coastal Traditions",
        text: "A unique blend of vibrant Konkani warmth and Latin Portuguese architecture, visible in the tile-roofed villas of Fontainhas, sunset river music cruises, and beachside festivals.",
        highlights: [
          "Mandovi River romantic sunset dinner cruises with folk dance",
          "Heritage Latin Quarter (Fontainhas) architectural walks",
          "Coastal flea markets & seaside artisan workshops",
        ],
      },
      foodCuisine: {
        title: "Coastal Goan Delicacies & Beach Shack Flavors",
        text: "Fresh seafood seasoned with kokum, coconut milk, and fiery peri-peri spices alongside delicate Bebinca layered cakes.",
        dishes: [
          {
            name: "Goan Fish Curry & Rice",
            desc: "Fresh catch simmered in rich coconut-tamarind gravy.",
          },
          {
            name: "Prawn Balchão & Poi Bread",
            desc: "Tangy pickled prawn delicacy served with traditional crusty Goan bread.",
          },
          {
            name: "Bebinca & Feni Cocktails",
            desc: "Traditional multi-layered Goan coconut milk pudding.",
          },
        ],
      },
      howToReach: {
        byAir: "Direct flights to Dabolim International Airport (GOI) or Manohar International Airport (MOPA) from all major Indian metros.",
        byTrain: "Madgaon Junction (MAO) and Thivim (THVM) connected by daily Rajdhani, Tejas, and Express trains.",
        byRoad: "NH 66 connecting Mumbai (580 km), Pune (450 km), and Bengaluru (560 km).",
      },
      bestTimeToVisit: {
        peakSeason: "October to April",
        weather: "Pleasant sunny beach days (22°C to 30°C) with balmy sea breezes.",
        festivals: "Goa Carnival (Feb), Christmas & New Year Festivities (Dec), Sunburn.",
      },
    },
    introThumbnails: [
      {
        id: "baga-beach",
        title: "Baga Beach",
        image:
          "/travel/baga-beach.jpg",
      },
      {
        id: "fort-aguada",
        title: "Fort Aguada",
        image:
          "/travel/fort-aguada.jpg",
      },
      {
        id: "basilica-bom-jesus",
        title: "Basilica of Bom Jesus",
        image:
          "/travel/basilica-bom-jesus.jpg",
      },
      {
        id: "dinner-cruise",
        title: "Mandovi Dinner Cruise",
        image:
          "/travel/goa.jpg",
      },
    ],
    attractions: [
      {
        id: "baga-beach",
        cityId: "goa",
        name: "Baga Beach",
        subtitle: "Lively Beach Front & Water Sports Hub",
        shortDesc: "Walk the busy shoreline near Baga Creek for beach shacks and water sports. Pair it with neighbouring Calangute for a North Goa beach day.",
        location: "Baga Creek, North Goa",
        description:
          "One of North Goa's most celebrated beaches, Baga is famous for energetic seaside shacks, parasailing, jet-ski thrills, and romantic beach walks under swaying palm trees.",
        builtIn: "Natural",
        architecturalStyle: "Coastal Beach",
        unescoStatus: "Iconic Beach",
        heroImage:
          "/travel/baga-beach.jpg",
        gallery: [
          {
            url: "/travel/baga-beach.jpg",
            caption: "Baga Beach, Goa",
          },
        ],
        history:
          "Named after the Baga creek which empties into the Arabian Sea, Baga evolved from a tranquil fishing hamlet into North Goa's premier coastal hotspot.",
        architecture:
          "Stretches alongside Calangute, dotted with colorful thatch-and-bamboo shacks and seaside candlelit dining tables.",
        visitorInfo: {
          timings: "Open 24 hours (Water sports 9:00 AM – 5:30 PM)",
          entryFee: "Free Entry",
          bestTime: "Late afternoon for sunsets and lively evening music",
          dressCode: "Comfortable beachwear and sandals",
        },
        coordinates: { x: 30, y: 40 },
      },
      {
        id: "calangute-beach",
        cityId: "goa",
        name: "Calangute Beach",
        subtitle: "The Queen of Goa Beaches",
        shortDesc: "Follow the broad sandy shore past cafés and small markets. Stay into the evening for the sunset, or continue north towards Baga.",
        location: "Calangute, North Goa",
        description:
          "Known as the 'Queen of Beaches', Calangute is a vast sweeping shoreline buzzing with souvenir markets, beachfront cafes, and waterside dining.",
        builtIn: "Natural",
        architecturalStyle: "Coastal Beach",
        unescoStatus: "Famous Coastal Haven",
        heroImage:
          "/travel/calangute-beach.jpg",
        gallery: [
          {
            url: "/travel/calangute-beach.jpg",
            caption: "Calangute Beach, Goa",
          },
        ],
        history:
          "Calangute rose to international prominence in the 1960s when bohemian travelers discovered its pristine sands.",
        architecture: "Long sandy coastline with gentle slopes into the Arabian Sea.",
        visitorInfo: {
          timings: "Open 24 hours",
          entryFee: "Free Entry",
          bestTime: "Morning for calm strolls, evening for beach shopping",
          dressCode: "Casual beachwear",
        },
        coordinates: { x: 32, y: 42 },
      },
      {
        id: "fort-aguada",
        cityId: "goa",
        name: "Fort Aguada",
        subtitle: "17th Century Portuguese Sea Citadel",
        shortDesc: "Explore the laterite ramparts and old lighthouse above the Mandovi estuary. This coastal fort tells the story of Goa’s maritime defences.",
        location: "Sinquerim, North Goa",
        description:
          "A monumental Portuguese fortress and four-storey lighthouse constructed in 1612 to protect the waterways against Dutch invaders and provide fresh water to passing ships.",
        builtIn: "1612",
        architecturalStyle: "Portuguese Military Bastion",
        unescoStatus: "Protected National Monument",
        heroImage:
          "/travel/fort-aguada.jpg",
        gallery: [
          {
            url: "/travel/fort-aguada.jpg",
            caption: "Fort Aguada, Goa",
          },
        ],
        history:
          "Built on the headland guarding the mouth of Mandovi River, its freshwater spring ('Aguada' in Portuguese) replenished ocean fleets.",
        architecture:
          "Formidable laterite stone walls wrapping around the promontory with panoramic ocean vistas.",
        visitorInfo: {
          timings: "9:00 AM – 6:00 PM daily",
          entryFee: "₹50 (Indians) / ₹300 (Foreigners)",
          bestTime: "4:00 PM – 5:30 PM for sunset photography",
          dressCode: "Comfortable walking shoes & hat",
        },
        coordinates: { x: 28, y: 48 },
      },
      {
        id: "basilica-bom-jesus",
        cityId: "goa",
        name: "Basilica of Bom Jesus",
        subtitle: "UNESCO World Heritage Baroque Marvel",
        shortDesc: "Step inside the laterite basilica to see its gilded altar and the shrine of St Francis Xavier. Allow time to explore the surrounding Old Goa church precinct.",
        location: "Old Goa, near Panaji",
        description:
          "Completed in 1605, this historic Jesuit church is renowned worldwide for its unplastered red laterite facade, gilded altars, and the sacred silver casket of St. Francis Xavier.",
        builtIn: "1605",
        architecturalStyle: "Mannerist & Portuguese Baroque",
        unescoStatus: "UNESCO World Heritage Site",
        heroImage:
          "/travel/basilica-bom-jesus.jpg",
        gallery: [
          {
            url: "/travel/basilica-bom-jesus.jpg",
            caption: "Basilica of Bom Jesus, Goa",
          },
        ],
        history:
          "Consecrated in 1605, it represents the cradle of Christian heritage in Asia and receives pilgrims from across the globe.",
        architecture:
          "Three-tiered facade combining Ionic, Doric, and Corinthian columns with basalt embellishments.",
        visitorInfo: {
          timings: "9:00 AM – 6:30 PM (Sundays from 10:30 AM)",
          entryFee: "Free Entry",
          bestTime: "Morning hours for peaceful prayer and reflection",
          dressCode: "Modest attire covering shoulders and knees",
        },
        coordinates: { x: 45, y: 50 },
      },
    ],
    experiences: [
      {
        id: "goa-couple-package",
        cityId: "goa",
        cityName: "Goa",
        title: "Goa Couple Package",
        subtitle: "3 Nights / 4 Days Romantic Coastal Escape",
        bookingSubtitle: "Hotel • Transfers • Sightseeing • Dinner Cruise",
        duration: "3 Nights / 4 Days",
        price: 20000,
        formattedPrice: "₹20,000 / couple",
        rating: "4.9",
        reviews: "340+ couples",
        category: "Adventure",
        image:
          "/travel/goa.jpg",
        inclusions: [
          "Hotel accommodation (3 Nights)",
          "Dedicated AC transportation for all transfers & tours",
          "North Goa comprehensive sightseeing",
          "South Goa heritage & temple sightseeing",
          "Romantic Mandovi river dinner cruise with live entertainment",
          "Daily buffet breakfast at hotel",
        ],
        featuredOnAll: true,
      },
    ],
  },
  "char-dham": {
    id: "char-dham",
    name: "Char Dham",
    tagline: "Sacred Himalayan Pilgrimage Circuit",
    state: "Uttarakhand",
    region: "Himalayas",
    description:
      "A revered Himalayan pilgrimage sanctifying Yamunotri, Gangotri, Kedarnath, and Badrinath amidst towering snow-capped peaks.",
    aboutText:
      "Char Dham Yatra in the Garhwal Himalayas is one of the most spiritually profound journeys in India. SkyYatraa provides end-to-end coordinated group tours with verified mountain stays, sanitized vehicles, yatra registration, and vegetarian meals.",
    videoDuration: "2:45",
    heroImage:
      "/travel/kedarnath.jpg",
    overviewImage:
      "/travel/badrinath.jpg",
    avatarImage:
      "/travel/kedarnath.jpg",
    stats: {
      founded: "Vedic Era",
      knownFor: "Sacred Shrines",
      language: "Hindi, Garhwali, Sanskrit",
      idealDuration: "8–9 Days",
    },
    sidebarDetails: {
      localCulture: {
        title: "Spiritual Devotion & Mountain Sanctity",
        text: "The sacred shrines of Uttarakhand reverberate with ancient Vedic chants, evening river aartis along the Alaknanda and Mandakini, and deep mountain tranquility.",
        highlights: [
          "Evening Ganga & Shiva aarti at Kedarnath & Gangotri",
          "Holy dips in natural geothermal sulfur springs (Surya Kund & Tapt Kund)",
          "Visit to Mana, the legendary last Indian border village",
        ],
      },
      foodCuisine: {
        title: "Pure Vegetarian Sattvic Mountain Meals",
        text: "Wholesome, nourishing, freshly prepared vegetarian meals suited for high-altitude pilgrimage journeys.",
        dishes: [
          {
            name: "Pahari Kadi & Steamed Rice",
            desc: "Light yogurt-based stew spiced with mountain herbs.",
          },
          {
            name: "Gahat Dal & Jhangora Kheer",
            desc: "Nutritious mountain lentil soup and sweet barnyard millet pudding.",
          },
          {
            name: "Aloo ke Gutke",
            desc: "Spiced mountain potatoes cooked in mustard oil and jambu.",
          },
        ],
      },
      howToReach: {
        byAir: "Jolly Grant Airport, Dehradun (DED) is the primary gateway.",
        byTrain: "Haridwar Junction (HW) and Rishikesh (RKSH) railway stations.",
        byRoad: "All-weather Char Dham highway connecting Haridwar, Rishikesh, and mountain hubs.",
      },
      bestTimeToVisit: {
        peakSeason: "May to June & September to October",
        weather: "Pleasant days (10°C to 18°C), cold nights (2°C to 8°C).",
        festivals: "Temple Opening Portals (Kapat Opening in May), Diwali Kapat Closing.",
      },
    },
    introThumbnails: [
      {
        id: "kedarnath-shrine",
        title: "Kedarnath",
        image:
          "/travel/kedarnath.jpg",
      },
      {
        id: "badrinath-shrine",
        title: "Badrinath",
        image:
          "/travel/badrinath.jpg",
      },
      {
        id: "gangotri-shrine",
        title: "Gangotri",
        image:
          "/travel/gangotri.jpg",
      },
      {
        id: "yamunotri-shrine",
        title: "Yamunotri",
        image:
          "/travel/yamunotri.jpg",
      },
    ],
    attractions: [
      {
        id: "kedarnath-shrine",
        cityId: "char-dham",
        name: "Kedarnath Dham",
        subtitle: "Sacred Jyotirlinga of Lord Shiva",
        shortDesc: "Revered Himalayan shrine at 3,583 meters",
        location: "Rudraprayag, Uttarakhand",
        description:
          "One of the 12 sacred Jyotirlingas, Kedarnath stands against snow-capped peaks near the Chorabari glacier, radiating unmatched spiritual energy.",
        builtIn: "8th Century",
        architecturalStyle: "Katyuri Stone Architecture",
        unescoStatus: "Holiest Shiva Temple",
        heroImage:
          "/travel/kedarnath.jpg",
        gallery: [
          {
            url: "/travel/kedarnath.jpg",
            caption: "Kedarnath Peak and Temple Sanctuary",
          },
        ],
        history:
          "According to legend, the Pandavas built the temple seeking Lord Shiva's pardon, later revived by Adi Shankaracharya.",
        architecture:
          "Built from massive interlocking grey granite stone slabs capable of withstanding extreme blizzards.",
        visitorInfo: {
          timings: "4:00 AM – 9:00 PM (Temple closed 3:00 PM – 5:00 PM)",
          entryFee: "Free Darshan (Special pooja on token)",
          bestTime: "Early morning for Nirmalya Darshan",
          dressCode: "Heavy warm thermal clothing & trekking shoes",
        },
        coordinates: { x: 50, y: 25 },
      },
      {
        id: "badrinath-shrine",
        cityId: "char-dham",
        name: "Badrinath Dham",
        subtitle: "The Abode of Lord Badri Vishal",
        shortDesc: "Lord Vishnu's sanctuary on the Alaknanda banks",
        location: "Chamoli, Uttarakhand",
        description:
          "Nestled between the Nar and Narayana mountain ranges, Badrinath is famed for its vibrant arched facade, holy Tapt Kund sulfur springs, and deep spiritual solace.",
        builtIn: "9th Century",
        architecturalStyle: "Traditional Wooden & Stone Pagoda Style",
        unescoStatus: "Sacred Char Dham Shrine",
        heroImage:
          "/travel/badrinath.jpg",
        gallery: [
          {
            url: "/travel/badrinath.jpg",
            caption: "Badrinath Temple with Narayana Peak in Background",
          },
        ],
        history:
          "Established by Adi Shankaracharya who retrieved the Saligram idol of Lord Badrinarayan from the Alaknanda river.",
        architecture:
          "Features a 50-foot tall shrine with an arched colorful facade and gold-gilded roof.",
        visitorInfo: {
          timings: "4:30 AM – 9:00 PM (Closed 1:00 PM – 4:00 PM)",
          entryFee: "Free Entry",
          bestTime: "Morning after holy dip in Tapt Kund",
          dressCode: "Warm woolens & traditional clothing",
        },
        coordinates: { x: 55, y: 22 },
      },
      {
        id: "gangotri-shrine",
        cityId: "char-dham",
        name: "Gangotri Dham",
        subtitle: "Seat of Maa Ganga",
        shortDesc: "The origin shrine of the holy river Ganga",
        location: "Uttarkashi, Uttarakhand",
        description:
          "Surrounded by deodar and pine groves at 3,100 meters, Gangotri is where King Bhagirath's penance guided the holy Ganga from heaven to earth.",
        builtIn: "18th Century",
        architecturalStyle: "White Granite Himalayan Architecture",
        unescoStatus: "Sacred Origin Shrine",
        heroImage:
          "/travel/gangotri.jpg",
        gallery: [
          {
            url: "/travel/gangotri.jpg",
            caption: "Gangotri Valley and Bhagirathi River",
          },
        ],
        history:
          "Constructed by the Gurkha general Amar Singh Thapa in the 18th century, paying homage to Goddess Ganga.",
        architecture:
          "Graceful white granite temple standing beside the roaring Bhagirathi river.",
        visitorInfo: {
          timings: "6:15 AM – 2:00 PM & 3:00 PM – 9:30 PM",
          entryFee: "Free Entry",
          bestTime: "Evening aarti along the riverbank",
          dressCode: "Modest warm clothing",
        },
        coordinates: { x: 48, y: 20 },
      },
      {
        id: "yamunotri-shrine",
        cityId: "char-dham",
        name: "Yamunotri Dham",
        subtitle: "Source of Sacred Yamuna",
        shortDesc: "High mountain shrine with Surya Kund thermal springs",
        location: "Uttarkashi, Uttarakhand",
        description:
          "The first stop on the traditional Char Dham circuit, Yamunotri sits nestled in the western Garhwal range, renowned for the cooking of prasad in thermal Surya Kund.",
        builtIn: "19th Century",
        architecturalStyle: "Himalayan Stone Shrine",
        unescoStatus: "First Char Dham Shrine",
        heroImage:
          "/travel/yamunotri.jpg",
        gallery: [
          {
            url: "/travel/yamunotri.jpg",
            caption: "Yamunotri High Mountain Trail",
          },
        ],
        history:
          "Rebuilt in the late 19th century following mountain avalanches.",
        architecture:
          "Compact stone temple framing the black marble deity of Goddess Yamuna.",
        visitorInfo: {
          timings: "6:00 AM – 8:00 PM",
          entryFee: "Free Entry",
          bestTime: "Early morning trek from Janki Chatti",
          dressCode: "Sturdy trekking shoes & thermal jackets",
        },
        coordinates: { x: 44, y: 22 },
      },
    ],
    experiences: [
      {
        id: "char-dham-group-tour",
        cityId: "char-dham",
        cityName: "Char Dham",
        title: "Char Dham Group Tour",
        subtitle: "8 Nights / 9 Days Himalayan Pilgrimage",
        bookingSubtitle: "Hotels • Hill Transport • Meals • Darshan Support",
        duration: "8 Nights / 9 Days",
        price: 16500,
        formattedPrice: "₹16,500 / person",
        rating: "4.9",
        reviews: "520+ pilgrims",
        category: "Culture",
        image:
          "/travel/kedarnath.jpg",
        inclusions: [
          "Hotel accommodation throughout route",
          "Sanitized hill coach / tempo traveler transport",
          "Comprehensive sightseeing to Yamunotri, Gangotri, Kedarnath & Badrinath",
          "Daily buffet breakfast & dinner",
          "Yatra registration & medical support coordination",
        ],
        featuredOnAll: true,
      },
    ],
  },
  kerala: {
    id: "kerala",
    name: "Kerala",
    tagline: "God's Own Country",
    state: "South India",
    region: "South India",
    description:
      "Emerald backwaters, misty Munnar tea estates, Ayurvedic wellness sanctuaries, and spice-scented Malabar coastlines.",
    aboutText:
      "Kerala offers a serene tropical counterpoint—glide through palm-fringed Alleppey canals aboard a luxury Kettuvallam houseboat and witness ancient Kathakali drama.",
    videoDuration: "1:52",
    heroImage: "/travel/alleppey.jpg",
    overviewImage: "/travel/alleppey.jpg",
    avatarImage: "/travel/alleppey.jpg",
    stats: {
      founded: "Ancient Chera",
      knownFor: "Backwaters & Ayurveda",
      language: "Malayalam, English",
      idealDuration: "4–6 Days",
    },
    sidebarDetails: {
      localCulture: {
        title: "Kathakali, Kalaripayattu & Backwater Life",
        text: "A harmonious coastal culture shaped by ancient spice trade routes, classical temple arts, and holistic Ayurvedic healing.",
        highlights: ["Private luxury houseboat cruise in Alleppey", "Munnar high-altitude tea plantation trails", "Fort Kochi heritage & Chinese fishing nets"],
      },
      foodCuisine: {
        title: "Malabar Spice & Banana Leaf Sadya",
        text: "Coconut-infused coastal curries, lacy Appams with stew, and festive 24-course vegetarian Sadya banquets.",
        dishes: [
          { name: "Appam & Vegetable Stew", desc: "Fermented rice-coconut hoppers with creamy cardamom coconut milk stew." },
          { name: "Kerala Sadya", desc: "Traditional banana-leaf feast with Avial, Thoran, and Payasam." },
          { name: "Malabar Parotta & Roast", desc: "Flaky layered flatbread with aromatic black pepper masala." },
        ],
      },
      howToReach: {
        byAir: "International airports at Kochi (COK), Thiruvananthapuram (TRV), and Kozhikode (CCJ).",
        byTrain: "Scenic Konkan Railway routes connecting Mumbai, Goa, and Kochi.",
        byRoad: "Lush coastal and Western Ghats highways.",
      },
      bestTimeToVisit: {
        peakSeason: "September to March",
        weather: "22°C to 30°C",
        festivals: "Onam Harvest Festival & Nehru Trophy Snake Boat Race.",
      },
    },
    introThumbnails: [
      { id: "alleppey-backwaters", title: "Alleppey Backwaters", image: "/travel/alleppey.jpg" },
      { id: "munnar-tea-hills", title: "Munnar Tea Estates", image: "/travel/munnar.jpg" },
      { id: "thekkady", title: "Thekkady", image: "/travel/thekkady.jpg" },
    ],
    attractions: [
      {
        id: "alleppey-backwaters",
        cityId: "kerala",
        name: "Alleppey Backwaters",
        subtitle: "Emerald Lagoons of Vembanad Lake",
        shortDesc: "Tranquil palm-fringed waterways & houseboats",
        location: "Alappuzha, Kerala",
        description:
          "A 900-kilometer labyrinth of palm-shaded canals, lagoons, and lakes where handcrafted wooden Kettuvallam houseboats glide past emerald paddy fields located below sea level.",
        builtIn: "Natural Sanctuary",
        architecturalStyle: "Traditional Kettuvallam Craft",
        unescoStatus: "Protected Wetland Ecosystem",
        heroImage: "/travel/alleppey.jpg",
        gallery: [
          { url: "/travel/alleppey.jpg", caption: "Handcrafted Kettuvallam Houseboat at Sunrise" },
          { url: "/travel/munnar.jpg", caption: "Munnar tea hills" },
          { url: "/travel/thekkady.jpg", caption: "Lakeside scenery in Thekkady" },
        ],
        history: "Historically used as rice barges connecting the spice-growing hills of the Western Ghats with Malabar ports.",
        architecture: "Kettuvallam hulls are traditionally bound together using coir rope and coated in natural cashew nut resin without a single nail.",
        visitorInfo: {
          timings: "Day Cruises 11:00 AM – 5:00 PM / Overnight Charters",
          entryFee: "Included in Private Houseboat Charter",
          bestTime: "November to February",
          dressCode: "Breezy linen and cotton resort wear",
        },
        coordinates: { x: 48, y: 58 },
      },
    ],
    experiences: [
      {
        id: "alleppey-luxury-houseboat",
        cityId: "kerala",
        cityName: "Kerala",
        title: "Private Alleppey Luxury Houseboat",
        subtitle: "Backwaters • Private Chef • Village Canoe",
        bookingSubtitle: "Private Kettuvallam • All Meals Included",
        duration: "1 Day",
        price: 7499,
        formattedPrice: "₹7,499",
        rating: "4.9",
        reviews: "1.9k",
        category: "Adventure",
        image: "/travel/alleppey.jpg",
        featuredOnAll: true,
        inclusions: ["1 Day", "Private Boat", "Personal Chef", "English Guide", "Hotel Pickup", "Kerala Sadya Feast"],
      },
    ],
  },
};

export const GLOBE_CITY_ORDER = [
  "goa",
  "char-dham",
  "kerala",
] as const;

export function getAllMonuments(): MonumentDetail[] {
  return Object.values(CITIES_DATA).flatMap((city) => city.attractions);
}

export function getMonumentById(id: string): MonumentDetail {
  const all = getAllMonuments();
  return (
    all.find((m) => m.id === id) ||
    CITIES_DATA.goa.attractions[0]
  );
}

export function getAllExperiences(): ExperienceItem[] {
  return Object.values(CITIES_DATA).flatMap((city) => city.experiences);
}

export function getExperienceById(id: string): ExperienceItem {
  const all = getAllExperiences();
  return (
    all.find((e) => e.id === id) ||
    CITIES_DATA.goa.experiences[0]
  );
}
