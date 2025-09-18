import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { ClientCreateRequestDto, ClientQueryFilter, ClientResponseDto, ServiceResponseDto, SubscriptionCreateRequestDto, SubscriptionResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";
import { UpdateData } from "../utils/updateData";


interface AddDataProps {
    onSubmitSuccess: () => void;
    id: string;
    entity: string;
    onClose: () => void;
}

export default function ModalUpdateClient({ onSubmitSuccess, entity, id, onClose }: AddDataProps) {
    const [client, setClient] = useState<ClientResponseDto>();
    const [loading, setLoading] = useState(true);
    const [subscription, setSubscription] = useState<SubscriptionResponseDto[]>([]);
    const [service, setService] = useState<ServiceResponseDto[]>([]);

    const [formData, setFormData] = useState<ClientCreateRequestDto & SubscriptionCreateRequestDto>({
        FirstName: "",
        LastName: "",
        CellPhone: "",
        Gender: 0,
        ClientId: id ? parseInt(id) : 1,
        ServiceId: 1,
    });

    const filters: ClientQueryFilter = {
        Id: parseInt(id),
        FirstName: "",
        LastName: "",
        CellPhone: "",
        Gender: undefined,
        IsDeleted: undefined,
        LastBillingStatus: undefined,
        PageNumber: 1,
        PageSize: undefined
    }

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
                const data = await getData<ClientResponseDto[]>(entity, queryFilters);

                if (data.length > 0) {
                    setClient(data[0]);
                }
                const subsData = await getData<SubscriptionResponseDto[]>("subscription", { ClientId: parseInt(id) });
                if (subsData.length > 0) {
                    setSubscription(subsData);
                }
            } catch (error) {
                console.error("Error al cargar plataforma:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (client) {
            setFormData(prev => ({
                ...prev,
                FirstName: client.FirstName,
                LastName: client.LastName,
                CellPhone: client.CellPhone,
                Gender: client.Gender ?? prev.Gender,
                ClientId: prev.ClientId ?? prev.ClientId,
                ServiceId: prev.ServiceId
            }));
        }
    }, [client]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "Gender" || name === "ServiceId" ? Number(value) : value,
        }));
    };

    useEffect(() => {
        const fetchService = async () => {
            try {
                const data = await getData<ServiceResponseDto[]>(
                    "service"
                );
                setService(data);
            } catch (error) {
                console.error("Error al cargar clientes:", error);
            }
        };

        fetchService();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await UpdateData(formData, entity, parseInt(id));

            await UpdateData(formData, "subscription", subscription[0].Id);
            console.log("Cliente y suscripción actualizados:", formData);

            onSubmitSuccess();
        } catch (error) {
            console.error("Error creando cliente o suscripción:", error);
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
                <h2 className="text-lg font-semibold mb-4">Editar Datos y Suscripción del Cliente</h2>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        name="FirstName"
                        placeholder="Nombre"
                        value={formData.FirstName}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                    <input
                        type="text"
                        name="LastName"
                        placeholder="Apellido"
                        value={formData.LastName}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                    <input
                        type="tel"
                        name="CellPhone"
                        placeholder="Teléfono"
                        value={formData.CellPhone}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                    <select
                        name="Gender"
                        value={formData.Gender}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    >
                        <option value={0}>Elegir género</option>
                        <option value={1}>Masculino</option>
                        <option value={2}>Femenino</option>
                        <option value={3}>Otro</option>
                    </select>

                    <select
                        name="ServiceId"
                        value={formData.ServiceId}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                        required
                    >
                        <option value={0}>Seleccionar Paquete</option>
                        {service.map((s) => (
                            <option key={s.Id} value={s.Id}>
                                {s.Name}
                            </option>
                        ))}
                    </select>

                    <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded">
                        Editar Cliente
                    </button>
                    <button type="button" onClick={onClose} className="w-full py-2 bg-gray-300 rounded">
                        Cancelar
                    </button>
                </form>
            </div>
        </div>
    );
}