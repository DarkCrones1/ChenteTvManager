import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { PlatformResponseDto, ServiceCreateRequestDto, ServiceQueryFilter, ServiceResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";
import { UpdateData } from "../utils/updateData";


interface AddDataProps {
    onSubmitSuccess: () => void;
    id: string;
    entity: string;
    onClose: () => void;
}

export default function ModalUpdateService({ onSubmitSuccess, entity, id, onClose }: AddDataProps) {
    const [service, setService] = useState<ServiceResponseDto>();
    const [loading, setLoading] = useState(true);
    const [platform, setPlatform] = useState<PlatformResponseDto[]>([]);

    const [formData, setFormData] = useState<ServiceCreateRequestDto>({
        Name: "",
        Description: "",
        TVCount: 0,
        MonthlyPrice: 0,
        PlatformId: 1,
    })

    const filters: ServiceQueryFilter = {
        Id: parseInt(id),
        Name: "",
        Description: "",
        PlatformId: undefined,
        MonthlyPrice: undefined,
        TVCount: undefined,
        IsDeleted: undefined,
        PageNumber: 1,
        PageSize: undefined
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
                const data = await getData<ServiceResponseDto[]>(entity, queryFilters);

                if (data.length > 0) {
                    setService(data[0]);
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
        if (service) {
            setFormData({
                Name: service.Name,
                Description: service.Description,
                TVCount: service.TVCount,
                MonthlyPrice: service.MonthlyPrice,
                PlatformId: service.PlatformId,
            });
        }
    }, [service]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleChangeSelect = (e: ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: parseInt(value, 10),
        }));
    };

    useEffect(() => {
        const fetchPlatforms = async () => {
            try {
                const data = await getData<PlatformResponseDto[]>(
                    "platform"
                );
                setPlatform(data);
            } catch (error) {
                console.error("Error al cargar clientes:", error);
            }
        };

        fetchPlatforms();
    }, []);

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
                <h2 className="text-lg font-semibold mb-4">Editar Paquete</h2>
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
                    <select
                        id="optionsTv"
                        name="TVCount"
                        onChange={handleChangeSelect}
                        value={formData.TVCount}
                        className="w-full border px-3 py-2 rounded-md"
                    >
                        <option value={0} disabled>Selecciona cantidad de TVs</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                    </select>
                    <input
                        type="text"
                        name="MonthlyPrice"
                        value={formData.MonthlyPrice}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || Number(value) >= 0) {
                                handleChange(e);
                            }
                        }}
                        placeholder="Precio Mensual"
                        className="w-full border px-3 py-2 rounded-md"
                        onFocus={(e) => {
                            if (e.target.value === "0") {
                                e.target.value = "";
                            }
                        }
                        }
                        min={0}
                    />
                    <select
                        name="PlatformId"
                        onChange={handleChangeSelect}
                        className="w-full border px-3 py-2 rounded-md"
                    >
                        <option disabled>Selecciona una plataforma</option>
                        {platform.map((p) => (
                            <option key={p.Id} value={p.Id}>{p.Name}</option>
                        ))}
                    </select>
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
    )

}