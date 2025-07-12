// import FormHeader from "@/components/FormHeader";
// import PanicForm from "@/components/PanicForm";

// export default function PanicFormPage() {
//   return (
//     <>
//       <FormHeader />

//       <section className="flex flex-col h-[calc(100vh-6rem)] justify-center items-center">
//         <div className="w-[90%] max-w-96">
//           <PanicForm />
//         </div>
//       </section>
//     </>
//   );
// }

import FormHeader from "@/components/FormHeader";
import PanicForm from "@/components/PanicForm";

export default function PanicFormPage() {
  return (
    <>
      <FormHeader />

      <main
        // 1. flex center, 2. light gray bg, 3. full-width & min-height minus header
        className="flex items-center justify-center  w-full min-h-[calc(100vh-6rem)] font-poppins"
      >
        <div
          // 4. white card, rounded corners, shadow, padding, fixed max width
          className=" w-[90%] max-w-6xl "
        >
          <h2 className="text-3xl font-bold mb-12 text-center">
            Panic Form
          </h2>
          <PanicForm />
        </div>
      </main>
    </>
  );
}
