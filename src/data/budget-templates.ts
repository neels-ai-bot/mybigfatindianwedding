// =============================================================================
// Budget template seed data
//
// Each template represents a typical South Asian wedding budget broken down by
// category. Amounts are in US cents. Percentages are of the total budget.
// =============================================================================

export interface BudgetTemplateData {
  name: string;
  wedding_type: string;
  guest_count: number;
  total_budget_cents: number;
  items: BudgetTemplateItemData[];
}

export interface BudgetTemplateItemData {
  category_name: string;
  item_name: string;
  percentage: number;
  amount_cents: number;
  notes?: string;
}

// Helper to compute amount from percentage and total
function pct(percentage: number, totalCents: number): number {
  return Math.round((percentage / 100) * totalCents);
}

// =============================================================================
// 1. Traditional Hindu Wedding
// =============================================================================
const HINDU_TOTAL = 8_000_000; // $80,000

export const traditionalHinduWedding: BudgetTemplateData = {
  name: "Traditional Hindu Wedding",
  wedding_type: "Hindu",
  guest_count: 200,
  total_budget_cents: HINDU_TOTAL,
  items: [
    { category_name: "Venues", item_name: "Ceremony & Reception Venue", percentage: 20, amount_cents: pct(20, HINDU_TOTAL) },
    { category_name: "Catering & Food", item_name: "Full Catering (200 guests)", percentage: 18, amount_cents: pct(18, HINDU_TOTAL), notes: "Includes appetizers, main course, dessert stations" },
    { category_name: "Decoration & Mandap", item_name: "Mandap, Stage & Floral Decor", percentage: 12, amount_cents: pct(12, HINDU_TOTAL) },
    { category_name: "Photography & Videography", item_name: "Photo & Video Coverage", percentage: 10, amount_cents: pct(10, HINDU_TOTAL), notes: "2 photographers, 1 videographer, drone coverage" },
    { category_name: "Bridal Wear & Jewelry", item_name: "Bride & Groom Attire", percentage: 8, amount_cents: pct(8, HINDU_TOTAL), notes: "Lehenga, sherwani, accessories for all events" },
    { category_name: "DJ & Music", item_name: "DJ / Sound for All Events", percentage: 5, amount_cents: pct(5, HINDU_TOTAL) },
    { category_name: "Live Music & Dhol Players", item_name: "Dhol Players & Live Band", percentage: 3, amount_cents: pct(3, HINDU_TOTAL) },
    { category_name: "Bridal Makeup & Hair", item_name: "Bridal MUA (All Events)", percentage: 4, amount_cents: pct(4, HINDU_TOTAL) },
    { category_name: "Mehndi / Henna Artists", item_name: "Bridal & Family Mehndi", percentage: 2, amount_cents: pct(2, HINDU_TOTAL) },
    { category_name: "Priests / Pandits / Maulvis", item_name: "Pandit & Ceremony", percentage: 2, amount_cents: pct(2, HINDU_TOTAL) },
    { category_name: "Wedding Planners", item_name: "Full Service Planner", percentage: 5, amount_cents: pct(5, HINDU_TOTAL) },
    { category_name: "Invitations & Stationery", item_name: "Invitation Suite & Programs", percentage: 2, amount_cents: pct(2, HINDU_TOTAL) },
    { category_name: "Baraat Services", item_name: "Horse, Chariot & Baraat Setup", percentage: 2, amount_cents: pct(2, HINDU_TOTAL) },
    { category_name: "Cake & Sweets", item_name: "Wedding Cake & Mithai", percentage: 2, amount_cents: pct(2, HINDU_TOTAL) },
    { category_name: "Lighting & AV", item_name: "Uplighting, Gobos & AV", percentage: 3, amount_cents: pct(3, HINDU_TOTAL) },
    { category_name: "Choreography & Dance", item_name: "Sangeet Choreography", percentage: 1, amount_cents: pct(1, HINDU_TOTAL) },
    { category_name: "Photo Booth", item_name: "Photo Booth Rental", percentage: 1, amount_cents: pct(1, HINDU_TOTAL) },
  ],
};

// =============================================================================
// 2. Sikh Anand Karaj
// =============================================================================
const SIKH_TOTAL = 6_000_000; // $60,000

