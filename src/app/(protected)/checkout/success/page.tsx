"use client"

import { getOrderByStripeSessionId } from "@/server-actions/order/getOrderBySessionId";
import { useCartStore } from "@/store/cart-store";
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function SuccessPage() {

    const router = useRouter();
    const searchParams = useSearchParams();
    const { clearCart } = useCartStore();
    const [timedOut, setTimedOut] = useState(false);

    useEffect(() => {
        const session_id = searchParams.get("session_id");

        if (!session_id) {
            router.replace("/");
            return;
        }

        let attempts = 0;

        const interval = setInterval(async () => {
            attempts++

            //Fetch the Order by the Session Id
            const order = await getOrderByStripeSessionId(session_id);

            if (order) {
                clearInterval(interval);

                toast.success("Order placed successfully.");
                clearCart();
                router.replace(`/account/orders/${order.orderNumber}`);
                return;
            }

            if (attempts >= 10) {
                clearInterval(interval);
                setTimedOut(true);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [router, searchParams, clearCart])

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-6">
            <div className="max-w-lg rounded-2xl border border-border p-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center
                justify-center rounded-full bg-primary/10">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary
                    border-t-transparent"/>
                </div>

                <h2 className="mt-6 text-3xl font-bold">
                    Finalizing Your Order
                </h2>

                <p className="mt-4 text-muted-foreground">
                    Your payment was successful. Please wait while we
                    confirm your order.
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                    You&apos;ll be redirected automatically.
                </p>
            </div>
        </div>
    )
}
