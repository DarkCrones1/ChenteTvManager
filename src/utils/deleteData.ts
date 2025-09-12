import API_URL from "./Api";


export async function deleteData(
    Id: number,
    entity: string
): Promise<void> {

    try {
        const response = await fetch(`${API_URL}${entity}/${Id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                // Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error("Error al enviar datos");
    } catch (error) {
        console.error("Error al enviar datos:", error);
        throw error; // Lanzar el error para manejarlo fuera de esta función
    }
}