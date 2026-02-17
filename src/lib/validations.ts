import { z } from "zod";

// =============================================================================
// Zod validation schemas
// =============================================================================

// -----------------------------------------------------------------------------
// Auth
// -----------------------------------------------------------------------------

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be under 100 characters"),
    role: z.enum(["couple", "vendor"], {
      message: "Please select a role",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupInput = z.infer<typeof signupSchema>;

// -----------------------------------------------------------------------------
// Vendor profile
// -----------------------------------------------------------------------------

export const vendorProfileSchema = z.object({
  business_name: z
    .string()
    .min(1, "Business name is required")
    .min(2, "Business name must be at least 2 characters")
    .max(150, "Business name must be under 150 characters"),
  description: z
    .string()
    .max(5000, "Description must be under 5,000 characters")
    .optional()
    .or(z.literal("")),
  short_description: z
    .string()
    .max(300, "Short description must be under 300 characters")
    .optional()
    .or(z.literal("")),
  city: z
    .string()
    .min(1, "City is required")
    .max(100, "City name must be under 100 characters"),
  state: z
    .string()
    .min(1, "State is required")
    .max(50, "State must be under 50 characters"),
  zip_code: z
    .string()
    .regex(/^\d{5}(-\d{4})?$/, "Please enter a valid US zip code")
    .optional()
    .or(z.literal("")),
  service_radius_miles: z
    .number()
    .int()
    .min(0, "Service radius must be a positive number")
    .max(500, "Service radius cannot exceed 500 miles")
    .optional(),
  business_email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  business_phone: z
    .string()
    .regex(/^\+?[\d\s\-().]{7,20}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  website_url: z
    .string()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),
  instagram_url: z
    .string()
    .url("Please enter a valid Instagram URL")
    .optional()
    .or(z.literal("")),
  price_range_min: z
    .number()
    .int()
    .min(0, "Minimum price must be a positive number")
    .optional()
    .nullable(),
  price_range_max: z
    .number()
    .int()
    .min(0, "Maximum price must be a positive number")
    .optional()
    .nullable(),
  pricing_note: z
    .string()
    .max(500, "Pricing note must be under 500 characters")
    .optional()
    .or(z.literal("")),
  category_ids: z
    .array(z.string().uuid("Invalid category"))
    .min(1, "Select at least one category")
    .max(5, "You can select up to 5 categories"),
  subculture_ids: z
    .array(z.string().uuid("Invalid sub-culture"))
    .optional(),
});

export type VendorProfileInput = z.infer<typeof vendorProfileSchema>;

// -----------------------------------------------------------------------------
// Reviews
// -----------------------------------------------------------------------------

const ratingField = (label: string) =>
  z
    .number()
    .int(`${label} must be a whole number`)
    .min(1, `${label} must be between 1 and 5`)
    .max(5, `${label} must be between 1 and 5`);

export const reviewSchema = z.object({
  overall_rating: ratingField("Overall rating"),
  quality_rating: ratingField("Quality rating").optional().nullable(),
  value_rating: ratingField("Value rating").optional().nullable(),
  communication_rating: ratingField("Communication rating").optional().nullable(),
  title: z
    .string()
    .max(200, "Title must be under 200 characters")
    .optional()
    .or(z.literal("")),
  body: z
    .string()
    .min(1, "Review body is required")
    .min(20, "Please write at least 20 characters")
    .max(5000, "Review must be under 5,000 characters"),
  wedding_date: z
    .string()
    .optional()
    .or(z.literal("")),
  wedding_type: z
    .string()
    .optional()
    .or(z.literal("")),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

// -----------------------------------------------------------------------------
// Quote requests
// -----------------------------------------------------------------------------

export const quoteRequestSchema = z.object({
  category_id: z.string().uuid("Please select a category"),
  event_date: z
    .string()
    .optional()
    .or(z.literal("")),
  event_city: z
    .string()
    .min(1, "Event city is required")
    .max(100, "City name must be under 100 characters"),
  event_state: z
    .string()
    .min(1, "Event state is required")
    .max(50, "State must be under 50 characters"),
  guest_count: z
    .number()
    .int()
    .min(1, "Guest count must be at least 1")
    .max(10000, "Guest count cannot exceed 10,000")
    .optional()
    .nullable(),
  event_type: z
    .string()
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .min(1, "Description is required")
    .min(20, "Please provide at least 20 characters describing your needs")
    .max(3000, "Description must be under 3,000 characters"),
  budget_min: z
    .number()
    .int()
    .min(0, "Minimum budget must be a positive number")
    .optional()
    .nullable(),
  budget_max: z
    .number()
    .int()
    .min(0, "Maximum budget must be a positive number")
    .optional()
    .nullable(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

// -----------------------------------------------------------------------------
// Quote responses
// -----------------------------------------------------------------------------

export const quoteResponseSchema = z.object({
  message: z
    .string()
    .min(1, "Message is required")
    .min(20, "Please write at least 20 characters")
    .max(3000, "Message must be under 3,000 characters"),
  price_cents: z
    .number()
    .int("Price must be a whole number")
    .min(1, "Price is required and must be greater than 0"),
  price_note: z
    .string()
    .max(500, "Price note must be under 500 characters")
    .optional()
    .or(z.literal("")),
});

export type QuoteResponseInput = z.infer<typeof quoteResponseSchema>;

// -----------------------------------------------------------------------------
// Couple profile
// -----------------------------------------------------------------------------

export const coupleProfileSchema = z.object({
  partner1_name: z
    .string()
    .max(100, "Name must be under 100 characters")
    .optional()
    .or(z.literal("")),
  partner2_name: z
    .string()
    .max(100, "Name must be under 100 characters")
    .optional()
    .or(z.literal("")),
  wedding_date: z
    .string()
    .optional()
    .or(z.literal("")),
  wedding_city: z
    .string()
    .max(100, "City name must be under 100 characters")
    .optional()
    .or(z.literal("")),
  wedding_state: z
    .string()
    .max(50, "State must be under 50 characters")
    .optional()
    .or(z.literal("")),
  guest_count: z
    .number()
    .int()
    .min(1, "Guest count must be at least 1")
    .max(10000, "Guest count cannot exceed 10,000")
    .optional()
    .nullable(),
  wedding_type: z
    .string()
    .optional()
    .or(z.literal("")),
  total_budget_cents: z
    .number()
    .int()
    .min(0, "Budget must be a positive number")
    .optional()
    .nullable(),
});

export type CoupleProfileInput = z.infer<typeof coupleProfileSchema>;

// -----------------------------------------------------------------------------
// Budget items
// -----------------------------------------------------------------------------

export const budgetItemSchema = z.object({
  item_name: z
    .string()
    .min(1, "Item name is required")
    .max(200, "Item name must be under 200 characters"),
  category_id: z
    .string()
    .uuid("Invalid category")
    .optional()
    .nullable(),
  estimated_cents: z
    .number()
    .int("Estimated amount must be a whole number")
    .min(0, "Estimated amount must be positive"),
  actual_cents: z
    .number()
    .int("Actual amount must be a whole number")
    .min(0, "Actual amount must be positive")
    .optional()
    .nullable(),
  is_paid: z.boolean().optional(),
  notes: z
    .string()
    .max(500, "Notes must be under 500 characters")
    .optional()
    .or(z.literal("")),
  vendor_id: z
    .string()
    .uuid("Invalid vendor")
    .optional()
    .nullable(),
});

export type BudgetItemInput = z.infer<typeof budgetItemSchema>;

// -----------------------------------------------------------------------------
// Contact / general
// -----------------------------------------------------------------------------

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  subject: z
    .string()
    .min(1, "Subject is required")
    .max(200, "Subject must be under 200 characters"),
  message: z
    .string()
    .min(1, "Message is required")
    .min(10, "Please write at least 10 characters")
    .max(3000, "Message must be under 3,000 characters"),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
