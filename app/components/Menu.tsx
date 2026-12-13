
import { House, Bed, Utensils, Grid2X2, Trophy, Settings, ChartNoAxesColumnDecreasing, ChevronDown, icons} from "lucide-react";


function MenuItem({ icon, title, href }: { icon: React.ReactNode; title: string; href: string }) {
    return (
        <li className="hover-menu">
                    <a className="flex gap-2 p-1" href={href}> {icon} {title}</a>
        </li>
    )
};
// imagens
// cores originais
// icon cor


export default function Menu() {
  return (
    <div className="w-[13vw] outline-2 outline-[#111136] shadow-2xl bg-[#030324]">
        <div>
            <img className="w-60 h-30" src="/images/logo.png" alt="Logo" />
        </div>
        <nav className="">
            <ul className="flex flex-col pl-5 pr-2 pb-5 h-full w-50 text-[#ceb5ed]">
                <MenuItem icon={<House/>} title="Início" href="" />
                <MenuItem icon={<Bed/>} title="Hospedagens" href="" />
                <MenuItem icon={<Utensils/>} title="Restaurantes" href="" />
                <li className=" hover-menu">
                    <a className="flex gap-2 p-1 pb-10 w-37 border-b-2 border-[#111136]" href=""> <Grid2X2/> Outros <ChevronDown/></a>
                </li>
                <MenuItem icon={<Trophy/>} title="Prêmios" href="" />
                <MenuItem icon={<ChartNoAxesColumnDecreasing/>} title="Estatísticas" href="" />
                <MenuItem icon={<Settings/>} title="Configurações" href="" />
            </ul>
        </nav>
        <div>
            <img className="w-60 h-55 mt-5" src="/images/background-menu-footer.png" alt="background-menu-footer" />
        </div>
    </div>
  );
}
