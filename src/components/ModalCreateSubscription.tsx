import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import type {
  SubscriptionCreateRequestDto,
  ClientCreateRequestDto,
  ClientResponseDto,
  ServiceResponseDto,
} from "../interfaces/Interface";
import { createData } from "../utils/createData";
import { getData } from "../utils/getData";

interface AddDataProps {
  onSubmitSuccess: () => void;
  entity: string;
  onClose: () => void;
}

export default function ModalCreateSubscription({
  onSubmitSuccess,
  entity,
  onClose,
}: AddDataProps) {
  const [services, setServices] = useState<ServiceResponseDto[]>([]);
  const [formData, setFormData] = useState<ClientCreateRequestDto & SubscriptionCreateRequestDto>({
    FirstName: "",
    LastName: "",
    CellPhone: "",
    Gender: 0,
    ClientId: 0,
    ServiceId: 0,
  });

  useEffect(() => {
    const fetchService = async () => {
      try {
        const data = await getData<ServiceResponseDto[]>("service");
        setServices(data);
      } catch (error) {
        console.error("Error al cargar los servicios:", error);
      }
    };
    fetchService();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "Gender" || name === "ServiceId" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res: ClientResponseDto = await createData(formData, "client");

      const subscriptionPayload: SubscriptionCreateRequestDto = {
        ClientId: res.Id,
        ServiceId: formData.ServiceId,
      };
      await createData(subscriptionPayload, entity);

      onSubmitSuccess();
    } catch (error) {
      console.error("Error creando cliente o suscripción:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-lg font-semibold mb-4">Agregar cliente y suscripción</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="FirstName"
            placeholder="Nombre"
            value={formData.FirstName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="text"
            name="LastName"
            placeholder="Apellido"
            value={formData.LastName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="tel"
            name="CellPhone"
            placeholder="Teléfono"
            value={formData.CellPhone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <select
            name="Gender"
            value={formData.Gender}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value={0}>Elegir género</option>
            <option value={1}>Masculino</option>
            <option value={2}>Femenino</option>
            <option value={3}>Otro</option>
          </select>

          <select
            name="ServiceId"
            value={formData.ServiceId}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value={0}>Seleccionar Paquete</option>
            {services.map((s) => (
              <option key={s.Id} value={s.Id}>
                {s.Name}
              </option>
            ))}
          </select>

          <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded">
            Agregar Suscripción
          </button>
          <button type="button" onClick={onClose} className="w-full py-2 bg-gray-300 rounded">
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}
