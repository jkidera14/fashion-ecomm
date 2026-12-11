import { OrderStatus } from "@/generated/prisma/enums";
import Button from "../ui/Button";

interface OrderStatusCardProps {
    orderId: number,
    status: OrderStatus;

}

const orderStatus: OrderStatus[] = [
    OrderStatus.PENDING,
    OrderStatus.CANCELLED,
    OrderStatus.DELIVERED,
    OrderStatus.PROCESSING,
    OrderStatus.SHIPPED,
]

export default function OrderStatusCard() {
    return (
        <div className="rounded-2xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold">
                Customer Order Status
            </h2>

            <div className="mt-6">
                <label className="mb-2 block text-sm font-medium">
                    Status
                </label>

                <select className="h-12 w-full rounded-lg border border-border bg-background px-4 
                                    outline-none focus:border-primary">
                    {orderStatus.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}


                </select>
            </div>

            <Button className="mt-6 w-full">
                Update Order
            </Button>
        </div>
    )
}
