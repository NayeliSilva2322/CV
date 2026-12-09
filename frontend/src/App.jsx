import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n";
import { ChatWidgetProvider } from "./context/ChatWidgetContext";
import LanguageToggle from "./components/layout/LanguageToggle";
import ChatWidget from "./components/sections/ChatWidget";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import "./App.css";

export default function App() {
  return (
    <LanguageProvider>
      <ChatWidgetProvider>
        <BrowserRouter>
          <div className="app">
            <LanguageToggle />
            <main className="app__main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/proyectos" element={<ProjectsPage />} />
              </Routes>
            </main>
            <ChatWidget />
          </div>
        </BrowserRouter>
      </ChatWidgetProvider>
    </LanguageProvider>
  );
}
