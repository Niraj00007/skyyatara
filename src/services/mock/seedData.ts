import { Destination } from "@/types/destination";
import { TravelPackage } from "@/types/package";
import { SiteSettings } from "@/types/siteSettings";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "SkyYatraa",
  tagline: "Your Journey, Our Passion",
  category: "Travel and Tourism",
  description:
    "SkyYatraa is a premier boutique travel agency curating unforgettable couple getaways, spiritual pilgrimages, and bespoke family holidays across India.",
  contact: {
    phone: "+91 78369 20936",
    phoneDisplay: "+91 78369 20936",
    whatsappNumber: "917836920936",
    whatsappDisplay: "+91 78369 20936",
    email: "enquery@skyyatraholidays.com",
    address: "H. No. 1168, Street No. 25, Block L-1, Sangam Vihar, 110062",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    workingHours: "Mon – Sat: 9:30 AM – 7:30 PM IST",
  },
  socialLinks: {
    instagram: "https://instagram.com/skyyatraa",
    facebook: "https://facebook.com/skyyatraa",
  },
};

export const SEED_PACKAGES: TravelPackage[] = [
  {
    id: "pkg-goa-tour", slug: "goa-tour-package", destinationSlug: "goa",
    destinationName: "Goa", name: "Goa Tour Package", packageType: "Custom Tour",
    duration: "Confirm dates on enquiry", nights: 0, days: 0,
    price: 7500, priceFormatted: "₹7,500", pricingBasis: "per person",
    route: "Goa coast · West India",
    shortDescription: "Spend time on palm-lined beaches and explore coastal towns. Share your travel dates and starting point to plan the stops and length of stay.",
    heroImage: "/travel/goa-beach.jpg", inclusions: [], isFeatured: true,
  },
  {
    id: "pkg-goa-couple",
    slug: "goa-couple-package",
    destinationSlug: "goa",
    destinationName: "Goa",
    name: "Goa Couple Package",
    packageType: "Couple Package",
    duration: "3 Nights / 4 Days",
    nights: 3,
    days: 4,
    price: 20000,
    priceFormatted: "₹20,000",
    pricingBasis: "per couple",
    route: "North Goa · South Goa · Mandovi River",
    shortDescription: "Combine beach time with Old Goa sightseeing and a Mandovi dinner cruise on a four-day break for two.",
    fullDescription:
      "A romantic and refreshing 4-day escape tailored for couples. Unwind along Goa's golden sun-kissed coastlines, explore historic Portuguese forts and ancient basilicas, and sail into the sunset with a romantic Mandovi River dinner cruise with live Goan music.",
    heroImage: "/travel/goa.jpg",
    inclusions: [
      "Hotel accommodation (3 Nights)",
      "Dedicated AC transportation for all transfers & tours",
      "North Goa comprehensive sightseeing",
      "South Goa heritage & temple sightseeing",
      "Romantic Mandovi river dinner cruise with live entertainment",
      "Daily buffet breakfast at hotel",
    ],
    exclusions: [
      "Airfare / Train tickets",
      "Personal expenses, laundry, and drinks",
      "Entry fees to private monuments or amusement parks",
      "Optional water sports or excursion charges",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa & Leisure Evening",
        description:
          "Arrive at Goa Airport / Railway Station. Private transfer to your resort. Check in, relax, and stroll along the nearby beach at sunset.",
      },
      {
        day: 2,
        title: "North Goa Highlights & Sunset Cruise",
        description:
          "Explore Baga Beach, Calangute Beach, Anjuna Beach, historic Fort Aguada, Chapora Fort, and an evening dinner cruise on the Mandovi River with music.",
      },
      {
        day: 3,
        title: "South Goa Heritage, Temples & Churches",
        description:
          "Visit the sacred Mangeshi Temple and Balaji Temple, followed by the historic UNESCO-listed Basilica of Bom Jesus, Se Cathedral, and the Church of Our Lady of the Immaculate Conception in Panaji.",
      },
      {
        day: 4,
        title: "Dolphin Sightseeing & Departure",
        description:
          "Enjoy a morning dolphin sightseeing trip along the Arabian Sea, shop for local Goan handicrafts and spices, and transfer to airport/railway station for departure.",
      },
    ],
    isFeatured: true,
  },
  {
    id: "pkg-char-dham-group",
    slug: "char-dham-group-tour",
    destinationSlug: "char-dham",
    destinationName: "Char Dham",
    name: "Char Dham Group Tour",
    packageType: "Group Tour",
    duration: "8 Nights / 9 Days",
    nights: 8,
    days: 9,
    price: 16500,
    priceFormatted: "₹16,500",
    pricingBasis: "per person",
    route: "Yamunotri · Gangotri · Kedarnath · Badrinath",
    shortDescription: "Follow the four-shrine circuit through Uttarakhand, with road journeys between temple towns and time for darshan.",
    fullDescription:
      "Embark on the ultimate sacred pilgrimage across the majestic Garhwal Himalayas. SkyYatraa ensures safe comfortable group travel, verified mountain hotel accommodations, and daily meals while paying homage at Yamunotri, Gangotri, Kedarnath, and Badrinath.",
    heroImage: "/travel/char-dham.jpg",
    inclusions: [
      "Hotel accommodation throughout the pilgrimage route",
      "Comfortable group transportation in sanitized hill-certified tempo traveler / coach",
      "Complete sacred sightseeing to Yamunotri, Gangotri, Kedarnath, and Badrinath",
      "Daily wholesome buffet breakfast",
      "Daily vegetarian dinner",
      "Yatra registration assistance and emergency medical coordination",
    ],
    exclusions: [
      "Helicopter shuttle tickets to Kedarnath",
      "Pony / Doli / Kandi personal charges",
      "VIP darshan passes or personal pooja offerings",
      "Dinner cruise (pending confirmation / not included in base pilgrimage)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Haridwar / Rishikesh to Barkot",
        description:
          "Drive through scenic Himalayan valleys and Mussoorie foothills to reach Barkot. Evening rest and preparation for Yamunotri trek.",
      },
      {
        day: 2,
        title: "Barkot to Yamunotri Ji and return",
        description:
          "Trek to Yamunotri Dham. Sacred holy dip in Surya Kund, darshan of Maa Yamuna, and evening return to Barkot hotel.",
      },
      {
        day: 3,
        title: "Barkot to Uttarkashi",
        description:
          "Drive along the Bhagirathi river to Uttarkashi. Visit the ancient Kashi Vishwanath Temple and evening Ganga aarti.",
      },
      {
        day: 4,
        title: "Uttarkashi to Gangotri Ji & return",
        description:
          "Excursion to sacred Gangotri Dham amidst snow-capped peaks. Darshan at Gangotri Temple and holy dip at Bhagirathi river.",
      },
      {
        day: 5,
        title: "Uttarkashi to Guptkashi / Sitapur",
        description:
          "Scenic mountain drive through Mandakini valley to Guptkashi/Sitapur base camp for the Kedarnath trek.",
      },
      {
        day: 6,
        title: "Guptkashi / Sonprayag to Kedarnath Ji",
        description:
          "Trek or helicopter ride to the revered Jyotirlinga of Lord Shiva at Kedarnath. Attend the deeply moving evening aarti.",
      },
      {
        day: 7,
        title: "Kedarnath Darshan & return to Pipalkoti",
        description:
          "Early morning Shiva darshan followed by descent to Sonprayag. Drive to Pipalkoti for overnight rest.",
      },
      {
        day: 8,
        title: "Pipalkoti to Badrinath Ji",
        description:
          "Proceed to Badrinath Dham. Holy dip in Tapt Kund, darshan of Lord Badri Vishal, visit to Mana (last Indian village), and return.",
      },
      {
        day: 9,
        title: "Pipalkoti / Joshimath to Rishikesh / Haridwar",
        description:
          "Drive down witnessing the sacred sangams (Devprayag & Rudraprayag). Conclude the sacred yatra with divine blessings.",
      },
    ],
    isFeatured: true,
  },
  {
    id: "pkg-do-dham-yatra",
    slug: "do-dham-yatra",
    destinationSlug: "char-dham",
    destinationName: "Char Dham",
    name: "Do Dham Yatra (Kedarnath & Badrinath)",
    packageType: "Group Tour",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    price: 13000,
    priceFormatted: "₹13,000",
    pricingBasis: "per person",
    route: "Kedarnath · Badrinath, Uttarakhand",
    shortDescription: "Visit the two Himalayan shrines on a shorter pilgrimage, starting from the Haridwar or Rishikesh side.",
    fullDescription:
      "Tailored for pilgrims with shorter schedules, the Do Dham Yatra covers the sanctified shrines of Kedarnath and Badrinath with complete transportation, mountain hotel stays, and vegetarian meals.",
    heroImage: "/travel/kedarnath.jpg",
    inclusions: [
      "4 Nights accommodation in route hotels",
      "Dedicated hill-route transportation from Haridwar/Rishikesh",
      "Darshan coordination at Kedarnath & Badrinath",
      "Daily buffet breakfast & vegetarian dinner",
      "Yatra registration support",
    ],
    exclusions: [
      "Kedarnath helicopter tickets or mule/palanquin fees",
      "Special pooja and personal expenses",
    ],
    isFeatured: false,
  },
  {
    id: "pkg-kerala-tour",
    slug: "kerala-tour-package",
    destinationSlug: "kerala",
    destinationName: "Kerala",
    name: "Kerala Tour Package",
    packageType: "Custom Tour",
    duration: "4 Nights / 5 Days", nights: 4, days: 5,
    price: 25000, priceFormatted: "₹25,000", pricingBasis: "per person",
    route: "Munnar 2N · Thekkady 1N · Alleppey 1N",
    shortDescription: "Spend two nights in the tea hills, one near the forests of Thekkady and your final night by the Alleppey backwaters.",
    fullDescription: "Start in the tea hills of Munnar, continue to Thekkady, and spend your final night in the Alleppey backwaters.",
    heroImage: "/travel/munnar.jpg",
    inclusions: ["Munnar · 2 nights", "Thekkady · 1 night", "Alleppey · 1 night"],
    itinerary: [
      { day: 1, title: "Arrive in Munnar", description: "First night in Munnar." },
      { day: 2, title: "Explore Munnar", description: "Second night in Munnar." },
      { day: 3, title: "Thekkady", description: "Travel to Thekkady for one night." },
      { day: 4, title: "Alleppey", description: "Continue to Alleppey for your final night." },
      { day: 5, title: "Departure", description: "Check out of Alleppey." },
    ],
    exclusions: [
      "Airfare / Train tickets to Kerala",
      "Entry tickets to botanical gardens or boating fees not in base voucher",
    ],
    isFeatured: true,
  },
];

