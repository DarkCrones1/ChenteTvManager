import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDataDetail } from "../utils/getDataDetail";
import type { ClientDetailResponseDto } from "../interfaces/Interface";
import NotFoundPage from "./notFound";

const ClientDetailPage = () => {
    const params = useParams<{ id: string }>();
    const [client, setClient] = useState<ClientDetailResponseDto | null>(null);
    const [loading, setLoading] = useState(true);

    // Estados para secciones colapsables
    const [showBilling, setShowBilling] = useState(false);
    const [showSubscription, setShowSubscription] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [activeTab, setActiveTab] = useState("billing");

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!params.id) {
                    throw new Error("No client ID provided in route parameters.");
                }
                const data = await getDataDetail<ClientDetailResponseDto>(
                    "Client",
                    params.id
                );
                setClient(data);
                console.log("Cliente obtenido:", data);
            } catch (error) {
                console.error("Error al cargar cliente:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando clientes...</p>;
    }

    if (!client) {
        return <NotFoundPage />;
    }

    return (
        <>
            <div>
                {client ? (
                    <div className="bg-gray-800 p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <p className="text-white">
                                <strong>Nombre:</strong>{" "}
                                <strong className="text-indigo-400">
                                    {client.FullName ?? `${client.FirstName} ${client.LastName}`}
                                </strong>
                            </p>
                            <p className="text-white">
                                <strong>Teléfono:</strong>{" "}
                                <strong className="text-indigo-400">{client.CellPhone}</strong>
                            </p>
                            <p className="text-white">
                                <strong>Fecha de Nacimiento:</strong>{" "}
                                <strong className="text-indigo-400">
                                    {new Date(client.BirthDate).toLocaleDateString()}
                                </strong>
                            </p>
                            <p className="text-white">
                                <strong>Estado:</strong>{" "}
                                <strong className="text-indigo-400">
                                    {client.IsActive ? "Activo" : "Inactivo"}
                                </strong>
                            </p>
                            <p className="text-white">
                                <strong>Género:</strong>{" "}
                                <strong className="text-indigo-400">{client.GenderName}</strong>
                            </p>
                            <Link
                                to={`/client`}
                                className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-blue-400 border border-blue-400 max-w-13"
                            >
                                Atras
                            </Link>
                        </div>
                    </div>
                ) : (
                    <p className="text-white p-4">No se encontró el cliente.</p>
                )}
            </div>

            {/* Tabs section con scroll solo en contenido */}
            <div className="w-full h-[calc(100vh-256px)] bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 flex flex-col h-[70vh]">
                {/* Tabs header */}
                <ul
                    className="hidden text-sm font-medium text-center sm:flex dark:text-gray-400"
                    role="tablist"
                >
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("billing")}
                            className={`inline-block w-full p-4 ${activeTab === "billing"
                                    ? "bg-gray-50 dark:bg-gray-700"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-600"
                                }`}
                        >
                            Recibos
                        </button>
                    </li>
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("payment")}
                            className={`inline-block w-full p-4 ${activeTab === "payment"
                                    ? "bg-gray-50 dark:bg-gray-700"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-600"
                                }`}
                        >
                            Pagos
                        </button>
                    </li>
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("subscription")}
                            className={`inline-block w-full p-4 ${activeTab === "subscription"
                                    ? "bg-gray-50 dark:bg-gray-700"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-600"
                                }`}
                        >
                            Subscripción
                        </button>
                    </li>
                </ul>

                {/* Contenido scrollable */}
                <div className="flex-1 border-t border-gray-200 dark:border-gray-600 overflow-y-auto">
                    {client?.Billing.map((billing) => (
                        <div
                            className={`${activeTab === "billing" ? "block" : "hidden"
                                } p-4 md:p-8`}
                            key={billing.Id}
                        >
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                                Recibos
                            </h1>
                            {/* Aquí puedes mapear la info de billing */}
                        </div>
                    ))}

                    {client?.Payment.map((payment) => (
                        <div
                            className={`${activeTab === "payment" ? "block" : "hidden"
                                } p-4 md:p-8`}
                            key={payment.Id}
                        >
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                                Pagos
                            </h1>
                            {/* Aquí puedes mapear la info de payment */}
                        </div>
                    ))}

                    {client?.Subscription.map((subscription) => (
                        <div
                            className={`${activeTab === "subscription" ? "block" : "hidden"
                                } p-4 md:p-8`}
                            key={subscription.Id}
                        >
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                                Subscripción
                            </h1>
                            {/* Aquí puedes mapear la info de subscription */}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );

};

export default ClientDetailPage;
