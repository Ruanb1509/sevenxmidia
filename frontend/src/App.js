import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "../src/components/ui/sonner";
import LandingPage from "../src/pages/LandingPage";
import LoginPage from "../src/pages/LoginPage";
import RegisterPage from "../src/pages/RegisterPage";
import ProfilePage from "../src/pages/ProfilePage";
import SettingsPage from "../src/pages/SettingsPage";
import TermsPage from "../src/pages/TermsPage";
import PrivacyPage from "../src/pages/PrivacyPage";
import RefundPage from "../src/pages/RefundPage";
import SuccessPage from "../src/pages/SuccessPage";
import CancelPage from "../src/pages/CancelPage";
import "../src/App.css";
import AboutPage from "./pages/AboutPage";
import DashboardPage from "./pages/DashboardPage";
import KitsPage from "./pages/KitsPage";
import LevasPage from "./pages/LevasPage";
import SelecaoPage from "./pages/SelecaoPage";
import MediaKitPage from "./pages/MediaKitPage";
import Tela from "./design/Tela";
import DesignPage from "./pages/DesignPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

// ?theme=light|dark força o tema sem gravar a escolha (usado para os prints da home)
const FORCED = ["light", "dark"].find((t) => t === new URLSearchParams(window.location.search).get("theme"));

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme={FORCED}>
      <div className="App">
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/cancel" element={<CancelPage />} />
            {/* Catálogo interno de identidade (temporário) */}
            <Route path="/kits" element={<KitsPage />} />
            <Route path="/levas" element={<LevasPage />} />
            <Route path="/selecao" element={<SelecaoPage />} />
            <Route path="/mediakit" element={<MediaKitPage />} />
            {/* Kit de design do site: cada desenho aberto sozinho */}
            <Route path="/design" element={<DesignPage />} />
            <Route path="/design/tela/:id" element={<Tela />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    </ThemeProvider>
  );
}

export default App;