import React from "react";
import { Mail, Phone, Linkedin, Github, ArrowUp } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import profilePhoto from "@/assets/profile-photo.jpg";
import { FooterCat } from "@/components/ui/FooterCat";

const NAV_LINKS = [
  { path: "/", id: "top", label: "Home" },
  { path: "/about", id: "about", label: "About" },
  { path: "/experience", id: "experience", label: "Experience" },
  { path: "/projects", id: "projects", label: "Projects" },
  { path: "/certifications", id: "certifications", label: "Certifications" },
  { path: "/contact", id: "contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "firmanpambudiansyah@gmail.com";
  const rawWhatsApp = import.meta.env.VITE_CONTACT_WHATSAPP;
  const hasWhatsApp = Boolean(rawWhatsApp);
  const waHref = rawWhatsApp ? `https://wa.me/${rawWhatsApp.replace(/[^0-9]/g, "")}` : "/contact";

  const scrollToSection = (id: string) => {
    const cleanPath = location.pathname.replace(/\/+$/, "") || "/";
    if (cleanPath === "/" || cleanPath === "") {
      if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer
      role="contentinfo"
      className="pt-12 pb-8 border-t-2 border-foreground/15 dark:border-primary/25 bg-card/90"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-8 pb-8 border-b border-border/60">
          {/* Brand Column + Sitting Cat */}
          <div className="col-span-2 md:col-span-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="twin-panel w-16 h-16 sm:w-[72px] sm:h-[72px] p-1 bg-card overflow-hidden shrink-0 -rotate-2">
                <img
                  src={profilePhoto}
                  alt="Firman Pambudiansyah"
                  className="w-full h-full object-cover object-top rounded-xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="space-y-1">
                <span className="font-black text-lg sm:text-xl tracking-tight text-foreground block leading-tight">
                  Firman Pambudiansyah
                </span>
                <p className="text-xs sm:text-sm font-semibold text-primary leading-tight">
                  System Analyst · Data Science &amp; AI · Software Engineer
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
              Information Systems undergraduate and NVIDIA DGX lab assistant at Universitas Gunadarma, working in Jakarta, Indonesia.
            </p>

            {/* Live animated sitting cat filling the lower brand space */}
            <FooterCat />
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="inline-block px-2.5 py-1 rounded-md bg-[#d6e8ff] dark:bg-slate-800 border border-foreground/60 dark:border-primary/50 text-xs font-bold tracking-wider uppercase text-[#2a2620] dark:text-slate-100 mb-4">
              Navigation
            </h3>
            <nav aria-label="Footer navigation links" className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="text-sm sm:text-[15px] font-semibold text-foreground/80 hover:text-primary hover:underline underline-offset-4 decoration-2 transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect Links */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="inline-block px-2.5 py-1 rounded-md bg-[#fff3a8] dark:bg-slate-800 border border-foreground/60 dark:border-primary/50 text-xs font-bold tracking-wider uppercase text-[#2a2620] dark:text-slate-100 mb-4">
              Connect
            </h3>
            <nav aria-label="Footer social links" className="flex flex-col gap-3">
              <a
                href="https://www.linkedin.com/in/firman-pambudiansyah/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-foreground/85 hover:text-primary transition-colors w-fit"
              >
                <span className="twin-pill w-8 h-8 bg-card flex items-center justify-center shrink-0 group-hover:bg-[#d6e8ff] dark:group-hover:bg-primary/20">
                  <Linkedin className="w-4 h-4 text-primary" aria-hidden="true" />
                </span>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/Alarave"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-foreground/85 hover:text-primary transition-colors w-fit"
              >
                <span className="twin-pill w-8 h-8 bg-card flex items-center justify-center shrink-0 group-hover:bg-[#ffde59] dark:group-hover:bg-primary/20">
                  <Github className="w-4 h-4 text-foreground dark:text-primary" aria-hidden="true" />
                </span>
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-foreground/85 hover:text-primary transition-colors w-fit"
              >
                <span className="twin-pill w-8 h-8 bg-card flex items-center justify-center shrink-0 group-hover:bg-[#ffd3e2] dark:group-hover:bg-primary/20">
                  <Mail className="w-4 h-4 text-rose-600 dark:text-primary" aria-hidden="true" />
                </span>
                <span>Email</span>
              </a>
              {hasWhatsApp ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-foreground/85 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors w-fit"
                >
                  <span className="twin-pill w-8 h-8 bg-card flex items-center justify-center shrink-0 group-hover:bg-[#d7f5d9] dark:group-hover:bg-emerald-950/60">
                    <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  </span>
                  <span>WhatsApp</span>
                </a>
              ) : (
                <a
                  href="/contact"
                  onClick={(e) => handleNavClick(e, "contact")}
                  className="group inline-flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-foreground/85 hover:text-primary transition-colors w-fit"
                >
                  <span className="twin-pill w-8 h-8 bg-card flex items-center justify-center shrink-0 group-hover:bg-[#d7f5d9] dark:group-hover:bg-primary/20">
                    <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  </span>
                  <span>Contact</span>
                </a>
              )}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs font-mono text-muted-foreground">
            © {currentYear} Firman Pambudiansyah · Built with React &amp; TypeScript.
          </span>

          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="twin-pill bg-[#fff3a8] dark:bg-slate-800 text-[#2a2620] dark:text-slate-100 hover:bg-[#ffde59] dark:hover:bg-primary dark:hover:text-primary-foreground px-3 py-1.5 font-mono text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
