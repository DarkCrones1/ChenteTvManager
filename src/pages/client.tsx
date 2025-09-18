import { useEffect, useState } from "react";
import { getData } from "../utils/getData";
import type { ClientQueryFilter, ClientResponseDto } from "../interfaces/Interface";
import { Link } from "react-router-dom";
import ModalCreateClient from "../components/ModalCreateClient";
import ModalUpdateClient from "../components/ModalUpdateClient";
import ModalDelete from "../components/ModalDelete";

const ClientPage = () => {
  const [clients, setClients] = useState<ClientResponseDto[]>([]);
  const [loading, setLoading] = useState(true);

  const [isOpen, setIsOpen] = useState(false);
  const [clienttoDelete, setclienttoDelete] = useState<{ id: number; name: string } | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const openCreateModal = () => setIsCreateOpen(true);
  const closeCreateModal = () => setIsCreateOpen(false);


  const openModal = (item: { id: number; name: string }) => {
    setclienttoDelete(item);
    setIsOpen(true);
  };
  const closeModal = () => {
    setIsOpen(false);
    setclienttoDelete(null);
  };

  const [isEditeOpen, setIsEditeOpen] = useState(false);
  const [idEdit, setIdEdit] = useState<string>("");

  const openEditeModal = (id: { id: number }) => {
    setIsEditeOpen(true);
    setIdEdit(id.id.toString());
  };
  const closeEditeModal = () => setIsEditeOpen(false);

  const filters: ClientQueryFilter = {
    FirstName: "",
    LastName: "",
    CellPhone: "",
    Gender: undefined,
    IsDeleted: undefined,
    LastBillingStatus: undefined,
    PageNumber: 1,
    PageSize: undefined
  }

  useEffect(() => {
    const fetClients = async () => {
      try {
        const queryFilters = Object.entries(filters).reduce((acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = value;
          }
          return acc;
        }, {} as Record<string, string | number | boolean>);
        const data = await getData<ClientResponseDto[]>(
          "client",
          queryFilters
        );
        setClients(data);
      } catch (error) {
        console.error("Error al cargar clientes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetClients();
  }, []);

  if (loading) {
    return <p className="text-white p-4">Cargando clientes...</p>;
  }

  return (
    <div className="flex">

      {/* Contenido principal */}
      <main className="flex-1 h-[calc(100vh-120px)] bg-gray-900 p-4 sm:p-6 overflow-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 sm:gap-0">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-white">Clientes</h2>
            <p className="text-sm text-gray-400">
              Lista de todos los clientes registrados en el sistema.
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600"
          >
            Agregar Cliente
          </button>
        </div>

        {/* Tabla para escritorio */}
        <div className="hidden sm:block flex-1 overflow-hidden border border-gray-700 rounded-lg">
          <div className="h-full overflow-y-auto">
            <table className="w-full table-fixed divide-y divide-gray-700">
              <colgroup>
                <col className="w-[32%]" />
                <col className="w-[20%]" />
                <col className="w-[14%]" />
                <col className="w-[20%]" />
                <col className="w-[14%]" />
              </colgroup>

              <thead className="bg-gray-800 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Teléfono
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Último Recibo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody className="bg-gray-900 divide-y divide-gray-800">
                {clients.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                      No hay clientes registrados
                    </td>
                  </tr>
                ) : (
                  clients.map((c) => (
                    <tr key={c.Id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                        {c.FullName ?? `${c.FirstName} ${c.LastName}`}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {c.CellPhone ?? "—"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {c.IsActive ? "Activo 🟢" : "Inactivo 🔴"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {c.LastBillingStatusName ?? "Sin recibo 🧾"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center gap-3">
                          <button
                            className="text-indigo-400 hover:text-indigo-300 cursor-pointer"
                            onClick={() => openEditeModal({ id: c.Id })}
                          >
                            ✏
                          </button>
                          <Link to={`/client/${c.Id}`} className="text-indigo-400 hover:text-indigo-300">🔍</Link>
                          <button
                            onClick={() => openModal({ id: c.Id, name: c.FirstName })}
                            className="text-indigo-400 hover:text-indigo-300 cursor-pointer"
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isCreateOpen && (
          <ModalCreateClient
            entity="subscription"
            onSubmitSuccess={() => {
              getData<ClientResponseDto[]>("client").then(setClients);
              closeCreateModal();
            }}
            onClose={closeCreateModal}
          />
        )}
        {isEditeOpen && (
          <ModalUpdateClient
            id={idEdit}
            entity="client"
            onSubmitSuccess={() => {
              getData<ClientResponseDto[]>("client").then(setClients);
              closeEditeModal();
            }}
            onClose={closeEditeModal}
          />
        )}
        {/* Modal de eliminar */}
        {isOpen && clienttoDelete && (
          <ModalDelete
            isOpen={isOpen}
            closeModal={closeModal}
            item={clienttoDelete}
            entity="client"
            onDeleteSuccess={() => {
              getData<ClientResponseDto[]>("client").then(setClients);
              closeModal();
            }}
          />
        )}
      </main>
    </div>
  );

};

export default ClientPage;
