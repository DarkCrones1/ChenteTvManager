import { deleteData } from "../utils/deleteData";

type ModalDeleteProps = {
    isOpen: boolean;
    closeModal: () => void;
    item: { id: number; name: string };
    entity: string
    onDeleteSuccess?: () => void;
};

export default function ModalDelete({ isOpen, closeModal, item, entity, onDeleteSuccess }: ModalDeleteProps) {
    if (!isOpen) return null;

    const onSubmit = async () => {
        try {
            const flag = await deleteData(item.id, entity);
            console.log("Eliminar:", flag);
            if (onDeleteSuccess) {
                onDeleteSuccess();
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
        closeModal();
    }

    return (
        <div className="fixed top-0 left-0 right-0 bottom-0 z-50 flex justify-center items-center bg-black/25">
            <div className="bg-white rounded-lg shadow p-6 max-w-md w-full">
                <h3 className="text-lg font-semibold mb-4">
                    Estás seguro que quieres eliminar <strong>{item.name}</strong>?
                </h3>
                <div className="flex justify-end gap-2">
                    <button
                    key={item.id}
                        onClick={closeModal}
                        className="py-2 px-4 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        No, cancelar
                    </button>
                    <button
                        onClick={onSubmit}
                        className="py-2 px-4 bg-red-600 text-white rounded hover:bg-red-800"
                    >
                        Si, Eliminar
                    </button>
                </div>
            </div>
        </div>
    );
}
