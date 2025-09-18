import API_URL from "./Api";


export async function deleteData(
    Id: number,
    entity: string
): Promise<boolean> {

    try {
        const response = await fetch(`${API_URL}${entity}/${Id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                // Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error("Error al enviar datos");
        return true;
    } catch (error) {
        console.error("Error al enviar datos:", error);
        return false; // Retornar false si ocurre un error
    }
}