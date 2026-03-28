import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FAQS = [
  { q: "What are press-on nails?", a: "Press-on nails are pre-designed artificial nails that you can apply at home in minutes without salon visits. They're reusable, trendy, and give you a salon-quality finish instantly." },
  { q: "How long does application take?", a: "Just 10 minutes! Our press-on nails come with easy-to-follow instructions and all the tools you need for a quick, mess-free application." },
  { q: "Are these reusable?", a: "Yes! With proper care and gentle removal, each set can be worn multiple times. We include care tips with every order." },
  { q: "Do you ship PAN India?", a: "Absolutely! We ship across India. Your press-on nail set will be carefully packaged and delivered right to your doorstep." },
  { q: "Is COD available?", a: "Currently we operate on a prepaid basis only. No COD is available. We accept all major payment methods for a smooth checkout experience." },
  { q: "How can I inquire about a set?", a: "You can reach us through Instagram DM (@artistrybytanya__) or WhatsApp. We're happy to help you choose the perfect set!" },
  { q: "Can I ask for custom designs?", a: "Of course! We love creating custom sets. Share your design ideas via Instagram or WhatsApp and we'll craft something beautiful just for you." },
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
