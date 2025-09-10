import { useEffect, useState } from "react";
import type { BillingQueryFilter, BillingResponseDto } from "../interfaces/Interface";
import { getData } from "../utils/getData";

const BillingPage = () => {
    const [billing, setBilling] = useState<BillingResponseDto[]>([]);
    const [loading, setLoading] = useState(true);

    const filters: BillingQueryFilter = {
        ClientName: "",
        Code: "",
        BillingDate: new Date(),
        DueDate: new Date(),
        StatusName: "",
        BillinMonthCurrently: true,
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
                const data = await getData<BillingResponseDto[]>("billing", queryFilters);
                setBilling(data);

            } catch (error) {
                console.error("Error al cargar recibos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);


    if (loading) return <p className="text-white p-4">Cargando Recibos...</p>;

    return (
        <div className="h-[calc(100vh-120px)] w-full bg-gray-900 p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-semibold text-white">Recibos</h2>
                    <p className="text-sm text-gray-400">
                        Lista de todos los Recibos registrados en el sistema.
                    </p>
                </div>
            </div>

            {/* Tabla */}
            <div className="flex-1 overflow-hidden border border-gray-700 rounded-lg">
                <div className="h-full overflow-y-auto">
                    <table className="w-full table-fixed divide-y divide-gray-700">
                        <colgroup>
                            <col className="w-[18%]" />
                            <col className="w-[25%]" />
                            <col className="w-[5%]" />
                            <col className="w-[7%]" />
                            <col className="w-[5%]" />
                            <col className="w-[14%]" />
                            <col className="w-[14%]" />
                            <col className="w-[12%]" />
                        </colgroup>

                        {/* Header con filtros */}
                        <thead className="bg-gray-800 sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                    Cliente
                                </th>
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
                            </tr>
                        </thead>

                        {/* Body */}
                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                            {billing.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-4 text-center text-gray-400">
                                        No hay Recibos registrados.
                                    </td>
                                </tr>
                            ) : (
                                billing.map((b) => (
                                    <tr key={b.Id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {b.ClientName}
                                        </td>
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
                                            {new Date(b.BillingDate).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {new Date(b.DueDate).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                            {b.StatusName}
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

export default BillingPage;
