import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import LandingPage from "@/pages/LandingPage";
import LoadingPage from "@/pages/LoadingPage";
import Overview from "@/pages/Overview";
import JourneyTimeline from "@/pages/JourneyTimeline";
import Accessibility from "@/pages/Accessibility";
import WCAGMapping from "@/pages/WCAGMapping";
import PersonaReport from "@/pages/PersonaReport";
import AIRecommendations from "@/pages/AIRecommendations";
import AIChat from "@/pages/AIChat";
import CodeGenerator from "@/pages/CodeGenerator";
import ColorBlindness from "@/pages/ColorBlindness";
import Settings from "@/pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/loading" element={<LoadingPage />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="journey" element={<JourneyTimeline />} />
        <Route path="accessibility" element={<Accessibility />} />
        <Route path="wcag" element={<WCAGMapping />} />
        <Route path="persona" element={<PersonaReport />} />
        <Route path="recommendations" element={<AIRecommendations />} />
        <Route path="chat" element={<AIChat />} />
        <Route path="code" element={<CodeGenerator />} />
        <Route path="color-blindness" element={<ColorBlindness />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
