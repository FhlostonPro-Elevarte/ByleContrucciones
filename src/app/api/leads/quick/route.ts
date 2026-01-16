import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        // In a real implementation, we would validate the body with Zod
        // and insert into Supabase here.
        const formData = await request.formData();
        const email = formData.get('email');

        console.log("Lead captured:", email);

        // Mock Resend Email
        // await resend.emails.send({ ... })

        // Redirect back to home with success param
        return NextResponse.redirect(new URL('/?success=true', request.url));

    } catch (error) {
        console.error("Error processing lead:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
