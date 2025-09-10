import type { APIResponse } from "../interfaces/Interface";

export const getData = async <T>(
    entity: string,
    filters?: Record<string, string | number | boolean>
): Promise<T> => {
    try {
        const url = import.meta.env.VITE_API_TEST_URL;

        // Convierte el objeto de filtros en query params
        const params = filters ? new URLSearchParams(
            Object.entries(filters).reduce((acc, [key, value]) => {
                if (value !== undefined && value !== null) {
                    acc[key] = String(value);
                }
                return acc;
            }, {} as Record<string, string>)
        ).toString() : "";

        const fullUrl = params ? `${url}${entity}?${params}` : `${url}${entity}`;
        const response = await fetch(fullUrl);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: APIResponse<T> = await response.json();
        
        return data.Data;
    } catch (error) {
        console.error("Error al obtener datos:", error);
        throw error;
    }
};
