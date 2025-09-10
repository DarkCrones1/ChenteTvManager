// createData.ts
export const createData = async <T>(
    formData: T,
    entity: string
): Promise<void> => {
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

        console.log(`${url}${entity}`)
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
    } catch (error) {
        console.error("Error al enviar datos:", error);
        throw error;
    }
};
