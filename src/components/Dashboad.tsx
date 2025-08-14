import { Route, Routes } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebard";
import ClientPage from "../pages/client";
import PlatformPage from "../pages/platform";
import PaymentPage from "../pages/payment";
import ServicePage from "../pages/service";
import SubscriptionPage from "../pages/subscription";
import BillingPage from "../pages/billing";


const Dashboard = () => {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="p-4 bg-gray-100 flex-1">
                    <Routes>
                        <Route path="/billing" element={<BillingPage />} />
                        <Route path="/client" element={<ClientPage />} />
                        <Route path="/payment" element={<PaymentPage />} />
                        <Route path="/platform" element={<PlatformPage />} />
                        <Route path="/service" element={<ServicePage />} />
                        <Route path="/subscription" element={<SubscriptionPage />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
