import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { PlatformResponseDto, ServiceDetailResponseDto, SubscriptionResponseDto } from "../interfaces/Interface";
import { getDataDetail } from "../utils/getDataDetail";
import NotFoundPage from "./notFound";
import { ButtonActivateSub, ButtonCancelSub } from "../components/Buttons";

const ServiceDetailPage = () => {

    const params = useParams<{ id: string }>();
    const [service, setService] = useState<ServiceDetailResponseDto | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const [platform, setPlatform] = useState<PlatformResponseDto>();
    const [subscriptions, setSubscriptions] = useState<SubscriptionResponseDto[] | null>([]);

    const [activeTab, setActiveTab] = useState("platform");

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!params.id) {
                    throw new Error("Service ID is required");
                }
                const data = await getDataDetail<ServiceDetailResponseDto>(
                    "Service",
                    params.id
                );
                setService(data);
                setPlatform(data.Platform);
                setSubscriptions(data.Subscription);
                console.log(data)
            } catch (error) {
                console.error("Error al cargar cliente:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [])


    if (loading) {
        return <p className="text-white p-4">Cargando clientes...</p>;
    }

    if (!service) {
        return <NotFoundPage />;
    }


    return (
        <>
            <div>
                {service ? (
                    <div className="bg-gray-800 p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <p className="text-white">
                                <strong>Nombre:</strong>{" "}
                                <strong className="text-indigo-400">{service.Name}</strong>
                            </p>
                            <p className="text-white">
                                <strong>Descripción:</strong>{" "}
                                <strong className="text-indigo-400">{service.Description}</strong>
                            </p>
                            <p className="text-white">
                                <strong>Precio Mensual:</strong>{" "}
                                <strong className="text-indigo-400">{service.MonthlyPrice}</strong>
                            </p>
                            <p className="text-white">
                                <strong>Dispositivos:</strong>{" "}
                                <strong className="text-indigo-400">{service.TVCount}</strong>
                            </p>
                            <p className="text-white">
                                <strong>Estado:</strong>{" "}
                                <strong className="text-indigo-400">{service.Status}</strong>
                            </p>
                            <Link
                                to={`/service`}
                                className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-blue-400 border border-blue-400 max-w-13"
                            >
                                Atras
                            </Link>
                        </div>
                    </div>
                ) : (
                    <p className="text-white p-4">No se encontró el servicio.</p>
                )}
            </div>

            {/* Tabs section con scroll solo en contenido */}
            <div className="w-full h-[calc(100vh-256px)] bg-white border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 flex flex-col h-[70vh]">
                {/* Tabs header */}
                <ul className="hidden text-sm font-medium text-center sm:flex dark:text-gray-400" role="tablist">
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("platform")}
                            className={`inline-block w-full p-4 ${activeTab === "platform" ? "bg-gray-50 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-600"}`}
                        >
                            Plataforma
                        </button>
                    </li>
                    <li className="w-full">
                        <button
                            onClick={() => setActiveTab("subscription")}
                            className={`inline-block w-full p-4 ${activeTab === "subscription" ? "bg-gray-50 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-600"}`}
                        >
                            Suscripciones
                        </button>
                    </li>
                </ul>

                {/* Contenido scrollable */}
                <div className="flex-1 border-t border-gray-200 dark:border-gray-600 overflow-y-auto">
                    {platform && (
                        <div className={`${activeTab === "platform" ? "block" : "hidden"} p-4 md:p-8`}>
                            <div className="grid max-w-screen-xl grid-cols-2 gap-4 mx-auto sm:grid-cols-3 xl:grid-cols-6">
                                <div
                                    className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                >
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Plataforma
                                    </p>
                                    <p className="text-base text-gray-900 dark:text-white">
                                        {platform.Name}
                                    </p>
                                </div>
                                <div
                                    className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                >
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Descripción
                                    </p>
                                    <p className="text-base text-gray-900 dark:text-white">
                                        {platform.Description}
                                    </p>
                                </div>
                                <div
                                    className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800"
                                >
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Estado
                                    </p>
                                    <p className="text-base text-gray-900 dark:text-white">
                                        {platform.Status ? "Activo 🟢" : "Inactivo 🔴"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {subscriptions?.map((sub) => (
                        <div
                            className={`${activeTab === "subscription" ? "block" : "hidden"} p-4 md:p-8`}
                            key={sub.Id}
                        >
                            {/* Aqui va la listview */}
                            <ul className=" divide-y divide-gray-200 dark:divide-gray-700">
                                <li className="pb-3 sm:pb-4">
                                    <div className="flex items-center justify-around w-full">

                                        {/* Bloque izquierdo */}
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                {sub.ClientFullName}
                                            </p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                suscripción: {sub.IsCanceled ? "Cancelada 🔴" : "Activa 🟢"}
                                            </p>
                                        </div>

                                        {/* Bloque central */}
                                        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                            Codigo: {sub.Code}
                                        </div>

                                        {/* Bloque derecho */}
                                        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                            Dia Contratación: {new Date(sub.StartDate).toLocaleDateString()}
                                        </div>

                                        <div>
                                            {sub.IsCanceled ? (
                                                <ButtonActivateSub
                                                    entity="subscription"
                                                    id={sub.Id}
                                                    onSuccess={() => {
                                                        // Actualizamos localmente la suscripción
                                                        setSubscriptions(prev =>
                                                            prev?.map(s =>
                                                                s.Id === sub.Id ? { ...s, IsCanceled: false } : s
                                                            ) || []
                                                        );
                                                    }}
                                                />
                                            ) : (
                                                <ButtonCancelSub
                                                    entity="subscription"
                                                    id={sub.Id}
                                                    onSuccess={() => {
                                                        // Actualizamos localmente la suscripción
                                                        setSubscriptions(prev =>
                                                            prev?.map(s =>
                                                                s.Id === sub.Id ? { ...s, IsCanceled: true } : s
                                                            ) || []
                                                        );
                                                    }}
                                                />
                                            )}
                                        </div>

                                    </div>
                                </li>
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </>



    );
};


export default ServiceDetailPage;