import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { BaseCatalogUpdateRequestDto, PlatformQueryFilter, PlatformResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";
import { UpdateData } from "../utils/updateData";

interface AddDataProps {
    onSubmitSuccess: () => void;
    id: string;
    entity: string;
    onClose: () => void;
}

export default function ModalUpdatePlatform({ onSubmitSuccess, entity, id, onClose }: AddDataProps) {
    const [platform, setPlatform] = useState<PlatformResponseDto>();
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState<BaseCatalogUpdateRequestDto>({
        Name: "",
        Description: ""
    });

    const filters: PlatformQueryFilter = {
        Id: parseInt(id),
        Name: "",
        Description: "",
        IsDeleted: undefined,
        PageNumber: 1,
        PageSize: 15
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const queryFilters = Object.entries(filters).reduce((acc, [key, value]) => {
                    if (value !== undefined && value !== null) {
                        acc[key] = value;
                    }
                    return acc;
                }, {} as Record<string, string | number | boolean>);

                // 👈 Ojo: tu API devuelve un array, no un objeto
                const data = await getData<PlatformResponseDto[]>(entity, queryFilters);

                if (data.length > 0) {
                    setPlatform(data[0]);
                }
            } catch (error) {
                console.error("Error al cargar plataforma:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // ✅ sincroniza formData cuando cargue platform
    useEffect(() => {
        if (platform) {
            setFormData({
                Name: platform.Name,
                Description: platform.Description
            });
        }
    }, [platform]);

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
            // Aquí deberías usar tu función de update en lugar de createData
            await UpdateData(formData, entity, parseInt(id));
            onSubmitSuccess();
            console.log("Datos enviados:", formData);
        } catch (error) {
            console.error("Error:", error);
        }
    };

    if (loading) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <p>Cargando...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-lg font-semibold mb-4">Editar Plataforma</h2>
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
