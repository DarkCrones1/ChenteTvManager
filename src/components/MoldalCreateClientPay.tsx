import { useState, type ChangeEvent, type FormEvent } from "react";
import { createData } from "../utils/createData";
import type { PaymentCreateRequestDto } from "../interfaces/Interface";

interface AddDataProps {
    onSubmitSuccess: () => void;
    entity: string;
    onClose: () => void;
    item: { billId: number; clientId: number };
}

export default function ModalCreateClientPay({ onSubmitSuccess, entity, onClose, item }: AddDataProps) {

    const [formData, setFormData] = useState<PaymentCreateRequestDto>({
        BillingId: item.billId,
        ClientId: item.clientId, 
        Amount: 0
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            console.log(formData, entity)
            await createData(formData, entity);
            onSubmitSuccess();
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-lg font-semibold mb-4">Realizar Pago</h2>
                <form onSubmit={onSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="Amount"
                        value={formData.Amount}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || Number(value) >= 0) {
                                handleChange(e);
                            }
                        }}
                        placeholder="Pago"
                        className="w-full border px-3 py-2 rounded-md"
                        onFocus={(e) => {
                            if (e.target.value === "0") {
                                e.target.value = "";
                            }
                        }
                        }
                        min={0}
                    />
                    <div className="flex justify-end space-x-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-300 rounded-md"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-500 text-white rounded-md"
                        >
                            Pagar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

}