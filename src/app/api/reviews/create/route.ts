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

    const { data, error } = await supabase
      .from("reviews")
      .insert({
        vendor_id: body.vendor_id,
        author_id: user.id,
        overall_rating: body.overall_rating,
        quality_rating: body.quality_rating,
        value_rating: body.value_rating,
        communication_rating: body.communication_rating,
        title: body.title,
        body: body.body,
        wedding_date: body.wedding_date,
        wedding_city: body.wedding_city,
        wedding_type: body.wedding_type,
        amount_paid_cents: body.amount_paid_cents,
        status: "approved", // Auto-approve for MVP; switch to 'pending' for moderation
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
