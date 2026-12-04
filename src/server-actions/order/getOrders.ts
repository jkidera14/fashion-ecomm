import { getCurrentUser } from "../auth/getCurrentUser";

export async function getOrders() {
    try {
        const currentUser = await getCurrentUser();

        if (!currentUser) {

        }

    } catch (error) {
        console.error(error);

        return [];
    }
}