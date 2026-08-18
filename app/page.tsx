import Hero from "@/components/Hero";
import Beneficios from "@/components/Beneficios";
import ComoFunciona from "@/components/ComoFunciona";
import Depoimentos from "@/components/Depoimentos";
import Oferta from "@/components/Oferta";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Beneficios />
      <ComoFunciona />
      <Depoimentos />
      <Oferta />
      <FAQ />
    </div>
  );
}
