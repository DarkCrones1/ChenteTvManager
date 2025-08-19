import type { APIResponse } from "../interfaces/Interface";

export const getDataDetail = async <T>(entity: string, id: string): Promise<T> => {
    try {
        const url = import.meta.env.VITE_API_TEST_URL;
        const response = await fetch(`${url}${entity}/${id}`);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: APIResponse<T> = await response.json();

        return data.Data;
    } catch (error) {
        console.error("Error al obtener datos:", error);
        throw error; // Mejor lanzar el error para manejarlo fuera
    }
}