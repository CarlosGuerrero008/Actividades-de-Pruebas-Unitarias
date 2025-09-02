import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

// Views
import HomePage from "../views/HomePage";
import ThreeDemoView from "../views/ThreeDemoView";
import LayoutsView from "../views/LayoutsView";
import SpeechDemoView from "../views/SpeechDemoView";
import GeometryExplorer from "../views/GeometryExplorer";
import SettingsView from "../views/SettingsView";
import MultiplicationTable from "../views/MultiplicationTable"; // ⬅️ Importación nueva
import UnitConverter from "../views/UnitConverter";
import PasswordValidator from "../views/PasswordValidator";
import ClickCounter from "../views/ClickCounter";
import TodoList from "../views/TodoList";



export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="three" element={<ThreeDemoView />} />
        <Route path="layouts" element={<LayoutsView />} />
        <Route path="tts" element={<SpeechDemoView />} />
        <Route path="three_2" element={<GeometryExplorer />} />
        <Route path="settings" element={<SettingsView />} />
        <Route path="multiplication" element={<MultiplicationTable />} /> 
        <Route path="converter" element={<UnitConverter />} />
        <Route path="password-validator" element={<PasswordValidator />} />
        <Route path="click-counter" element={<ClickCounter />} />
        <Route path="todo" element={<TodoList />} />

        

      </Route>
    </Routes>
  );
}
