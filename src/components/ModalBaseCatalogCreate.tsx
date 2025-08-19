import { useState, type ChangeEvent, type FormEvent } from "react";
import type { PlatformCreateRequestDto } from "../interfaces/Interface";
import { createCatalog } from "../utils/createCatalog";

interface AddDataProps {
    onSubmitSuccess: () => void;
    entity: string;
    onClose: () => void;
}

export default function ModalBaseCatalogCreate({ onSubmitSuccess, entity, onClose }: AddDataProps) {

    const [formData, setFormData] = useState<PlatformCreateRequestDto>({
        Name: "",
        Description: ""
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await createCatalog(formData, entity);
            onSubmitSuccess();
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-lg font-semibold mb-4">Agregar Plataforma</h2>
                <form onSubmit={onSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="Name"
                        value={formData.Name}
                        onChange={handleChange}
                        placeholder="Nombre"
                        required
                        className="w-full border px-3 py-2 rounded-md"
                    />
                    <input
                        type="text"
                        name="Description"
                        value={formData.Description}
                        onChange={handleChange}
                        placeholder="Descripción"
                        className="w-full border px-3 py-2 rounded-md"
                    />
                    <div className="flex justify-end space-x-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-300 rounded-md"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-500 text-white rounded-md"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
