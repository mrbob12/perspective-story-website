import { NextResponse } from 'next/server';
import { createAdminClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, date, location, eventType, message, honeypot } = body;

    // 1. Bot prevention via honeypot
    if (honeypot) {
      return NextResponse.json({ success: true }); // Silently drop spam submissions
    }

    // 2. Validation
    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { error: 'Name and phone number are required.' },
        { status: 400 }
      );
    }

    // 3. Persist to Supabase if configured
    try {
      const cookieStore = await cookies();
      const supabaseAdmin = createAdminClient(cookieStore);

      const { data, error } = await supabaseAdmin
        .from('inquiries')
        .insert({
          name: name.trim(),
          phone: phone.trim(),
          email: email?.trim() || null,
          event_date: date || null,
          location: location?.trim() || null,
          event_type: eventType || 'wedding',
          message: message?.trim() || 'No message provided',
          status: 'new',
        })
        .select()
        .single();

      if (error) {
        console.warn('Could not insert inquiry into Supabase database:', error.message);
      } else {
        console.log('Inquiry successfully recorded in Supabase:', data?.id);
      }
    } catch (dbErr) {
      console.warn('Database error while recording inquiry:', dbErr);
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! We have received your details and will get in touch shortly.",
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry. Please try again or reach out directly on WhatsApp.' },
      { status: 500 }
    );
  }
}