export const sikhAnandKaraj: BudgetTemplateData = {
  name: "Sikh Anand Karaj",
  wedding_type: "Sikh (Anand Karaj)",
  guest_count: 150,
  total_budget_cents: SIKH_TOTAL,
  items: [
    { category_name: "Venues", item_name: "Gurdwara & Reception Venue", percentage: 15, amount_cents: pct(15, SIKH_TOTAL), notes: "Gurdwara ceremony is typically free; budget is for reception hall" },
    { category_name: "Catering & Food", item_name: "Langar & Reception Catering", percentage: 22, amount_cents: pct(22, SIKH_TOTAL), notes: "Langar contribution + full reception dinner for 150" },
    { category_name: "Decoration & Mandap", item_name: "Gurdwara & Hall Decor", percentage: 10, amount_cents: pct(10, SIKH_TOTAL) },
    { category_name: "Photography & Videography", item_name: "Photo & Video Coverage", percentage: 10, amount_cents: pct(10, SIKH_TOTAL) },
    { category_name: "Bridal Wear & Jewelry", item_name: "Bride & Groom Attire", percentage: 8, amount_cents: pct(8, SIKH_TOTAL), notes: "Choora, kalire, lehenga, sherwani" },
    { category_name: "DJ & Music", item_name: "DJ for Reception & Sangeet", percentage: 5, amount_cents: pct(5, SIKH_TOTAL) },
    { category_name: "Live Music & Dhol Players", item_name: "Dhol Players & Jago Night", percentage: 4, amount_cents: pct(4, SIKH_TOTAL) },
    { category_name: "Bridal Makeup & Hair", item_name: "Bridal MUA (All Events)", percentage: 4, amount_cents: pct(4, SIKH_TOTAL) },
    { category_name: "Mehndi / Henna Artists", item_name: "Bridal & Family Mehndi", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Priests / Pandits / Maulvis", item_name: "Granthi / Raagi Jatha", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Wedding Planners", item_name: "Day-of Coordinator", percentage: 4, amount_cents: pct(4, SIKH_TOTAL) },
    { category_name: "Invitations & Stationery", item_name: "Invitation Suite", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Baraat Services", item_name: "Baraat Car & Setup", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Cake & Sweets", item_name: "Cake & Laddu Boxes", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Lighting & AV", item_name: "Reception Lighting & AV", percentage: 3, amount_cents: pct(3, SIKH_TOTAL) },
    { category_name: "Choreography & Dance", item_name: "Sangeet Choreography", percentage: 2, amount_cents: pct(2, SIKH_TOTAL) },
    { category_name: "Photo Booth", item_name: "Photo Booth", percentage: 1, amount_cents: pct(1, SIKH_TOTAL) },
    // Remaining 2% buffer is intentional for miscellaneous expenses
  ],
};

// =============================================================================
// 3. Pakistani / Muslim Nikah
// =============================================================================
const NIKAH_TOTAL = 7_000_000; // $70,000

export const pakistaniMuslimNikah: BudgetTemplateData = {
  name: "Pakistani / Muslim Nikah",
  wedding_type: "Muslim (Nikah)",
  guest_count: 200,
  total_budget_cents: NIKAH_TOTAL,
  items: [
    { category_name: "Venues", item_name: "Nikah & Walima Venues", percentage: 18, amount_cents: pct(18, NIKAH_TOTAL), notes: "Separate venues for Nikah and Walima" },
    { category_name: "Catering & Food", item_name: "Full Catering (200 guests)", percentage: 20, amount_cents: pct(20, NIKAH_TOTAL), notes: "Halal menu, appetizers, dinner, dessert for Mehndi, Nikah & Walima" },
    { category_name: "Decoration & Mandap", item_name: "Stage, Floral & Venue Decor", percentage: 12, amount_cents: pct(12, NIKAH_TOTAL), notes: "Mehndi decor, Nikah stage, Walima centerpieces" },
    { category_name: "Photography & Videography", item_name: "Photo & Video Coverage", percentage: 10, amount_cents: pct(10, NIKAH_TOTAL) },
    { category_name: "Bridal Wear & Jewelry", item_name: "Bride & Groom Attire", percentage: 9, amount_cents: pct(9, NIKAH_TOTAL), notes: "Sharara, gharara, or lehenga for each event; groom sherwani" },
    { category_name: "DJ & Music", item_name: "DJ / Sound for Events", percentage: 5, amount_cents: pct(5, NIKAH_TOTAL) },
    { category_name: "Live Music & Dhol Players", item_name: "Dhol & Live Qawwali", percentage: 3, amount_cents: pct(3, NIKAH_TOTAL) },
    { category_name: "Bridal Makeup & Hair", item_name: "Bridal MUA (All Events)", percentage: 4, amount_cents: pct(4, NIKAH_TOTAL) },
    { category_name: "Mehndi / Henna Artists", item_name: "Mehndi Night Henna", percentage: 3, amount_cents: pct(3, NIKAH_TOTAL), notes: "Professional artist for bride, family, and guests" },
    { category_name: "Priests / Pandits / Maulvis", item_name: "Maulvi / Imam for Nikah", percentage: 1, amount_cents: pct(1, NIKAH_TOTAL) },
    { category_name: "Wedding Planners", item_name: "Full Service Planner", percentage: 5, amount_cents: pct(5, NIKAH_TOTAL) },
    { category_name: "Invitations & Stationery", item_name: "Invitation Suite", percentage: 2, amount_cents: pct(2, NIKAH_TOTAL) },
    { category_name: "Cake & Sweets", item_name: "Wedding Cake & Mithai Boxes", percentage: 2, amount_cents: pct(2, NIKAH_TOTAL) },
    { category_name: "Lighting & AV", item_name: "Lighting & AV Setup", percentage: 3, amount_cents: pct(3, NIKAH_TOTAL) },
    { category_name: "Choreography & Dance", item_name: "Mehndi Dance Choreography", percentage: 1, amount_cents: pct(1, NIKAH_TOTAL) },
    { category_name: "Photo Booth", item_name: "Photo Booth", percentage: 1, amount_cents: pct(1, NIKAH_TOTAL) },
    // 1% buffer for miscellaneous
  ],
};

// =============================================================================
// 4. Modern Fusion Wedding
// =============================================================================
const FUSION_TOTAL = 5_000_000; // $50,000

export const modernFusionWedding: BudgetTemplateData = {
  name: "Modern Fusion Wedding",
  wedding_type: "Fusion / Intercultural",
  guest_count: 100,
  total_budget_cents: FUSION_TOTAL,
  items: [
    { category_name: "Venues", item_name: "Ceremony & Reception Venue", percentage: 22, amount_cents: pct(22, FUSION_TOTAL), notes: "Boutique venue for intimate gathering" },
    { category_name: "Catering & Food", item_name: "Fusion Catering (100 guests)", percentage: 18, amount_cents: pct(18, FUSION_TOTAL), notes: "Indo-Western fusion menu, cocktail hour, plated dinner" },
    { category_name: "Decoration & Mandap", item_name: "Modern Decor & Setup", percentage: 10, amount_cents: pct(10, FUSION_TOTAL), notes: "Minimalist mandap or arch with modern florals" },
    { category_name: "Photography & Videography", item_name: "Photo & Video Coverage", percentage: 12, amount_cents: pct(12, FUSION_TOTAL), notes: "Emphasis on cinematic video" },
    { category_name: "Bridal Wear & Jewelry", item_name: "Bride & Groom Attire", percentage: 7, amount_cents: pct(7, FUSION_TOTAL), notes: "Mix of Western & South Asian outfits" },
    { category_name: "DJ & Music", item_name: "DJ for Reception", percentage: 5, amount_cents: pct(5, FUSION_TOTAL) },
    { category_name: "Bridal Makeup & Hair", item_name: "Bridal MUA", percentage: 4, amount_cents: pct(4, FUSION_TOTAL) },
    { category_name: "Mehndi / Henna Artists", item_name: "Bridal Mehndi", percentage: 1, amount_cents: pct(1, FUSION_TOTAL) },
    { category_name: "Priests / Pandits / Maulvis", item_name: "Officiant / Pandit", percentage: 2, amount_cents: pct(2, FUSION_TOTAL), notes: "Bilingual ceremony officiant" },
    { category_name: "Wedding Planners", item_name: "Partial Planner", percentage: 5, amount_cents: pct(5, FUSION_TOTAL) },
    { category_name: "Invitations & Stationery", item_name: "Digital + Print Invitations", percentage: 2, amount_cents: pct(2, FUSION_TOTAL) },
    { category_name: "Cake & Sweets", item_name: "Wedding Cake & Dessert Table", percentage: 3, amount_cents: pct(3, FUSION_TOTAL) },
    { category_name: "Lighting & AV", item_name: "String Lights & AV", percentage: 4, amount_cents: pct(4, FUSION_TOTAL) },
    { category_name: "Photo Booth", item_name: "Photo Booth", percentage: 2, amount_cents: pct(2, FUSION_TOTAL) },
    { category_name: "Live Music & Dhol Players", item_name: "Cocktail Hour Musician", percentage: 2, amount_cents: pct(2, FUSION_TOTAL) },
    // 1% buffer for miscellaneous
  ],
};

// =============================================================================
// All templates
// =============================================================================

export const BUDGET_TEMPLATES: BudgetTemplateData[] = [
  traditionalHinduWedding,
  sikhAnandKaraj,
  pakistaniMuslimNikah,
  modernFusionWedding,
];
