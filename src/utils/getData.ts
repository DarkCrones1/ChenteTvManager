import type { APIResponse } from "../interfaces/Interface";

export const getData = async <T>(entity: string): Promise<T> => {
    try {
        const url = import.meta.env.VITE_API_TEST_URL;
        const response = await fetch(`${url}${entity}`);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: APIResponse<T> = await response.json();
        return data.Data;
    } catch (error) {
        console.error("Error al obtener datos:", error);
        throw error; // Mejor lanzar el error para manejarlo fuera
    }
};