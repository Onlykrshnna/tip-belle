import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display text-xl font-bold text-primary-foreground mb-2">Artistry by Tanya</h3>
          <p className="font-body text-xs text-primary-foreground/60 leading-relaxed mb-2">
            Press on nails 💅
          </p>
          <p className="font-body text-xs text-primary-foreground/50 leading-relaxed">
            Premium handmade press-on nails. PAN India shipping. No COD.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "About", "Collection", "Gallery", "Reviews"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="font-body text-xs text-primary-foreground/60 hover:text-blush transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">Help</h4>
          <ul className="space-y-2">
            {["FAQ", "Contact", "Shipping Info"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="font-body text-xs text-primary-foreground/60 hover:text-blush transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">Connect</h4>
          <ul className="space-y-2">
            <li>
              <a href="https://instagram.com/artistrybytanya__" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-primary-foreground/60 hover:text-blush transition-colors">
                @artistrybytanya__
              </a>
            </li>
            <li>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-primary-foreground/60 hover:text-blush transition-colors">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 text-center">
        <p className="font-body text-xs text-primary-foreground/40 flex items-center justify-center gap-1">
          © 2026 Artistry by Tanya. Made with <Heart className="w-3 h-3 fill-primary text-primary" /> All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
