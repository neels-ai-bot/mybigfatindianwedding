export const APP_NAME = "MyBigFatIndianWedding";
export const APP_DESCRIPTION =
  "Find, compare, and book the best South Asian wedding vendors. Get instant quotes, read verified reviews, and plan your dream wedding.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const VENDOR_CATEGORIES = [
  { name: "Photography & Videography", slug: "photography", icon: "Camera" },
  { name: "Catering & Food", slug: "catering", icon: "UtensilsCrossed" },
  { name: "Decoration & Mandap", slug: "decoration-mandap", icon: "Flower2" },
  { name: "DJ & Music", slug: "dj-music", icon: "Music" },
  { name: "Bridal Makeup & Hair", slug: "bridal-makeup", icon: "Sparkles" },
  { name: "Mehndi / Henna Artists", slug: "mehndi-artists", icon: "Hand" },
  { name: "Priests / Pandits / Maulvis", slug: "priests-pandits", icon: "BookOpen" },
  { name: "Wedding Planners", slug: "wedding-planners", icon: "ClipboardList" },
  { name: "Invitations & Stationery", slug: "invitations", icon: "Mail" },
  { name: "Bridal Wear & Jewelry", slug: "bridal-wear", icon: "Gem" },
  { name: "Baraat Services", slug: "baraat-services", icon: "Horse" },
  { name: "Cake & Sweets", slug: "cake-sweets", icon: "Cake" },
  { name: "Lighting & AV", slug: "lighting-av", icon: "Lightbulb" },
  { name: "Venues", slug: "venues", icon: "Building" },
  { name: "Photo Booth", slug: "photo-booth", icon: "ImagePlus" },
  { name: "Choreography & Dance", slug: "choreography", icon: "HeartPulse" },
  { name: "Live Music & Dhol Players", slug: "live-music", icon: "Drum" },
] as const;

export const SUB_CULTURES = [
  // North Indian
  { name: "Punjabi", slug: "punjabi", region: "North Indian" },
  { name: "Gujarati", slug: "gujarati", region: "North Indian" },
  { name: "Rajasthani", slug: "rajasthani", region: "North Indian" },
  { name: "Marwari", slug: "marwari", region: "North Indian" },
  { name: "UP / Bihari", slug: "up-bihari", region: "North Indian" },
  { name: "Kashmiri", slug: "kashmiri", region: "North Indian" },
  // South Indian
  { name: "Tamil", slug: "tamil", region: "South Indian" },
  { name: "Telugu", slug: "telugu", region: "South Indian" },
  { name: "Kannada", slug: "kannada", region: "South Indian" },
  { name: "Malayalam", slug: "malayalam", region: "South Indian" },
  { name: "Hyderabadi", slug: "hyderabadi", region: "South Indian" },
  // East Indian
  { name: "Bengali", slug: "bengali", region: "East Indian" },
  { name: "Odia", slug: "odia", region: "East Indian" },
  { name: "Assamese", slug: "assamese", region: "East Indian" },
  // West Indian
  { name: "Maharashtrian", slug: "maharashtrian", region: "West Indian" },
  { name: "Goan", slug: "goan", region: "West Indian" },
  { name: "Sindhi", slug: "sindhi", region: "West Indian" },
  // Pakistani / Bangladeshi / Sri Lankan
  { name: "Pakistani", slug: "pakistani", region: "Pakistani" },
  { name: "Bangladeshi", slug: "bangladeshi", region: "Bangladeshi" },
  { name: "Sri Lankan", slug: "sri-lankan", region: "Sri Lankan" },
  { name: "Nepali", slug: "nepali", region: "Nepali" },
] as const;

export const WEDDING_TYPES = [
  "Hindu",
  "Sikh (Anand Karaj)",
  "Muslim (Nikah)",
  "Christian",
  "Jain",
  "Ismaili",
  "Fusion / Intercultural",
] as const;

export const EVENT_TYPES = [
  "Full Wedding (Multi-Day)",
  "Wedding Ceremony",
  "Reception",
  "Sangeet",
  "Mehndi",
  "Haldi",
  "Engagement",
  "Baraat",
] as const;

export const SUBSCRIPTION_TIERS = {
  free: {
    name: "Free",
    price: 0,
    maxImages: 5,
    maxQuotesPerMonth: 3,
    features: ["Basic profile", "5 portfolio images", "3 quote responses/month"],
  },
  basic: {
    name: "Basic",
    price: 2900, // cents
    maxImages: 20,
    maxQuotesPerMonth: 15,
    features: [
      "20 portfolio images",
      "15 quote responses/month",
      "Basic badge",
      "Priority support",
    ],
  },
  premium: {
    name: "Premium",
    price: 5900,
    maxImages: 50,
    maxQuotesPerMonth: -1, // unlimited
    features: [
      "50 portfolio images",
      "Unlimited quote responses",
      "Premium badge",
      "Featured in category",
      "Analytics dashboard",
    ],
  },
  elite: {
    name: "Elite",
    price: 9900,
    maxImages: -1, // unlimited
    maxQuotesPerMonth: -1,
    features: [
      "Unlimited portfolio images",
      "Unlimited quote responses",
      "Elite badge",
      "Homepage featured spot",
      "Priority search placement",
      "Dedicated support",
    ],
  },
} as const;

export const US_CITIES_WITH_SA_POPULATION = [
  "New York, NY",
  "Jersey City, NJ",
  "Edison, NJ",
  "Houston, TX",
  "Dallas, TX",
  "Chicago, IL",
  "San Jose, CA",
  "Fremont, CA",
  "San Francisco, CA",
  "Los Angeles, CA",
  "Atlanta, GA",
  "Washington, DC",
  "Philadelphia, PA",
  "Boston, MA",
  "Seattle, WA",
  "Austin, TX",
  "Tampa, FL",
  "Orlando, FL",
  "Detroit, MI",
  "Minneapolis, MN",
] as const;
