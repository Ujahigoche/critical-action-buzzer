import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import FormHeader from "@/components/FormHeader";
import PanicForm from "@/components/PanicForm";

export default function PanicFormPage() {
  const navigate = useNavigate();

  return (
    <>
      <FormHeader />

      <main
        // 1. flex center, 2. light gray bg, 3. full-width & min-height minus header
        className="flex items-center justify-center  w-full min-h-[calc(100vh-6rem)] font-poppins"
      >
        <div
          // 4. white card, rounded corners, shadow, padding, fixed max width
          className="w-[90%] max-w-6xl relative"
        >
          {/* 🔙 Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 flex items-center gap-2 text-sm text-gray-700 hover:text-black"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h2 className="text-3xl font-bold mb-12 text-center">Panic Form</h2>
          <PanicForm />
        </div>
      </main>
    </>
  );
}
