import { Header } from "./header";

export function Layout({ children }) {
  return (
    <div className="bg-mesh min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto p-4 lg:p-8 space-y-6">
        <Header />
        <main>{children}</main>
        <footer className="pt-8 pb-4 text-center text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
            © 2024 Klimate Dashboard • Experience the Atmosphere
        </footer>
      </div>
    </div>
  );
}
