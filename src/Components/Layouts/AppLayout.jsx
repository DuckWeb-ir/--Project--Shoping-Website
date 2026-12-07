import { Outlet } from "react-router";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import { Toaster } from "sonner";
import { AuthProvider } from "../../context/AuthProvider";
import DeveloperToolbar from "./DeveloperToolbar";
import NavigationBar from "../Common/NavigationBar";

const AppLayout = () => {
    return (
        <AuthProvider>
            <Toaster position="top-right" richColors toastOptions={{
                style: {
                    fontFamily: "YekanBakh",
                    fontWeight: 500,
                }
            }} />
            <Header />
            <Outlet />
            <Footer />
            <NavigationBar />

            <DeveloperToolbar />
        </AuthProvider>
    );
};

export default AppLayout;
