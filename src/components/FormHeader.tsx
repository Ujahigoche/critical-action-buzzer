import ecobankHeader from "@/assets/ecobank-header.svg";

export default function FormHeader() {
  return (
    <header className=" w-full  h-24 border-b-2 border-[#0082BB] flex justify-center items-center px-12">
      <img src={ecobankHeader} />
    </header>
  );
}
