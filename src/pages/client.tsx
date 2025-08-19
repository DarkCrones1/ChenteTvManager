import { useEffect, useState } from "react";
import { getData } from "../hooks/getData";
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
                    "Client"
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
        <div className="min-h-154 w-full bg-gray-900 p-6 flex flex-col">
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

            <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                <table className="w-full h-full divide-y divide-gray-700">
                    <thead className="bg-gray-800">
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
                                Ultimo Recibo
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Acciones
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700 bg-gray-900">
                        {clients.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-6 py-4 text-center text-gray-400"
                                >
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
                                        <div className="flex space-x-3">
                                            <button className="text-indigo-400 hover:text-indigo-300">✏</button>
                                            <Link to={`/platform/${c.Id}`} key={c.Id} className="text-indigo-400 hover:text-indigo-300">🔍</Link>
                                            <button
                                                onClick={() => openModal({ id: c.Id, name: c.FirstName })}
                                                className="text-indigo-400 hover:text-indigo-300 mr-2"
                                            >
                                                🗑
                                            </button>
                                            {isOpen && clienttoDelete && (
                                                <ModalDelete
                                                    isOpen={isOpen}
                                                    closeModal={closeModal}
                                                    item={clienttoDelete}
                                                    entity="client"
                                                />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>

    );
};

export default ClientPage;
