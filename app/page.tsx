import Image from "next/image";

import { House, ArrowRight, Bed, Utensils, Grid2X2, Trophy, Settings, ChartNoAxesColumnDecreasing, ChevronDown, icons} from "lucide-react";

function CardItem({ icon, title, paragraph, href, image }: {
  icon: React.ReactNode;
  title: string;
  paragraph: string;
  href: string;
  image: string;
}) {
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(to right, #120929 0%, rgba(23,11,54,0.85) 55%, rgba(23,11,54,0.35) 100%), url('${image}')`
      }}
      className="flex flex-col w-[27.2vw] rounded-[18px] outline-1 outline-[#463b57] p-8 mt-6 gap-2 bg-[#0d071c] bg-cover bg-right bg-no-repeat"
    >
      {icon}
      <h2 className="text-white text-[1.32em] font-bold">
        {title}
      </h2>
      <div className="flex flex-row justify-between">
        <p className="text-[#cdbce1]">{paragraph}</p>
        <a href={href} className="bg-[#2E1281] rounded-[50%] p-[5px]"><ArrowRight/></a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="ml-3 mt-3">
     <header>
      <img className="w-[84vw] h-[30vh] rounded-[10px] object-cover" src="/images/header-image.jpeg" alt="header" />
     </header>
     <main className="flex flex-col gap-6">
      <div className="flex gap-5">
        <CardItem icon={<Bed size={42} className="mb-1 text-[#8C5DCE]" />} title="Hospedagens" paragraph="Avalie as suas melhores hospedagens" href="#" image="/images/hospedagens.jpeg" />
        <CardItem icon={<Utensils size={42} className="mb-1 text-[#8C5DCE]"/>} title="Restaurantes" paragraph="Registre os restaurantes que vocês amam" href="#" image="/images/restaurantes.jpeg" />
        <CardItem icon={<Grid2X2 size={42} className="mb-1  text-[#8C5DCE]"/>} title="Outros" paragraph="Shoppings, museus, diversão e muito mais!" href="#" image="/images/outros.jpeg" />
      </div>

      <div className="w-[84vw] h-[30vh] rounded-[10px] bg-[#1a1545] outline-1 outline-[#463b57]">
        <div>
          <h2>Suas estatisticas</h2>
          <div>Ver detalhes <ArrowRight/></div>
        </div>
        <div>
          {/* icon */}
          <h3></h3>
          <p>

          </p>
        </div>
        <div>
          <h3></h3>
        </div>
        <div>
          <h3></h3>
        </div>
        <div>
          <h3></h3>
        </div>
      </div>

      <div className="w-[84vw] h-[30vh] rounded-[10px] bg-[#1a1545] outline-1 outline-[#463b57]">
        <div>
          <h2>Ranking Geral</h2>
          <div>Ver ranking completo <ArrowRight/></div>
        </div>
      </div>

     </main>
    </div>
  );
}
