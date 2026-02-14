import { Link } from "react-router-dom";
import { CitySearch } from "./city-search";
import { ThemeToggle } from "./theme-toggle";
import { useTheme } from "@/context/theme-provider";
import { Cloud } from "lucide-react";

export function Header() {
  const { theme } = useTheme();

  return (
    <header className="flex items-center justify-between gap-4">
      <Link to={"/"} className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
          <Cloud className="text-white h-6 w-6" />
        </div>
        <h1 className="text-xl font-extrabold tracking-tight uppercase hidden sm:block">Klimate</h1>
      </Link>

      <div className="flex-1 max-w-xl">
        <CitySearch />
      </div>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">
             <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
