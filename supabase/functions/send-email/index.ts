import { Resend } from "npm:resend@2.0.0";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const resend = new Resend(Deno.env.get("re_9EqyDW4u_2GwKTx6ev61cvTGKxCsnb6MS")!);

Deno.serve(async (req) => {
  try {

    const body = await req.json();

    const {
      full_name,
      email,
      phone,
      service,
      requirements
    } = body;

    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["binayc.ghosh@gmail.com"],

      subject: "New Contact Form Submission",

      html: `
        <h2>New Contact Form Submission</h2>

        <p><b>Name:</b> ${full_name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Service:</b> ${service}</p>
        <p><b>Requirements:</b> ${requirements}</p>
      `
    });

    if (error) {
      return new Response(
        JSON.stringify(error),
        { status: 500 }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );

  } catch (err) {

    return new Response(
      JSON.stringify(err),
      { status: 500 }
    );

  }
});