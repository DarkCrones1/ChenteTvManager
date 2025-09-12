import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDataDetail } from "../utils/getDataDetail";
import type { BillingResponseDto, ClientDetailResponseDto, PaymentResponseDto, SubscriptionResponseDto } from "../interfaces/Interface";
import NotFoundPage from "./notFound";
import ModalCreateClientPay from "../components/MoldalCreateClientPay";

const ClientDetailPage = () => {
    const params = useParams<{ id: string }>();
    const [client, setClient] = useState<ClientDetailResponseDto | null>(null);
    const [loading, setLoading] = useState(true);

    const [billing, setBilling] = useState<BillingResponseDto[] | null>([]);
    const [payment, setPayment] = useState<PaymentResponseDto[] | null>([]);
    const [subscriptions, setSubscriptions] = useState<SubscriptionResponseDto[] | null>([]);

    const [activeTab, setActiveTab] = useState("billing");

    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [itemPayment, setItemPayment] = useState<{ billId: number; clientId: number } | null>(null);

    const openPaymentModal = (item: { billId: number, clientId: number }) => {
        setItemPayment(item);
        setIsPaymentOpen(true);
    }

    const closePaymentModal = () => {

        setIsPaymentOpen(false);
        setItemPayment(null);
    }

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
                setBilling(data.Billing);
                setPayment(data.Payment)
                setSubscriptions(data.Subscription)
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
                                <strong>Meses Servicio:</strong>{" "}
                                <strong className="text-indigo-400">
                                    {subscriptions && subscriptions.length > 0 ? subscriptions[0].MonthInArrow : "-"}
                                </strong>
                            </p>
                            <p className="text-white">
                                <strong>Teléfono:</strong>{" "}
                                <strong className="text-indigo-400">{client.CellPhone}</strong>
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
                            Suscripción
                        </button>
                    </li>
                </ul>

                {/* Contenido scrollable */}
                <div className="flex-1 border-t border-gray-200 dark:border-gray-600 overflow-y-auto">
                    <div
                        className={`${activeTab === "billing" ? "block" : "hidden"
                            } p-4 md:p-8`}
                    >
                        <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                            <div className="h-full overflow-y-auto">
                                <table className="w-full table-fixed divide-y divide-gray-700">
                                    <colgroup>
                                        <col className="w-[25%]" />
                                        <col className="w-[5%]" />
                                        <col className="w-[7%]" />
                                        <col className="w-[5%]" />
                                        <col className="w-[14%]" />
                                        <col className="w-[14%]" />
                                        <col className="w-[12%]" />
                                        <col className="w-[18%]" />
                                    </colgroup>

                                    {/* Header con filtros */}
                                    <thead className="bg-gray-800 sticky top-0 z-10">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Código
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Monto
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Pendiente

                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Total

                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Fecha Recibo
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Fecha Límite
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Estado
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Opciones
                                            </th>
                                        </tr>
                                    </thead>

                                    {/* Body */}
                                    <tbody className="bg-gray-900 divide-y divide-gray-800">
                                        {billing?.length === 0 ? (
                                            <tr>
                                                <td colSpan={8} className="px-6 py-4 text-center text-gray-400">
                                                    No hay Recibos registrados.
                                                </td>
                                            </tr>
                                        ) : (
                                            billing?.map((b) => (
                                                <tr key={b.Id}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {b.Code}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {b.Amount}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {b.OutstandingBalance ?? 0}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {b.Total}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {new Date(b.BillingDate).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {new Date(b.DueDate).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {b.StatusName}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                        <div className="flex items-center gap-3">
                                                            {b.Total > 0 &&
                                                                b.Status !== 4 &&
                                                                b.Status !== 5 &&
                                                                new Date() >= new Date(b.BillingDate) &&
                                                                new Date() <= new Date(b.DueDate) && (
                                                                    <button
                                                                        onClick={() => openPaymentModal({ billId: b.Id, clientId: client.Id })}
                                                                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600"
                                                                    >
                                                                        Realizar Pago
                                                                    </button>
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
                    </div>

                    {isPaymentOpen && itemPayment && (
                        <ModalCreateClientPay
                            entity="payment"
                            item={itemPayment}
                            onSubmitSuccess={() => {
                                getDataDetail<ClientDetailResponseDto>("client", `${client.Id}`).then((updatedClient) => {
                                    setClient(updatedClient);
                                    setBilling(updatedClient.Billing);
                                    setPayment(updatedClient.Payment);
                                    setSubscriptions(updatedClient.Subscription);
                                });
                                closePaymentModal();
                            }}
                            onClose={closePaymentModal}
                        />
                    )}

                    <div
                        className={`${activeTab === "payment" ? "block" : "hidden"
                            } p-4 md:p-8`}
                    >

                        <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                            <div className="h-full overflow-y-auto">
                                <table className="w-full table-fixed divide-y divide-gray-700">
                                    {/* Opcional: fija anchos para evitar brincos */}
                                    <colgroup>
                                        <col className="w-[25%]" />
                                        <col className="w-[25%]" />
                                        <col className="w-[25%]" />
                                        <col className="w-[25%]" />
                                    </colgroup>

                                    <thead className="bg-gray-800 sticky top-0 z-10">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Codigo
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Recibo
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Monto Recibido
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                Fecha Pago
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="bg-gray-900 divide-y divide-gray-800">
                                        {payment?.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                                                    No hay pagos registrados
                                                </td>
                                            </tr>
                                        ) : (
                                            payment?.map((p) => (
                                                <tr key={p.Id}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {p.Code}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {p.BillingCode}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {p.Amount}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                        {new Date(p.PaymentDate).toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 border-t border-gray-200 dark:border-gray-600 overflow-y-auto">
                        {client?.Subscription.map((subscription) => (
                            <div
                                className={`${activeTab === "subscription" ? "block" : "hidden"
                                    } p-4 md:p-8`}
                                key={subscription?.Id}
                            >
                                <div className="grid max-w-screen-xl grid-cols-2 gap-4 mx-auto sm:grid-cols-3 xl:grid-cols-6">
                                    <div
                                        className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                    >
                                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Codigo
                                        </p>
                                        <p className="text-base text-gray-900 dark:text-white">
                                            {subscription.Code}
                                        </p>
                                    </div>
                                    <div
                                        className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                    >
                                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Servicio
                                        </p>
                                        <p className="text-base text-gray-900 dark:text-white">
                                            {subscription.ServiceName}
                                        </p>
                                    </div>
                                    <div
                                        className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                    >
                                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Fecha de Inicio
                                        </p>
                                        <p className="text-base text-gray-900 dark:text-white">
                                            {new Date(subscription.StartDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div
                                        className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                    >
                                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Fecha de Corte
                                        </p>
                                        <p className="text-base text-gray-900 dark:text-white">
                                            {new Date(subscription.EndDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div
                                        className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                    >
                                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Estado de la Suscripción
                                        </p>
                                        <p className="text-base text-gray-900 dark:text-white">
                                            {subscription.IsCanceled ? "Inactiva 🔴" : "Activa 🟢"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );

};

export default ClientDetailPage;
