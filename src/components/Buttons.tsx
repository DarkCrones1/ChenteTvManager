// Ajusta la ruta

import { deleteData } from "../utils/deleteData";

interface ButtonProps {
    id: number;
    entity: string;
    onSuccess?: () => void; // opcional, para refrescar datos después de eliminar
}

export const ButtonCancelSub = ({ id, entity, onSuccess }: ButtonProps) => {

    const handleDelete = async () => {
        try {
            await deleteData(id, entity);
            console.log("Eliminado correctamente");
            if (onSuccess) onSuccess(); // Llamar callback si existe
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800"
        >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Cancelar
            </span>
        </button>
    );
};

export const ButtonActivateSub = ({ id, entity, onSuccess }: ButtonProps) => {

    const handleActivate = async () => {
        try {
            await deleteData(id, entity); // Si vas a reactivar, cambia a otra función si aplica
            console.log("Reactivado correctamente");
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error("Error al reactivar:", error);
        }
    };

    return (
        <button
            onClick={handleActivate}
            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800"
        >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Reactivar
            </span>
        </button>
    );
};
