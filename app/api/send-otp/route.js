import { NextResponse } from 'next/server';

// This is a simple API endpoint for sending OTP emails
// In production, integrate with SendGrid, Mailgun, or similar service

export async function POST(request) {
  try {
    const { email, otp } = await request.json();
    
    if (!email || !otp) {
      return NextResponse.json({ error: 'Missing email or OTP' }, { status: 400 });
    }
    
    // TODO: Integrate with email service
    // Example with SendGrid:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({
    //   to: email,
    //   from: 'noreply@seerial-apparel.com',
    //   subject: 'Your OTP for Seerial Apparel',
    //   text: `Your OTP is: ${otp}. Valid for 10 minutes.`,
    //   html: `<p>Your OTP is: <strong>${otp}</strong></p><p>Valid for 10 minutes.</p>`
    // });
    
    // For now, just log (in production, send real email)
    console.log(`📧 Sending OTP to ${email}: ${otp}`);
    
    return NextResponse.json({ 
      success: true,
      message: 'OTP sent successfully',
      // Remove this in production:
      demo: true,
      otp: process.env.NODE_ENV === 'development' ? otp : undefined
    });
  } catch (error) {
    console.error('Error in send-otp API:', error);
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}
