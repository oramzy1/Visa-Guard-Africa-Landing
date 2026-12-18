import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Share2, ShieldCheck, ArrowUp } from "lucide-react";
import logo from "@/assets/vga-logo.png";

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-brand-footer text-white/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <img src={logo} alt="VGA" className="h-9 w-9 rounded-md" />
              <div>
                <div className="text-[15px] font-bold text-white">Visa Guard Africa Technologies Limited</div>
                <div className="text-[10px] text-white/60">Protecting Africans from visa scams</div>
              </div>
            </div>
            <p className="max-w-xs text-xs sm:text-xs leading-relaxed text-white/70">
              Connecting Africans with verified independent visa professionals through milestone-based
              split payments and transparent travel support. We do not issue visas, process visa
              applications or guarantee approvals.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-3 text-xs sm:text-xs">
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/process" search={{ tab: "payment-protection" }} className="hover:text-white">
                  Security
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Support
                </Link>
              </li>
              {/* <li>
                <a href="#" className="hover:text-white">
                  Cookies policy
                </a>
              </li> */}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white">SUPPORT</h4>
            <ul className="space-y-3 text-xs sm:text-xs">
              <li>Frequently Asked Questions</li>
              <li>
  <Link to="/legal" search={{ tab: "privacy" }} className="hover:text-white">
    Privacy policy
  </Link>
</li>
               <li>
  <Link to="/legal" search={{ tab: "terms" }} className="hover:text-white">
    General terms & conditions
  </Link>
</li>
              <li>
                <Link
                  to="/legal"
                  search={{ tab: "payment-protection" }}
                  className="hover:text-white"
                >
                  Payments, disputes & refunds
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-white">CONTACT</h4>
            <ul className="space-y-3 text-xs sm:text-xs">
              <li className="font-semibold text-white">Visa Guard Africa Technologies Limited</li>
              <li>
                Email:{" "}
                <a href="mailto:support@visaguardafrica.com" className="hover:text-white">
                  support@visaguardafrica.com
                </a>
              </li>
              <li>Lagos, Nigeria</li>
              <li>
                Phone:{" "}
                <a href="tel:+2349015663101" className="hover:text-white">
                  +234 901 566 3101
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-5 text-[.6rem] sm:text-xs text-white/60 md:flex-row md:items-center">
            <p>
              © 2026 <span className="underline">Visa Guard Africa Technologies Limited</span> – All
              rights reserved.
            </p>
            <p className="flex items-center gap-1.5">
              Verify Before You Pay <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-4 z-50 grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 sm:right-6 ${
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
