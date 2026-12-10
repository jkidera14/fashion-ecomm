import { OrderStatus } from "@/generated/prisma/enums";
import { success } from "zod";

interface UpdateOrderStatusProps {
    orderId: number,
    status: OrderStatus
}

export async function updateOrderStatus({ orderId, status }: UpdateOrderStatusProps) {
    try {

    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "Unable to update order status.",
        };

    }
}