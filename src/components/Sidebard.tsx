import { NavLink } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="bg-gray-800 text-white w-64 h-full">
            <div className="p-4">
                <NavLink to="/">Panel de Gestión</NavLink>
            </div>
            <nav className="mt-4">
                <ul>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/client">Clientes</NavLink>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/billing">Facturación</NavLink>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/payment">Pagos</NavLink>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/platform">Plataformas</NavLink>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/service">Servicios</NavLink>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <NavLink to="/subscription">Suscripciones</NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}