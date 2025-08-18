import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebard";
import Footer from "../components/Footer";

const LayoutPublic = () => {

    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <div className="flex-1 overflow-auto">
                    <Outlet />
                </div>
                <Footer/>
            </div>
        </div>
    );
};

export default LayoutPublic;