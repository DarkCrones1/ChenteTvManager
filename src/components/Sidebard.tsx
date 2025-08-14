import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="bg-gray-800 text-white w-64 h-full">
            <div className="p-4">
                <h2 className="text-xl font-bold">Panel de Gestión</h2>
            </div>
            <nav className="mt-4">
                <ul>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/billing" >Facturación</Link>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/client">Clientes</Link>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/payment">Pagos</Link>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/platform">Plataformas</Link>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/service">Servicios</Link>
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700">
                        <Link to="/subscription">Suscripciones</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}