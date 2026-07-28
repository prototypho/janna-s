import { CONTACT } from "../data";

export default function Footer() {
  return (
    <footer className="bg-pearl pt-20 pb-10" data-testid="footer">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="font-serif font-light text-[22vw] leading-[0.8] tracking-tighter text-charcoal">
          Janna<span className="italic text-linen">.</span>
        </h2>
        <div className="mt-10 border-t border-line pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs tracking-[0.18em] uppercase text-muted">
          <span>© {new Date().getFullYear()} Janna Schwartz</span>
          <div className="flex gap-6">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-charcoal transition-colors" data-testid="footer-email">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className="hover:text-charcoal transition-colors" data-testid="footer-phone">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
