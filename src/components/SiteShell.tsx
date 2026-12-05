import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgentDrawer } from "./AgentDrawer";
import logo from "@/assets/aureon-wordmark-refined.asset.json";
import { createContext, useContext } from "react";
const AgentContext = createContext<() => void>(() => {});
export const useAureon = () => useContext(AgentContext);
const nav = [
  { to: "/" as const, label: "Home" },
  { to: "/about" as const, label: "About" },
  { to: "/services" as const, label: "Services & Demos" },
  { to: "/contact" as const, label: "Contact" },
];
export function SiteShell({ children }: { children: ReactNode }) {
  const [agent, setAgent] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <AgentContext.Provider value={() => setAgent(true)}>
      <header className="nav-shell sticky top-0 z-40 border-b border-border">
        <div className="container-wide flex h-full items-center justify-between">
          <Link to="/" aria-label="AUREON Home">
            <img src={logo.url} alt="AUREON" className="wordmark" />
          </Link>
          <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="nav-link" activeOptions={{ exact: true }}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button
              variant="gold"
              className="hidden h-10 px-5 text-xs sm:inline-flex"
              onClick={() => setAgent(true)}
            >
              Talk to Aureon
              <ArrowUpRight />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      {menu && (
        <nav
          className="fixed inset-x-0 bottom-0 top-[72px] z-50 flex flex-col gap-8 bg-background p-10 md:top-[88px]"
          aria-label="Mobile navigation"
        >
          {nav.map((item) => (
            <Link key={item.to} to={item.to} className="text-2xl" onClick={() => setMenu(false)}>
              {item.label}
            </Link>
          ))}
          <Button
            variant="gold"
            onClick={() => {
              setMenu(false);
              setAgent(true);
            }}
          >
            Talk to Aureon
            <ArrowUpRight />
          </Button>
        </nav>
      )}
      <main>{children}</main>
      <footer className="footer">
        <div className="container-wide flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link to="/" aria-label="AUREON Home">
            <img src={logo.url} alt="AUREON" className="wordmark" />
          </Link>
          <p className="text-[10px] text-muted-foreground">
            © {new Date().getFullYear()} Aureon VOS. Intelligence in motion.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="text-xs text-muted-foreground">
              Let’s build what’s next
              <ArrowUpRight className="ml-2 inline" size={13} />
            </Link>
          </div>
        </div>
      </footer>
      <Button
        className="floating-agent fixed bottom-6 right-6 z-40"
        variant="ghost"
        aria-label="Talk to Aureon"
        title="Talk to Aureon"
        onClick={() => setAgent(true)}
      >
        <span className="aperture" />
      </Button>
      <AgentDrawer open={agent} onOpenChange={setAgent} />
    </AgentContext.Provider>
  );
}
