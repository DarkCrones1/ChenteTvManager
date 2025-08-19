import { useEffect, useState } from "react";
import { getData } from "../utils/getData";
import type { PlatformresponseDto } from "../interfaces/Interface";
import { Link } from "react-router-dom";
import ModalDelete from "../components/ModalDelete";
import ModalBaseCatalogCreate from "../components/ModalBaseCatalogCreate";


const PlatformPage = () => {
    const [platform, setPlatform] = useState<PlatformresponseDto[]>([]);
    const [loading, setLoading] = useState(true);

    const [isOpen, setIsOpen] = useState(false);
    const [platformtoDelete, setPlatformtoDelete] = useState<{ id: number; name: string } | null>(null);

    const openModal = (item: { id: number; name: string }) => {
        setPlatformtoDelete(item);
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
        setPlatformtoDelete(null);
    };

    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const openCreateModal = () => setIsCreateOpen(true);
    const closeCreateModal = () => setIsCreateOpen(false);



    useEffect(() => {
        const fetchPlatforms = async () => {
            try {
                const data = await getData<PlatformresponseDto[]>(
                    "platform"
                );
                setPlatform(data);
            } catch (error) {
                console.error("Error al cargar clientes:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPlatforms();
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando plataformas...</p>;
    }

    return (
        <div className="min-h-154 w-full bg-gray-900 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-semibold text-white">Plataformas</h2>
                    <p className="text-sm text-gray-400">
                        Lista de todas las plataformas registrados en el sistema.
                    </p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600"
                >
                    Agregar plataforma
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
                                Descripción
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Estado
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Acciones
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700 bg-gray-900">
                        {platform.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-6 py-4 text-center text-gray-400"
                                >
                                    No hay clientes registrados
                                </td>
                            </tr>
                        ) : (
                            platform.map((p) => (
                                <tr key={p.Id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                        {p.Name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {p.Description ?? p.Description ?? "—"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {p.Status ?? p.Status ?? "—"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex space-x-3">
                                            <button className="text-indigo-400 hover:text-indigo-300">✏</button>
                                            <Link to={`/platform/${p.Id}`} key={p.Id} className="text-indigo-400 hover:text-indigo-300">🔍</Link>
                                            <button
                                                onClick={() => openModal({ id: p.Id, name: p.Name })}
                                                className="text-indigo-400 hover:text-indigo-300 mr-2"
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
            {isOpen && platformtoDelete && (
                <ModalDelete
                    isOpen={isOpen}
                    closeModal={closeModal}
                    item={platformtoDelete}
                    entity="platform"
                    onDeleteSuccess={() => {
                        getData<PlatformresponseDto[]>("platform").then(setPlatform);
                        closeModal();
                    }}
                />
            )}
            {isCreateOpen && (
                <ModalBaseCatalogCreate
                    entity="platform"
                    onSubmitSuccess={() => {
                        // recargar lista
                        getData<PlatformresponseDto[]>("platform").then(setPlatform);
                        closeCreateModal();
                    }}
                    onClose={closeCreateModal}
                />
            )}

        </div>

    );
};

export default PlatformPage;
