import LoginForm from "@/components/LoginForm";
import ecobankHeader from "@/assets/ecobank-header.svg";
import { useLocation, Navigate } from "react-router";
import useAuthStore from "@/stores/useAuthStore";

export default function LoginPage() {
  const { access_token } = useAuthStore();
  const location = useLocation();

  //logged in? Redirect to /, and remember where they were going
  if (access_token) {
    return <Navigate to={"/"} state={{ from: location }} replace />;
  }

  return (
    <main className="flex flex-col  items-center w-full h-screen">
      {/* Logo */}
      <div className="w-[90%] max-w-md mt-12">
        <img
          src={ecobankHeader}
          alt="Ecobank Logo"
          className="w-full object-contain"
        />
      </div>

      <div className="flex w-full justify-center items-center mt-12 sm:mt-24">
        <LoginForm />
      </div>
    </main>
  );
}
