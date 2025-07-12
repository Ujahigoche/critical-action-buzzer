import { createBrowserRouter } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import SidebarLayout from "./components/SidebarLayout";
import IssuesPage from "./pages/IssuesPage";
import HistoryPage from "./pages/HistoryPage";
import LoginPage from "./pages/LoginPage";
import PanicFormPage from "./pages/PanicFormPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SidebarLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "issues", element: <IssuesPage /> },
      { path: "history", element: <HistoryPage /> },
      // { path: "settings", element: <DashboardPage /> },
    ]
  },
  {
    path: "login",
    element: <LoginPage/>
  },
  {
    path: "panicForm",
    element: <PanicFormPage/>
  }
]);
