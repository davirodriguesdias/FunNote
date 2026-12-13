import Image from "next/image";

import { House, Bed, Utensils, Grid2X2, Trophy, Settings, ChartNoAxesColumnDecreasing, ChevronDown, icons} from "lucide-react";

function CardItem({ icon, title, paragraph, href }: { icon: React.ReactNode; title: string; paragraph: string; href: string }) {
    return (
        <div className=" flex flex-col bg-black w-[23vw] rounded-[18px] outline-1 outline-[#19193a] p-8 mt-6 gap-2">
        {icon}
        <h2 className="text-[#ffffff] text-[1.25em] font-bold">
          {title}
        </h2>
        <p className="w-45 text-[0.9em]">
          {paragraph}
        </p>
        <a href="#"></a>
      </div>
    )
};

export default function Home() {
  return (
    <div className="ml-3 mt-3">
     <header>
      <img className="w-[84vw] h-[30vh] rounded-[10px] object-cover" src="/images/header-image.jpeg" alt="header" />
     </header>
     <main>
      <div className=" flex flex-col bg-black w-[23vw] rounded-[18px] outline-1 outline-[#19193a] p-8 mt-6 gap-2">
        <Bed/>
        <h2 className="text-[#ffffff] text-[1.25em] font-bold">
          Hospedagens
        </h2>
        <p className="w-45 text-[0.9em]">
          Avalie e registre suas melhores hospedagens
        </p>
        {/* icon */}
      </div>
      <div></div>
      <div></div>
     </main>
    </div>
  );
}
