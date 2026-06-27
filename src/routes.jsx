import { createHashRouter } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardLayout from "./pages/DashboardLayout";
import EmptyDashboard from "./pages/EmptyDashboard";
import UploadData from "./pages/UploadData";
import AIAnalysis from "./pages/AIAnalysis";
import ExecutiveDashboard from "./pages/ExecutiveDashboard";
import ProductHealth from "./pages/ProductHealth";
import PricingAnalyzer from "./pages/PricingAnalyzer";
import AgenelyzerAi from "./pages/AgenelyzerAi";
import Reports from "./pages/Reports";
import ROASCalculator from "./pages/ROASCalculator";
import Subscription from "./pages/Subscription";
import PricingPage from "./pages/PricingPage";
import AccountSettings from "./pages/AccountSettings";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createHashRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/pricing",
    Component: PricingPage,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: ExecutiveDashboard },
      { path: "roas", Component: ROASCalculator },
      { path: "pricing", Component: PricingAnalyzer },
      { path: "products", Component: ProductHealth },
      { path: "reports", Component: Reports },
      { path: "upload", Component: UploadData },
      { path: "billing", Component: EmptyDashboard },
      { path: "subscription", Component: Subscription },
      { path: "settings", Component: AccountSettings },

      // Legacy routes to not break direct links if they exist
      { path: "analysis", Component: AIAnalysis },
      { path: "executive", Component: ExecutiveDashboard },
      { path: "AI", Component: AgenelyzerAi },
    ],
  },
]);
