// import { useLocation, Navigate } from "react-router";
// import useAuthStore from "@/stores/useAuthStore";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  // const { access_token } = useAuthStore();
  // const location = useLocation();

  // Not logged in? Redirect to /login, and remember where they were going
  // if (!access_token) {
  //   return <Navigate to={"/login"} state={{ from: location }} replace />;
  // }

  // Logged in → render the protected UI
  return children;
}
