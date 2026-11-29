import { prisma } from "@/database/db";
import { getCurrentUser } from "../auth/getCurrentUser";



interface CreateStripeCheckoutSessionInput {

    shippingAddress: {
        firstName: string;
        lastName: string;
        phone: string;
        street: string;
        city: string;
        state: string;
        country: string;
    };

    cartItems: {
        productId: string;
        quantity: number;
        size: string;
        color: string;
    }[];
}

export async function createStripeCheckoutSession
    (data: CreateStripeCheckoutSessionInput) {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser) {
            return {
                success: false,
                message: "Please Login First.",
            };
        }

        if (data.cartItems.length === 0) {
            return {
                success: false,
                message: "Your Cart is Empty!",
            };
        }

        const productIds = [...new Set(data.cartItems.map((item => item.productId)))];

        const products = await prisma.product.findMany({
            where: {
                id: {
                    in: productIds
                },
            },
        });

        if (products.length !== productIds.length) {
            throw new Error("One or More Products No Longer Exists.");
        }

        let subtotal = 0;

        const lineItems = data.cartItems.map((item) => {
            const product = products.find((p) => p.id === item.productId);

            if (!product) {
                throw new Error("Product Not Found.");
            }

            if (product.stock < item.quantity) {
                throw new Error(`${product.name} is out of stock.`);
            }

            const price = Number(product.price);

            subtotal += price * item.quantity;

            return {
                quantity: item.quantity,
                price_data: {
                    currency: "usd",
                    unit_amount: Math.round(price * 100)
                }
            }

        })
    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "Unable to Create Stripe Checkout Session.",
        };

    }

}