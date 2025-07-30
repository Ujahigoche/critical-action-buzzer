import { createBrowserRouter } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import SidebarLayout from "./components/SidebarLayout";
// import IssuesPage from "./pages/IssuesPage";
// import HistoryPage from "./pages/HistoryPage";
import LoginPage from "./pages/LoginPage";
import PanicFormPage from "./pages/PanicFormPage";
import RequireAuth from "./components/RequireAuth";
import IssuesPage from "./pages/IssuesPage";
import HistoryPage from "./pages/HistoryPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <RequireAuth>
        <SidebarLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "issues", element: <IssuesPage /> },
      { path: "history", element: <HistoryPage /> },
    ],
  },
  {
    path: "login",
    element: <LoginPage />,
  },
  {
    path: "panicForm",
    element: (
      <RequireAuth>
        <PanicFormPage />
      </RequireAuth>
    ),
  },
]
, {
  basename:"/ca-buzzer"
}
);
