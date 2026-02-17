import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Get the couple profile
    const { data: couple } = await supabase
      .from("couple_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!couple) {
      // Auto-create couple profile if doesn't exist
      const { data: newCouple, error: coupleError } = await supabase
        .from("couple_profiles")
        .insert({ user_id: user.id })
        .select("id")
        .single();

      if (coupleError) {
        return NextResponse.json(
          { error: "Failed to create couple profile" },
          { status: 400 }
        );
      }

      body.couple_id = newCouple.id;
    } else {
      body.couple_id = couple.id;
    }

    // Get category ID from slug
    const { data: category } = await supabase
      .from("vendor_categories")
      .select("id")
      .eq("slug", body.category_slug)
      .single();

    if (!category) {
      return NextResponse.json(
        { error: "Invalid category" },
        { status: 400 }
      );
    }

    // Set expiry to 14 days from now
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 14);

    const { data, error } = await supabase
      .from("quote_requests")
      .insert({
        couple_id: body.couple_id,
        category_id: category.id,
        event_date: body.event_date,
        event_city: body.event_city,
        event_state: body.event_state,
        guest_count: body.guest_count,
        event_type: body.event_type,
        wedding_type: body.wedding_type,
        description: body.description,
        budget_min_cents: body.budget_min_cents,
        budget_max_cents: body.budget_max_cents,
        status: "open",
        expires_at: expiresAt.toISOString(),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
