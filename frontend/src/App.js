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
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

// ?theme=light|dark força o tema sem gravar a escolha (usado para os prints da home)
const FORCED = ["light", "dark"].find((t) => t === new URLSearchParams(window.location.search).get("theme"));

// As páginas de trabalho (catálogo de logos, mediakit, kit de design) só existem rodando no
// computador. No site publicado essas rotas não existem e o código delas nem é enviado.
const WORK =
  process.env.NODE_ENV !== "production"
    ? [
        ["/kits", React.lazy(() => import("./pages/KitsPage"))],
        ["/levas", React.lazy(() => import("./pages/LevasPage"))],
        ["/selecao", React.lazy(() => import("./pages/SelecaoPage"))],
        ["/mediakit", React.lazy(() => import("./pages/MediaKitPage"))],
        ["/design", React.lazy(() => import("./pages/DesignPage"))],
        ["/design/tela/:id", React.lazy(() => import("./design/Tela"))],
      ]
    : [];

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
            {WORK.map(([path, Page]) => (
              <Route
                key={path}
                path={path}
                element={
                  <React.Suspense fallback={null}>
                    <Page />
                  </React.Suspense>
                }
              />
            ))}
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </div>
    </ThemeProvider>
  );
}

export default App;
