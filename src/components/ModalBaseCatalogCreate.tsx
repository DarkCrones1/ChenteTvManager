import { useState, type ChangeEvent, type FormEvent } from "react";
import type { PlatformCreateRequestDto } from "../interfaces/Interface";
import { createCatalog } from "../hooks/createCatalog";

interface AddDataProps {
    onSubmitSuccess: () => void;
    entity: string;
}


export default function ModalBaseCatalogCreate({ onSubmitSuccess, entity }: AddDataProps) {

    const [formData, setFormData] = useState<PlatformCreateRequestDto>({
        Name: "",
        Description: ""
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
            await createCatalog(formData, entity);
            onSubmitSuccess();
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    return (
        <div>
            <button onClick={toggleModal} className="btn btn-primary">Create</button>
            {isModalOpen && (
                <div className="modal">
                    <form onSubmit={onSubmit}>
                        <h2>Create New Item</h2>
                        <input
                            type="text"
                            name="Name"
                            value={formData.Name}
                            onChange={handleChange}
                            placeholder="Name"
                            required
                        />
                        <input
                            type="text"
                            name="Description"
                            value={formData.Description}
                            onChange={handleChange}
                            placeholder="Description"
                        />
                        <button type="submit">Submit</button>
                        <button type="button" onClick={toggleModal}>Cancel</button>
                    </form>
                </div>
            )}
        </div>
    );

}
