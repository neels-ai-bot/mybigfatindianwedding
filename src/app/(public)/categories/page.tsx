import type { Metadata } from "next";
import Link from "next/link";
import {
  Camera,
  UtensilsCrossed,
  Flower2,
  Music,
  Sparkles,
  Hand,
  BookOpen,
  ClipboardList,
  Mail,
  Gem,
  Crown,
  Cake,
  Lightbulb,
  Building,
  ImagePlus,
  HeartPulse,
  Drum,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VENDOR_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Wedding Vendor Categories",
  description:
    "Browse all 17 South Asian wedding vendor categories. From photographers and caterers to mehndi artists and dhol players.",
};

// ---------------------------------------------------------------------------
// Map icon name strings from constants to actual Lucide icon components.
// "Horse" is defined in constants but does not exist in lucide-react,
// so we map it to Crown (thematic for the groom's baraat procession).
// ---------------------------------------------------------------------------

const iconMap: Record<string, LucideIcon> = {
  Camera,
  UtensilsCrossed,
  Flower2,
  Music,
  Sparkles,
  Hand,
  BookOpen,
  ClipboardList,
  Mail,
  Gem,
  Horse: Crown,
  Cake,
  Lightbulb,
  Building,
  ImagePlus,
  HeartPulse,
  Drum,
};

// Short descriptions for each category
const categoryDescriptions: Record<string, string> = {
  photography:
    "Wedding photographers and videographers specializing in South Asian ceremonies.",
  catering:
    "Multi-cuisine caterers offering vegetarian, Jain, halal, and regional menus.",
  "decoration-mandap":
    "Mandap builders, floral designers, and full venue decorators.",
  "dj-music":
    "DJs, MCs, and sound engineers for sangeets, receptions, and cocktail hours.",
  "bridal-makeup":
    "Bridal makeup artists and hairstylists for every tradition and skin tone.",
  "mehndi-artists":
    "Henna artists offering bridal, Arabic, Rajasthani, and fusion designs.",
  "priests-pandits":
    "Hindu pandits, Sikh granthis, Muslim maulvis, and interfaith officiants.",
  "wedding-planners":
    "Day-of coordinators and full-service planners who understand South Asian events.",
  invitations:
    "Designers of custom wedding invitations, save-the-dates, and stationery suites.",
  "bridal-wear":
    "Boutiques and designers for lehengas, sherwanis, saris, and bridal jewelry.",
  "baraat-services":
    "Horse and carriage rentals, decorated cars, and baraat coordination.",
  "cake-sweets":
    "Custom wedding cakes, mithai boxes, and dessert tables with an Indian twist.",
  "lighting-av":
    "Uplighting, LED walls, projectors, and AV production for events.",
  venues:
    "Banquet halls, hotels, and outdoor venues experienced with South Asian weddings.",
  "photo-booth":
    "Photo booths with Bollywood props, digital backdrops, and instant prints.",
  choreography:
    "Choreographers for sangeet performances, first dances, and flash mobs.",
  "live-music":
    "Live dhol players, brass bands, and acoustic musicians for baraat and events.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* Heading */}
      <div className="mb-10 text-center">
        <Badge variant="secondary" className="mb-3">
          17 Vendor Categories
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Browse Wedding Vendor Categories
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          From photographers and caterers to mehndi artists and dhol players,
          find every type of vendor you need for your South Asian wedding
          celebration.
        </p>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {VENDOR_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] ?? Camera;
          const description = categoryDescriptions[cat.slug] ?? "";

          return (
            <Link key={cat.slug} href={`/categories/${cat.slug}`}>
              <Card className="group h-full cursor-pointer transition-all hover:border-primary hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="rounded-full bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
                    <Icon className="size-7 text-primary" />
                  </div>
                  <h2 className="font-semibold leading-tight">{cat.name}</h2>
                  {description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {description}
                    </p>
                  )}
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
