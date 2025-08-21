import { useEffect, useState } from "react";
import { getData } from "../utils/getData";
import type { ClientResponseDto } from "../interfaces/Interface";
import { Link } from "react-router-dom";
import ModalDelete from "../components/ModalDelete";

const ClientPage = () => {
    const [clients, setClients] = useState<ClientResponseDto[]>([]);
    const [loading, setLoading] = useState(true);

    const [isOpen, setIsOpen] = useState(false);
    const [clienttoDelete, setclienttoDelete] = useState<{ id: number; name: string } | null>(null);


    const openModal = (item: { id: number; name: string }) => {
        setclienttoDelete(item);
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
        setclienttoDelete(null);
    };


    useEffect(() => {
        const fetClients = async () => {
            try {
                const data = await getData<ClientResponseDto[]>(
                    "client"
                );
                setClients(data);
            } catch (error) {
                console.error("Error al cargar clientes:", error);
            } finally {
                setLoading(false);
            }
        };

        fetClients();
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando clientes...</p>;
    }

    return (
        <div className="h-[calc(100vh-120px)] w-full bg-gray-900 p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-semibold text-white">Clientes</h2>
                    <p className="text-sm text-gray-400">
                        Lista de todos los clientes registrados en el sistema.
                    </p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600">
                    Agregar cliente
                </button>
            </div>

            {/* Tabla con header sticky y body scrollable */}
            <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                <div className="h-full overflow-y-auto">
                    <table className="w-full table-fixed divide-y divide-gray-700">
                        {/* Opcional: fija anchos para evitar brincos */}
                        <colgroup>
                            <col className="w-[32%]" />
                            <col className="w-[20%]" />
                            <col className="w-[14%]" />
                            <col className="w-[20%]" />
                            <col className="w-[14%]" />
                        </colgroup>

                        <thead className="bg-gray-800 sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Nombre
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Teléfono
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Estado
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Último Recibo
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>

                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                            {clients.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                                        No hay clientes registrados
                                    </td>
                                </tr>
                            ) : (
                                clients.map((c) => (
                                    <tr key={c.Id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {c.FullName ?? `${c.FirstName} ${c.LastName}`}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {c.CellPhone ?? c.Phone ?? "—"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {c.IsActive ? "Activo" : "Inactivo"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {c.LastBillingStatusName ? c.LastBillingStatusName : "Sin recibo"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-3">
                                                <button className="text-indigo-400 hover:text-indigo-300">✏</button>
                                                <Link to={`/client/${c.Id}`} className="text-indigo-400 hover:text-indigo-300">🔍</Link>
                                                <button
                                                    onClick={() => openModal({ id: c.Id, name: c.FirstName })}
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

            {isOpen && clienttoDelete && (
                <ModalDelete
                    isOpen={isOpen}
                    closeModal={closeModal}
                    item={clienttoDelete}
                    entity="client"
                    onDeleteSuccess={() => {
                        getData<ClientResponseDto[]>("client").then(setClients);
                        closeModal();
                    }}
                />
            )}
        </div>
    );

};

export default ClientPage;
