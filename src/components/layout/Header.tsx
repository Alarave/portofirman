import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import profilePhoto from "@/assets/profile-photo.jpg";

const cvFile = "https://drive.google.com/file/d/1HZEwBFxrQgJNuzcxjivTw42wn8FjbXn4/view?usp=sharing";

const navItems = [
  { path: "/", label: "Home", id: "top" },
  { path: "/about", label: "About", id: "about" },
  { path: "/experience", label: "Experience", id: "experience" },
  { path: "/projects", label: "Projects", id: "projects" },
  { path: "/certifications", label: "Certifications", id: "certifications" },
  { path: "/contact", label: "Contact", id: "contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY > 30;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

          // Scrollspy
          const sections = navItems.map((item) => item.id);
          let currentSection = "top";

          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 200) {
                currentSection = section;
              }
            }
          }
          setActiveSection((prev) => (prev !== currentSection ? currentSection : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (itemId: string, itemPath: string) => {
    const cleanPath = location.pathname.replace(/\/+$/, "") || "/";
    if (cleanPath === "/" || cleanPath === "") {
      return activeSection === itemId;
    }
    return cleanPath === itemPath || (itemPath !== "/" && cleanPath.startsWith(`${itemPath}/`));
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string, _path: string) => {
    const cleanPath = location.pathname.replace(/\/+$/, "") || "/";
    if (cleanPath === "/" || cleanPath === "") {
      e.preventDefault();
      if (id === "top" || id === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
        setActiveSection("top");
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: "smooth" });
        setActiveSection(id);
      }
    } else {
      e.preventDefault();
      navigate("/", { state: { scrollTo: id === "hero" ? "top" : id } });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-background border-b transition-colors duration-150",
        isScrolled
          ? "border-foreground/15 dark:border-primary/30"
          : "border-transparent"
      )}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <nav
          className="flex items-center justify-between py-2.5 md:py-3"
          aria-label="Primary navigation"
        >
          {/* Brand Logo & Name */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "top", "/")}
            className="nav-logo text-2xl font-black tracking-tighter text-foreground hover:text-primary transition-colors"
          >
            FIRMAN
          </a>

          {/* Desktop Nav Links with Tactile TwinDesk Pill */}
          <div className="hidden lg:flex items-center gap-1 bg-card p-1.5 rounded-full border-2 border-foreground/80 dark:border-primary/50 shadow-[3px_3px_0px_hsl(var(--foreground)/0.8)] dark:shadow-[3px_3px_0px_hsl(var(--primary)/0.35)]">
            {navItems.map((item) => {
              const active = isActive(item.id, item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.id, item.path)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-colors duration-150 rounded-full border",
                    active
                      ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border-foreground/80 dark:border-primary shadow-[2px_2px_0px_hsl(var(--foreground)/0.8)] dark:shadow-[2px_2px_0px_hsl(var(--primary)/0.4)]"
                      : "text-muted-foreground hover:text-foreground border-transparent"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={cvFile}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 twin-pill bg-[#fff3a8] text-[#2a2620] dark:bg-slate-800 dark:text-slate-100 hover:bg-[#ffde59] dark:hover:bg-primary dark:hover:text-primary-foreground font-mono text-xs sm:text-sm font-bold h-9 px-4"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </a>

            <ThemeToggle />

            {/* Mobile Nav Toggle */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-9 w-9 twin-pill bg-card">
                  <Menu className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[320px] h-[100dvh] flex flex-col gap-6 pt-12 !bg-[hsl(var(--background))] bg-graph-paper border-l-2 border-foreground/80 dark:border-primary/50 shadow-[-6px_0px_0px_hsl(var(--foreground)/0.18)]">
                <div className="flex items-center gap-3 pb-4 border-b border-foreground/15">
                  <div className="twin-pill w-10 h-10 p-0.5 bg-card overflow-hidden shrink-0 -rotate-2">
                    <img
                      src={profilePhoto}
                      alt="Firman Pambudiansyah"
                      className="w-full h-full object-cover object-top rounded-[7px]"
                    />
                  </div>
                  <div className="min-w-0">
                    <SheetTitle className="text-xs font-black uppercase tracking-wider text-foreground truncate">
                      Firman Pambudiansyah
                    </SheetTitle>
                    <SheetDescription className="text-[10px] font-mono font-bold text-primary uppercase tracking-widest">
                      Menu Navigation
                    </SheetDescription>
                  </div>
                </div>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
                  {navItems.map((item) => {
                    const active = isActive(item.id, item.path);
                    return (
                      <SheetClose asChild key={item.path}>
                        <a
                          href={item.path}
                          onClick={(e) => handleNavClick(e, item.id, item.path)}
                          className={cn(
                            "text-xs font-mono font-bold uppercase tracking-wider py-2.5 px-3.5 rounded-xl transition-colors duration-150 flex items-center justify-between border",
                            active
                              ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border-foreground/80 dark:border-primary shadow-[2px_3px_0px_hsl(var(--foreground)/0.8)] dark:shadow-[2px_3px_0px_hsl(var(--primary)/0.4)]"
                              : "bg-card/80 text-muted-foreground hover:text-foreground hover:bg-card border-foreground/15"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && <span className="text-[10px] font-mono">●</span>}
                        </a>
                      </SheetClose>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-6 border-t border-foreground/15">
                  <SheetClose asChild>
                    <a
                      href={cvFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="twin-pill w-full bg-[#fff3a8] text-[#2a2620] dark:bg-primary dark:text-primary-foreground hover:bg-[#ffde59] font-mono text-xs font-bold h-11 flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Resume</span>
                    </a>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}