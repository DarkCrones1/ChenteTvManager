import { useEffect, useState } from "react";
import type { ServiceQueryFilter, ServiceResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";
import ModalCreateService from "../components/ModalCreateService";
import ModalDelete from "../components/ModalDelete";
import { Link } from "react-router-dom";
import ModalUpdateService from "../components/ModalUpdateService";

const ServicePage = () => {
    const [service, setService] = useState<ServiceResponseDto[]>([]);
    const [loading, setLoading] = useState(true);

    const [isOpen, setIsOpen] = useState(false);
    const [servicetoDelete, setServicetoDelete] = useState<{ id: number; name: string } | null>(null);

    const openModal = (item: { id: number; name: string }) => {
        setServicetoDelete(item);
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
        setServicetoDelete(null);
    };

    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const openCreateModal = () => setIsCreateOpen(true);
    const closeCreateModal = () => setIsCreateOpen(false);

    const [isEditeOpen, setIsEditeOpen] = useState(false);
    const [idEdit, setIdEdit] = useState<string>("");

    const openEditeModal = (id: { id: number }) => {
        setIsEditeOpen(true);
        setIdEdit(id.id.toString());
    };
    const closeEditeModal = () => setIsEditeOpen(false);

    const filters: ServiceQueryFilter = {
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
        const fetchServices = async () => {
            try {
                const queryFilters = Object.entries(filters).reduce((acc, [key, value]) => {
                    if (value !== undefined && value !== null) {
                        acc[key] = value;
                    }
                    return acc;
                }, {} as Record<string, string | number | boolean>);
                const data = await getData<ServiceResponseDto[]>(
                    "service", queryFilters
                );
                setService(data);
            } catch (error) {
                console.error("Error al cargar servicios:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando servicios...</p>;
    }


    return (
        <div className="h-[calc(100vh-120px)] w-full bg-gray-900 p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-semibold text-white">Paquetes</h2>
                    <p className="text-sm text-gray-400">
                        Lista de todos los Paquetes registrados en el sistema.
                    </p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600"
                >
                    Agregar Paquete
                </button>
            </div>

            {/* Tabla con header sticky y body scrolleable */}
            <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                <div className="h-full overflow-y-auto">
                    <table className="w-full table-fixed divide-y divide-gray-700">
                        {/* Opcional: definir anchos de columnas */}
                        <colgroup>
                            <col className="w-[18%]" />
                            <col className="w-[22%]" />
                            <col className="w-[10%]" />
                            <col className="w-[15%]" />
                            <col className="w-[15%]" />
                            <col className="w-[10%]" />
                            <col className="w-[10%]" />
                        </colgroup>

                        <thead className="bg-gray-800 sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Nombre
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Descripción
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    # TVs
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Costo Mensual
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Plataforma
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Estado
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>

                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                            {service.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-4 text-center text-gray-400">
                                        No hay Paquetes registrados.
                                    </td>
                                </tr>
                            ) : (
                                service.map((s) => (
                                    <tr key={s.Id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.Name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-normal break-words text-sm text-gray-300">
                                            {s.Description ?? "—"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.TVCount}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.MonthlyPrice}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {s.PlatformName ?? "—"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {s.IsActive ? "Activo 🟢" : "Inactivo 🔴"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    className="text-indigo-400 hover:text-indigo-300 cursor-pointer"
                                                    onClick={() => openEditeModal({ id: s.Id })}
                                                >
                                                    ✏
                                                </button>
                                                <Link
                                                    to={`/service/${s.Id}`}
                                                    className="text-indigo-400 hover:text-indigo-300"
                                                >
                                                    🔍
                                                </Link>
                                                <button
                                                    onClick={() => openModal({ id: s.Id, name: s.Name })}
                                                    className="text-indigo-400 hover:text-indigo-300 cursor-pointer"                                                >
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

            {isCreateOpen && (
                <ModalCreateService
                    entity="service"
                    onSubmitSuccess={() => {
                        getData<ServiceResponseDto[]>("service").then(setService);
                        closeCreateModal();
                    }}
                    onClose={closeCreateModal}
                />
            )}

            {isEditeOpen && (
                <ModalUpdateService
                    id={idEdit}
                    entity="service"
                    onSubmitSuccess={() => {
                        getData<ServiceResponseDto[]>("service").then(setService);
                        closeEditeModal();
                    }}
                    onClose={closeEditeModal}
                />
            )}

            {isOpen && servicetoDelete && (
                <ModalDelete
                    isOpen={isOpen}
                    closeModal={closeModal}
                    item={servicetoDelete}
                    entity="service"
                    onDeleteSuccess={() => {
                        getData<ServiceResponseDto[]>("service").then(setService);
                        closeModal();
                    }}
                />
            )}


        </div>
    );

};

export default ServicePage;
