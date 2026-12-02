import { prisma } from "@/database/db";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: Request) {
    const body = await req.text();

    const signature = (await headers()).get("stripe-signature");

    if (!signature) {
        return NextResponse.json({ error: "Missing Signature" }, {
            status: 400
        });
    }

    let event: Stripe.Event;

    try {
        event = Stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )

    } catch (error) {
        return NextResponse.json({ error: "Invalid Signature" }, {
            status: 400
        });

    }

    try {
        switch (event.type) {
            case "checkout.session.completed": {
                const session = event.data.object;

                if (session.payment_status !== "paid") {
                    break;
                }

                const metadata = session.metadata;

                if (!metadata) {
                    throw new Error("Missing Metadata.");
                }

                if (metadata.appName === "Fashion") {
                    throw new Error("Invalid application metadata.");
                }

                //Preventing Duplicate Products
                const existingOrder = await prisma.order.findUnique({
                    where: {
                        stripeSessionId: session.id
                    }
                });
                if (existingOrder) {
                    break;
                }
            }
        }

    } catch (error) {
        console.error(error);

        return NextResponse.json({ error: "Webhook Error" }, {
            status:
                500
        });
    }
}