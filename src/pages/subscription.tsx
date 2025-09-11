import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { SubscriptionResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";

const SubscriptionPage = () => {

    const [subscription, setSubscription] = useState<SubscriptionResponseDto[]>([]);
    const [loading, setLoading] = useState(true);

    const [isOpen, setIsOpen] = useState(false);
    const [subscriptiontoDelete, setSubscriptiontoDelete] = useState<{ id: number; name: string } | null>(null);

    const openModal = (item: { id: number; name: string }) => {
        setSubscriptiontoDelete(item);
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
        setSubscriptiontoDelete(null);
    };

    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const openCreateModal = () => setIsCreateOpen(true);
    const closeCreateModal = () => setIsCreateOpen(false);

    const filters = {
        PageNumber: 1,
        PageSize: 15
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
                const data = await getData<SubscriptionResponseDto[]>("subscription", queryFilters);
                setSubscription(data)
                console.log(data)
            } catch (error) {
                console.error("Error al cargar suscripciones:", error);
            } finally {
                setLoading(false);
            }

        }
        fetchData()
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando Suscripciones...</p>;
    }


    return (
        <div className="h-[calc(100vh-120px)] w-full bg-gray-900 p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-semibold text-white">Suscripciones</h2>
                    <p className="text-sm text-gray-400">
                        Lista de todos las Suscripciones registradas en el sistema.
                    </p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600"
                >
                    Agregar Suscripcion
                </button>
            </div>

            {/* Tabla con header sticky y body scrolleable */}
            <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                <div className="h-full overflow-y-auto">
                    <table className="w-full table-fixed divide-y divide-gray-700">
                        {/* Opcional: definir anchos de columnas */}
                        <colgroup>
                            <col className="w-[18%]" />
                            <col className="w-[24%]" />
                            <col className="w-[12%]" />
                            <col className="w-[12%]" />
                            <col className="w-[12%]" />
                            <col className="w-[10%]" />
                            <col className="w-[10%]" />
                        </colgroup>

                        <thead className="bg-gray-800 sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Cliente
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Código
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Servicio
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Fecha Inicio
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Fecha Fin
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Suscripción
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>

                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                            {subscription.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-4 text-center text-gray-400">
                                        No hay Susscripciones registradas.
                                    </td>
                                </tr>
                            ) : (
                                subscription.map((s) => (
                                    <tr key={s.Id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.ClientFullName}
                                        </td>
                                        <td className="px-6 py-4 whitespace-normal break-words text-sm text-gray-300">
                                            {s.Code ?? "—"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.ServiceName}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {new Date(s.StartDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {new Date(s.EndDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {s.IsCanceled ? "Cancelada 🔴" : "Activa 🟢"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-3">
                                                <button className="text-indigo-400 hover:text-indigo-300">✏</button>
                                                <Link
                                                    to={`/subscription/${s.Id}`}
                                                    className="text-indigo-400 hover:text-indigo-300"
                                                >
                                                    🔍
                                                </Link>
                                                <button
                                                    onClick={() => openModal({ id: s.Id, name: s.ServiceName })}
                                                    className="text-indigo-400 hover:text-indigo-300"
                                                >
                                                    🗑
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

};

export default SubscriptionPage;