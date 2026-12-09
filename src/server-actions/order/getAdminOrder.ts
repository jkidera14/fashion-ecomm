import { prisma } from "@/database/db";
import { requireAdmin } from "../auth/require-admin";
import { PaymentStatus } from "@/generated/prisma/enums";

export async function getAdminOrder(orderId: number) {
    try {
        await requireAdmin();

        const order = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        phone: true,

                    }
                },
                address: true,

                items: {
                    include: {
                        product: {
                            include: {
                                images: {
                                    take: 1
                                }
                            }
                        }
                    }
                }
            }
        });

        if (!order) {
            return null;
        }

        return {
            id: order.id,
            orderNumber: order.orderNumber,

            createdAt: order.createdAt,
            status: order.status,

            paymentMethod: order.paymentMethod,
            PaymentStatus: order.paymentStatus,

            subtotal: Number(order.subtotal),
            shipping: Number(order.shipping),
            tax: Number(order.tax),
            total: Number(order.total),
        }

    } catch (error) {
        console.error(error);

        return null;

    }
}