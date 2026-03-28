import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FAQS = [
  { q: "How do I order?", a: "Simply browse our collection, choose your favorite set, and place your order via our website or WhatsApp. It's that easy!" },
  { q: "How long does delivery take?", a: "We ship pan-India within 3-7 business days. Express delivery options are also available for select cities." },
  { q: "Are the nails reusable?", a: "Yes! Our press-on nails are designed to be reusable. With proper care and removal, you can wear each set multiple times." },
  { q: "Do you offer custom designs?", a: "Absolutely! We love creating custom sets. DM us on Instagram or message us on WhatsApp with your design ideas." },
  { q: "Is COD available?", a: "Yes, Cash on Delivery is available for most pin codes across India. Select COD at checkout." },
  { q: "How do I care for my press-on nails?", a: "Gently remove with warm water, clean off adhesive residue, and store in the original box. Avoid using harsh chemicals." },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding">
      <div className="container mx-auto px-4 max-w-3xl">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">FAQ</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </AnimatedSection>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <div className="glass-card rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={open === i}
                >
                  <span className="font-display text-sm font-semibold text-foreground">{f.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${
                      open === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === i ? "max-h-40 pb-5 px-5" : "max-h-0"
                  }`}
                >
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
