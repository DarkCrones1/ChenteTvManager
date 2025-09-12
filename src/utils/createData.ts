import type { APIResponse } from "../interfaces/Interface";

// createData.ts
export const createData = async <T, E>(
    formData: T,
    entity: string
): Promise<E> => {
    try {
        const url = import.meta.env.VITE_API_TEST_URL;
        const response = await fetch(`${url}${entity}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
        });

        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: APIResponse<E> = await response.json();
        return data.Data;
    } catch (error) {
        console.error("Error al enviar datos:", error);
        throw error;
    }
};
