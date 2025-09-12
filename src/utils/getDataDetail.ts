import type { APIResponse } from "../interfaces/Interface";
import API_URL from "./Api";

export const getDataDetail = async <T>(entity: string, id: string): Promise<T> => {
    try {
        const response = await fetch(`${API_URL}${entity}/${id}`);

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