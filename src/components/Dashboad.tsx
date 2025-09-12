import { Route, Routes } from "react-router-dom";
import ClientPage from "../pages/client";
import PlatformPage from "../pages/platform";
// import PaymentPage from "../pages/payment";
import ServicePage from "../pages/service";
import SubscriptionPage from "../pages/subscription";
import BillingPage from "../pages/billing";
import LayoutPublic from "../layout/LayoutPublic";
import NotFoundPage from "../pages/notFound";
import HomePage from "../pages/home";
import ClientDetailPage from "../pages/clientDetail";
import PlatformDetalPage from "../pages/platformDetail";
import ServiceDetailPage from "../pages/servicesDetail";


const Dashboard = () => {
    return (
        <Routes>
            <Route path="/" element={<LayoutPublic />} >
                <Route index element={<HomePage />} />
                <Route path="/client" element={<ClientPage />} />
                <Route path="/client/:id" element={<ClientDetailPage />} />
                <Route path="/billing" element={<BillingPage />} />
                {/* <Route path="/payment" element={<PaymentPage />} /> */}
                <Route path="/platform" element={<PlatformPage />} />
                <Route path="/platform/:id" element={<PlatformDetalPage />} />
                <Route path="/service" element={<ServicePage />} />
                <Route path="/service/:id" element={<ServiceDetailPage />} />
                <Route path="/subscription" element={<SubscriptionPage />} />
                <Route path="/subscription:id" element={<SubscriptionPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
};

export default Dashboard;
