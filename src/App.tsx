import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import { ENTITIES } from "./config/entities";
import type { ManagedTable } from "./types";
import LoginPage from "./pages/LoginPage";
import Overview from "./pages/Overview";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import EntitySection from "./components/EntitySection";

type Section = "overview" | ManagedTable;

export default function App() {
  const { user } = useAuth();
  const [section, setSection] = useState<Section>("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) {
    return <LoginPage />;
  }

  const title = section === "overview" ? "Overview" : ENTITIES[section].label;
  const subtitle = section === "overview" ? "Everything on your site, in one place." : ENTITIES[section].description;

  return (
    <div className="shell">
      <Sidebar section={section} onNavigate={setSection} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main">
        <Topbar title={title} subtitle={subtitle} onMenuToggle={() => setMenuOpen((o) => !o)} />
        <div className="content">
          {section === "overview" ? <Overview onNavigate={setSection} /> : <EntitySection section={section} />}
        </div>
      </div>
    </div>
  );
}
