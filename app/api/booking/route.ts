import { NextResponse } from "next/server";
import { bookingSchema, services } from "@/lib/schemas/booking";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
    const { success } = rateLimit(`booking:${ip}`, {
      maxTokens: 3,
      refillInterval: 60_000,
    });
    if (!success) {
      return NextResponse.json(
        { error: "Trop de demandes. Veuillez réessayer plus tard." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = bookingSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation échouée", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { service, date, time, name, email, phone, message } = result.data;
    const serviceName = services.find((s) => s.id === service)?.label ?? service;

    if (process.env.RESEND_API_KEY) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || "Cabinet Kaddour <noreply@ademkaddour.be>",
            to: [process.env.EMAIL_TO || "contact@ademkaddour.be"],
            subject: `Demande de RDV — ${name} — ${serviceName} le ${date} à ${time}`,
            html: `
              <h2>Nouvelle demande de rendez-vous</h2>
              <table style="border-collapse:collapse;width:100%">
                <tr><td style="padding:8px;font-weight:bold">Soin</td><td style="padding:8px">${serviceName}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Date</td><td style="padding:8px">${date}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Heure</td><td style="padding:8px">${time}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Nom</td><td style="padding:8px">${name}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Email</td><td style="padding:8px">${email}</td></tr>
                <tr><td style="padding:8px;font-weight:bold">Téléphone</td><td style="padding:8px">${phone}</td></tr>
                ${message ? `<tr><td style="padding:8px;font-weight:bold">Message</td><td style="padding:8px">${message.replace(/\n/g, "<br>")}</td></tr>` : ""}
              </table>
            `,
          }),
        });
        if (!res.ok) {
          console.error("[API] Resend booking email failed:", await res.text());
        }
      } catch (emailError) {
        console.error("[API] Booking email error:", emailError);
      }
    } else {
      console.log("[API] Booking request (no RESEND_API_KEY):", {
        service: serviceName,
        date,
        time,
        name,
        email,
        phone,
        message,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[API] POST /api/booking error:", error);
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 });
  }
}