export const SEED_DESTINATIONS: Destination[] = [
  {
    id: "dest-goa",
    slug: "goa",
    name: "Goa",
    tagline: "Sun-Kissed Beaches, Portuguese Heritage & Vibrant Coastal Life",
    state: "Goa",
    region: "West India",
    heroImage:
      "/travel/goa.jpg",
    overviewImage:
      "/travel/goa-beach.jpg",
    avatarImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=300&q=80",
    description:
      "India's coastal paradise blends sunlit golden sands, azure seas, 16th-century Portuguese architecture, and laid-back bohemian charm.",
    aboutText:
      "From the bustling beach shacks and historic ramparts of North Goa to the peaceful spice plantations and centuries-old Latin Quarter of South Goa, SkyYatraa curates the ultimate beach holiday with premium accommodations, private transfers, and bespoke sunset cruises.",
    bestTimeToVisit: "October to April",
    idealDuration: "3 to 5 Days",
    featuredPackageSlugs: ["goa-tour-package", "goa-couple-package"],
    sightseeingPlaces: [
      {
        id: "baga-beach",
        name: "Baga Beach",
        region: "North Goa",
        description:
          "Famous for energetic beach vibes, water sports, lively seaside shacks, and vibrant evening nightlife.",
        image:
          "/travel/baga-beach.jpg",
        highlights: ["Beach shacks", "Parasailing & Jet ski", "Sunset views"],
      },
      {
        id: "calangute-beach",
        name: "Calangute Beach",
        region: "North Goa",
        description:
          "Known as the 'Queen of Beaches', Calangute is a vast sweeping stretch of golden sand ideal for family strolls and sunbathing.",
        image:
          "/travel/calangute-beach.jpg",
        highlights: ["Expansive coastline", "Souvenir markets", "Beach dining"],
      },
      {
        id: "anjuna-beach",
        name: "Anjuna Beach",
        region: "North Goa",
        description:
          "Legendary bohemian enclave framed by red laterite cliffs, swaying palm trees, and the iconic flea market.",
        image: "/travel/goa-cove.jpg",
        highlights: ["Laterite rock formations", "Cliffside cafes", "Sunset music"],
      },
      {
        id: "fort-aguada",
        name: "Fort Aguada",
        region: "North Goa",
        description:
          "A monumental 17th-century Portuguese fort and lighthouse overlooking the meeting point of the Mandovi River and Arabian Sea.",
        image: "/travel/fort-aguada.jpg",
        highlights: ["Ancient lighthouse", "Panoramic sea ramparts", "Freshwater cistern"],
      },
      {
        id: "chapora-fort",
        name: "Chapora Fort",
        region: "North Goa",
        description:
          "Perched high on a hilltop with breathtaking views of the Chapora river mouth and Vagator beach, immortalized in modern pop culture.",
        image: "",
        highlights: ["Panoramic sunset vista", "Historic battlements", "Vagator beach overlook"],
      },
      {
        id: "dolphin-sightseeing",
        name: "Dolphin Sightseeing",
        region: "North Goa",
        description:
          "A serene morning boat safari off Sinquerim beach to watch playful Indo-Pacific humpback dolphins in their natural habitat.",
        image: "",
        highlights: ["Open ocean boat ride", "Wild dolphin spotting", "Lighthouse sea view"],
      },
      {
        id: "amusement-parks",
        name: "Goa Amusement & Water Parks",
        region: "North Goa",
        description:
          "Thrilling splash rides, wave pools, and adventure games providing family entertainment away from the beach shores.",
        image: "",
        highlights: ["Water slides", "Wave pool", "Family adventure games"],
      },
      {
        id: "mangeshi-temple",
        name: "Mangeshi Temple",
        region: "South Goa",
        description:
          "One of Goa's most prominent Shiva temples, famed for its distinct 7-story octagonal deepastambha (lamp tower) and sacred water tank.",
        image: "",
        highlights: ["7-story lamp tower", "Sacred temple pond", "Traditional Goan Hindu architecture"],
      },
      {
        id: "balaji-temple",
        name: "Balaji Temple (Ponda)",
        region: "South Goa",
        description:
          "Nestled amid verdant tropical betel-nut groves in Ponda, this peaceful shrine dedicated to Lord Venkateshwara radiates divine calm.",
        image: "",
        highlights: ["Serene forest surroundings", "Spiritual tranquility", "Vedic architecture"],
      },
      {
        id: "old-churches",
        name: "Old Goa Heritage Churches",
        region: "South Goa",
        description:
          "The former imperial capital of Portuguese India houses monumental cathedrals including the majestic Se Cathedral.",
        image: "",
        highlights: ["Golden Bell", "Portuguese Baroque styling", "UNESCO World Heritage"],
      },
      {
        id: "basilica-bom-jesus",
        name: "Basilica of Bom Jesus",
        region: "South Goa",
        description:
          "A UNESCO World Heritage marvel completed in 1605, enshrining the mortal remains of St. Francis Xavier in an exquisite silver casket.",
        image:
          "/travel/basilica-bom-jesus.jpg",
        highlights: ["St. Francis Xavier relic", "Mannerist stone facade", "Carved gilded altars"],
      },
      {
        id: "immaculate-conception-church",
        name: "Church of Our Lady of the Immaculate Conception",
        region: "South Goa",
        description:
          "Panaji's crown jewel, celebrated for its gleaming baroque double-flight zig-zag stairways and bell tower overlooking the city square.",
        image: "",
        highlights: ["Iconic zig-zag stairs", "Historic church bell", "Panaji city square"],
      },
    ],
    optionalActivities: [
      {
        id: "act-water-sports",
        title: "Thrilling Water Sports Combo",
        description:
          "Parasailing, jet ski rides, banana tube rides, and bumper rides conducted under certified safety instructors on Calangute/Baga beach.",
        priceNote: "Optional Add-on • Available on request",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80",
      },
      {
        id: "act-dudhsagar",
        title: "Dudhsagar Waterfalls & Spice Plantation Safari",
        description:
          "Exciting 4x4 jungle jeep safari through Bhagwan Mahavir Wildlife Sanctuary to India's tiered milky cascade, followed by an authentic Goan spice plantation buffet lunch.",
        priceNote: "Optional Add-on • Available on request",
        image: "/travel/dudhsagar.jpg",
      },
      {
        id: "act-candlelight-dinner",
        title: "Romantic Beachside Candlelight Dinner",
        description:
          "A private table on the sands decorated with fairy lights, fresh orchids, chilled sparkling wine, and a 4-course gourmet seafood/vegetarian menu for couples.",
        priceNote: "Optional Add-on • Available on request",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
      },
    ],
    gallery: [
      { url: "/travel/goa-cove.jpg", caption: "Goa Cove" },
      { url: "/travel/goa-beach.jpg", caption: "Goa Beach" },
      { url: "/travel/dudhsagar.jpg", caption: "Dudhsagar" },
      { url: "/travel/goa.jpg", caption: "Goa at sunset" },
    ],
    metaTitle: "Goa Tour Packages | SkyYatraa Travel Agency",
    metaDescription:
      "Book the Goa Couple Package with 3 Nights / 4 Days accommodation, North & South Goa sightseeing, and dinner cruise with SkyYatraa.",
  },
  {
    id: "dest-char-dham",
    slug: "char-dham",
    name: "Char Dham",
    tagline: "The Sacred Himalayan Pilgrimage to Divinity & Peace",
    state: "Uttarakhand",
    region: "Himalayas",
    heroImage:
      "/travel/kedarnath.jpg",
    overviewImage:
      "/travel/badrinath.jpg",
    avatarImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=300&q=80",
    description:
      "The holy circuit in the Garhwal Himalayas encompasses four sacred shrines: Yamunotri, Gangotri, Kedarnath, and Badrinath.",
    aboutText:
      "A journey to Char Dham is considered one of the highest spiritual milestones in life. SkyYatraa coordinates verified hotels, disciplined mountain drivers, yatra registration, and personal support so you can immerse fully in prayer and the towering serenity of the snow-clad Himalayas.",
    bestTimeToVisit: "May to October (excluding peak monsoon)",
    idealDuration: "9 to 12 Days",
    featuredPackageSlugs: ["char-dham-group-tour", "do-dham-yatra"],
    sightseeingPlaces: [
      {
        id: "yamunotri-dham",
        name: "Yamunotri",
        region: "Pilgrimage Dham 1",
        description:
          "The source of the holy Yamuna River, seated in the western Garhwal Himalayas at 3,293 meters. Pilgrims cook rice in the boiling Surya Kund spring and seek blessings at the black marble idol of Goddess Yamuna.",
        image:
          "/travel/yamunotri.jpg",
        highlights: ["Surya Kund thermal spring", "Divya Shila pooja", "Breathtaking mountain trek"],
      },
      {
        id: "gangotri-dham",
        name: "Gangotri",
        region: "Pilgrimage Dham 2",
        description:
          "The sacred origin seat of Maa Ganga, where King Bhagirath's penance brought the heavenly river to earth. Perched at 3,100 meters against white granite peaks and fragrant deodar woods.",
        image:
          "/travel/gangotri.jpg",
        highlights: ["Gangotri Temple", "Bhagirath Shila", "Holy dip in Bhagirathi river"],
      },
      {
        id: "kedarnath-dham",
        name: "Kedarnath",
        region: "Pilgrimage Dham 3",
        description:
          "One of the 12 sacred Jyotirlingas of Lord Shiva, nestled at 3,583 meters near the Chorabari glacier. Built of massive stone slabs that have stood firm against weather for over a thousand years.",
        image:
          "/travel/kedarnath.jpg",
        highlights: ["Sacred Jyotirlinga Darshan", "Evening Shiva Aarti", "Kedarnath peak backdrop"],
      },
      {
        id: "badrinath-dham",
        name: "Badrinath",
        region: "Pilgrimage Dham 4",
        description:
          "The sacred abode of Lord Vishnu situated between the Nar and Narayana mountain ranges at 3,133 meters along the Alaknanda river. Known for its brightly painted facade and natural sulfur Tapt Kund springs.",
        image:
          "/travel/badrinath.jpg",
        highlights: ["Badrinath Temple darshan", "Tapt Kund holy dip", "Mana village - last Indian village"],
      },
    ],
    optionalActivities: [
      {
        id: "act-kedarnath-heli",
        title: "Kedarnath Helicopter Shuttle Assistance",
        description:
          "Priority guidance and booking coordination for same-day helicopter transfers from Phata / Sirsi / Guptkashi base helipads.",
        priceNote: "Optional Add-on • Subject to government slot availability",
        image: "",
      },
      {
        id: "act-mana-village",
        title: "Mana Village & Vyas Gufa Excursion",
        description:
          "Guided heritage walk through Mana, the last Indian border village before Tibet, visiting Vyas Gufa (where Mahabharata was penned) and Bhim Pul.",
        priceNote: "Included in Badrinath day tour itinerary",
        image: "",
      },
    ],
    gallery: [
      { url: "/travel/route.jpg", caption: "Char Dham route" },
      { url: "/travel/gangotri-side.jpg", caption: "Gangotri Side" },
      { url: "/travel/gangotri.jpg", caption: "Gangotri" },
      { url: "/travel/yamunotri.jpg", caption: "Yamunotri" },
      { url: "/travel/riverside-temple.jpg", caption: "Riverside Temple" },
      { url: "/travel/badrinath-colour.jpg", caption: "Badrinath Colour" },
      { url: "/travel/char-dham.jpg", caption: "The four Himalayan shrines" },
      { url: "/travel/badrinath-snow.jpg", caption: "Badrinath Snow" },
      { url: "/travel/badrinath.jpg", caption: "Badrinath" },
      { url: "/travel/kedarnath-sunset.jpg", caption: "Kedarnath Sunset" },
      { url: "/travel/kedarnath.jpg", caption: "Kedarnath" },
    ],
    metaTitle: "Char Dham Yatra Packages | SkyYatraa Travel Agency",
    metaDescription:
      "Book your sacred Char Dham Group Tour (8N/9D) or Do Dham Yatra (Kedarnath & Badrinath) with trusted travel agency SkyYatraa.",
  },
  {
    id: "dest-kerala",
    slug: "kerala",
    name: "Kerala",
    tagline: "Tranquil Backwaters, Emerald Tea Hills & God's Own Country",
    state: "Kerala",
    region: "South India",
    heroImage: "/travel/alleppey.jpg",
    overviewImage: "/travel/alleppey.jpg",
    avatarImage: "/travel/alleppey.jpg",
    description:
      "A serene tropical sanctuary famed for calm palm-lined lagoons, mist-covered tea plantations, Ayurvedic wellness, and spice-scented hills.",
    aboutText:
      "From tranquil houseboat cruises across the emerald backwaters of Alleppey to the cool tea hill estates of Munnar, Kerala offers a truly rejuvenating escape. Stay two nights in Munnar, one in Thekkady and one in Alleppey for ₹25,000 per person.",
    bestTimeToVisit: "September to March",
    idealDuration: "4 to 7 Days",
    featuredPackageSlugs: ["kerala-tour-package"],
    sightseeingPlaces: [
      {
        id: "alleppey-backwaters",
        name: "Alleppey Backwaters",
        region: "Central Kerala",
        description:
          "Serene labyrinth of emerald canals, lagoons, and lakes dotted with traditional thatched houseboats (Kettuvallams).",
        image: "/travel/alleppey.jpg",
        highlights: ["Houseboat cruising", "Village canoe trails", "Sunset over Vembanad lake"],
      },
      {
        id: "munnar-tea-gardens",
        name: "Munnar Tea Estates",
        region: "High Ranges",
        description:
          "Rolling green carpets of tea bushes blankets the hills 1,600 meters above sea level, wrapped in refreshing cool mountain mist.",
        image:
          "/travel/munnar.jpg",
        highlights: ["Tea tasting sessions", "Photo points", "Eravikulam National Park"],
      },
      {
        id: "thekkady",
        name: "Thekkady & Periyar Lake",
        region: "Idukki",
        description: "Forested hills and lakeside scenery on the third night of the Kerala tour.",
        image: "/travel/thekkady.jpg",
        highlights: ["Forest scenery", "Periyar Lake"],
      },
    ],
    optionalActivities: [
      {
        id: "act-ayurveda-spa",
        title: "Traditional Ayurvedic Rejuvenation Massage",
        description:
          "Authentic Kerala Abhyanga herbal oil massage and steam therapy administered by certified practitioners.",
        priceNote: "Optional Add-on • Available on request",
        image:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      },
    ],
    gallery: [
      { url: "/travel/munnar.jpg", caption: "Munnar" },
      { url: "/travel/thekkady.jpg", caption: "Thekkady" },
      { url: "/travel/alleppey.jpg", caption: "Alleppey" },
    ],
    metaTitle: "Kerala Tour Packages | SkyYatraa Travel Agency",
    metaDescription:
      "Explore Kerala tour packages with SkyYatraa. Hotel accommodation, transportation, meals, and sightseeing included. Enquire for prices.",
  },
];
