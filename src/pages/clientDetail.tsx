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
        const fetchClient = async () => {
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
        fetchClient();
    }, []);

    if (loading) {
        return <p className="text-white p-4">Cargando clientes...</p>;
    }

    if (!client) {
        return <NotFoundPage />;
    }

    return (
        <div>
            {client ? (
                <div className="bg-gray-800 p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <p className="text-white">
                            <strong>Nombre:</strong>{" "}
                            {client.FullName ?? `${client.FirstName} ${client.LastName}`}
                        </p>
                        <p className="text-white">
                            <strong>Teléfono:</strong> {client.CellPhone}
                        </p>
                        <p className="text-white">
                            <strong>Fecha de Nacimiento:</strong>{" "}
                            {new Date(client.BirthDate).toLocaleDateString()}
                        </p>
                        <p className="text-white">
                            <strong>Estado:</strong> {client.IsActive ? "Activo" : "Inactivo"}
                        </p>
                        <p className="text-white">
                            <strong>Género:</strong> {client.GenderName}
                        </p>
                        <Link
                            to={`/client`}
                            className="text-blue-500 hover:underline"
                        >
                            Atras
                        </Link>
                    </div>
                </div>

            ) : (
                <p className="text-white p-4">No se encontró el cliente.</p>
            )}
            <div className="w-full bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <ul className="hidden text-sm font-medium text-center sm:flex dark:text-gray-400" role="tablist">
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("billing")}
                            className={`inline-block w-full p-4 ${activeTab === "billing" ? "bg-gray-50 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-600"}`}
                        >
                            Recibos
                        </button>
                    </li>
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("payment")}
                            className={`inline-block w-full p-4 ${activeTab === "payment" ? "bg-gray-50 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-600"}`}
                        >
                            Pagos
                        </button>
                    </li>
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("subscription")}
                            className={`inline-block w-full p-4 ${activeTab === "subscription" ? "bg-gray-50 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-600"}`}
                        >
                            Subscripción
                        </button>
                    </li>
                </ul>

                <div className="border-t border-gray-200 dark:border-gray-600 min-h-105 max-h-screen">
                    {client?.Billing.map((billing) => (
                        <div className={`${activeTab === "billing" ? "block" : "hidden"} p-4 md:p-8`} key={billing.Id}>
                            <h1 className="grid max-w-screen-xl grid-cols-2 gap-8 p-4 mx-auto text-gray-900 sm:grid-cols-3 xl:grid-cols-6 dark:text-white sm:p-8">Recibos</h1>
                        </div>
                    ))}
                    {client?.Payment.map((payment) => (
                        <div className={`${activeTab === "payment" ? "block" : "hidden"} p-4 md:p-8`} key={payment.Id}>
                            <h1 className="grid max-w-screen-xl grid-cols-2 gap-8 p-4 mx-auto text-gray-900 sm:grid-cols-3 xl:grid-cols-6 dark:text-white sm:p-8">Pagos</h1>
                        </div>
                    ))}
                    {client?.Subscription.map((subscription) => (
                        <div className={`${activeTab === "subscription" ? "block" : "hidden"} p-4 md:p-8`} key={subscription.Id}>
                            <h1 className="grid max-w-screen-xl grid-cols-2 gap-8 p-4 mx-auto text-gray-900 sm:grid-cols-3 xl:grid-cols-6 dark:text-white sm:p-8">Subscripción</h1>
                        </div>
                    ))}
                </div>
            </div>

            {/* FACTURACIÓN */}
            {/* <div className="mt-6 bg-gray-800 rounded-lg">
                <button
                    onClick={() => setShowBilling(!showBilling)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center bg-gray-700 hover:bg-gray-600 text-white font-semibold"
                >
                    Detalles de Facturación
                    <span>{showBilling ? "▲" : "▼"}</span>
                </button>
                {showBilling && (
                    <div className="p-6">
                        {client?.Billing && client.Billing.length > 0 ? (
                            client.Billing.map((billing) => (
                                <div key={billing.Id} className="mb-4 border-b border-gray-700 pb-2">
                                    <p className="text-white mb-2">
                                        <strong>Código:</strong> {billing.Code}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Monto:</strong> {billing.Amount}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Fecha de Facturación:</strong>{" "}
                                        {new Date(billing.BillingDate).toLocaleDateString()}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Saldo Pendiente:</strong>{" "}
                                        {billing.Outstandingbalance ?? 0}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Total:</strong> {billing.Total}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Fecha de Vencimiento:</strong>{" "}
                                        {new Date(billing.DueDate).toLocaleDateString()}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Estado:</strong> {billing.StatusName}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-white">No hay facturas disponibles.</p>
                        )}
                    </div>
                )}
            </div> */}

            {/* SUSCRIPCIÓN */}
            {/* <div className="mt-6 bg-gray-800 rounded-lg">
                <button
                    onClick={() => setShowSubscription(!showSubscription)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center bg-gray-700 hover:bg-gray-600 text-white font-semibold"
                >
                    Detalles de la Suscripción
                    <span>{showSubscription ? "▲" : "▼"}</span>
                </button>
                {showSubscription && (
                    <div className="p-6">
                        {client?.Subscription && client.Subscription.length > 0 ? (
                            client.Subscription.map((subscription) => (
                                <div key={subscription.Id} className="mb-4 border-b border-gray-700 pb-2">
                                    <p className="text-white mb-2">
                                        <strong>Código:</strong> {subscription.Code}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Cliente ID:</strong> {subscription.ClientId}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Servicio ID:</strong> {subscription.ServiceId}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-white">No hay suscripciones disponibles.</p>
                        )}
                    </div>
                )}
            </div> */}

            {/* PAGOS */}
            {/* <div className="mt-6 bg-gray-800 rounded-lg">
                <button
                    onClick={() => setShowPayment(!showPayment)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center bg-gray-700 hover:bg-gray-600 text-white font-semibold"
                >
                    Detalles de Pago
                    <span>{showPayment ? "▲" : "▼"}</span>
                </button>
                {showPayment && (
                    <div className="p-6">
                        {client?.Payment && client.Payment.length > 0 ? (
                            client.Payment.map((payment) => (
                                <div key={payment.Id} className="mb-4 border-b border-gray-700 pb-2">
                                    <p className="text-white mb-2">
                                        <strong>Codigo</strong> {payment.Code}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong># Recibo</strong> {payment.BillingCode}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Fecha de Pago:</strong>{" "}
                                        {new Date(payment.PaymentDate).toLocaleDateString()}
                                    </p>
                                    <p className="text-white mb-2">
                                        <strong>Monto:</strong> {payment.Amount}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-white">No hay pagos disponibles.</p>
                        )}
                    </div>
                )}
            </div> */}

        </div>
    );
};

export default ClientDetailPage;
