import { useState, type ChangeEvent, type FormEvent } from "react";
import type { SubscriptionCreateRequestDto } from "../interfaces/Interface";
import { createData } from "../utils/createData";

interface AddDataProps {
    onSubmitSuccess: () => void;
    entity: string;
    onClose: () => void;
    item: { clientId: number; serviceId: number };
}

export default function ModalCreateSubscription({ onSubmitSuccess, entity, onClose, item }: AddDataProps) {


    const [formData, setFormData] = useState<SubscriptionCreateRequestDto>({
        ClientId: item.clientId,
        ServiceId: item.serviceId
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
}