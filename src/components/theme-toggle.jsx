import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center justify-center w-full h-full"
    >
      {isDark ? (
        <Sun className="h-6 w-6 text-yellow-500 transition-all hover:rotate-90" />
      ) : (
        <Moon className="h-6 w-6 text-blue-500 transition-all hover:-rotate-12" />
      )}
      <span className="sr-only">Toggle theme</span>
    </div>
  );
}
