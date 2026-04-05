import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FAQS = [
  { q: "What services do you offer?", a: "Tip Belle specializes in professional nail artistry, acrylic and gel extensions, luxe manicures, and eyelash extensions. We serve all your beauty goals daily!" },
  { q: "Where is your studio located?", a: "We are located in Patel Nagar, New Delhi. You can find our exact location on Google Maps through the link in our Instagram bio." },
  { q: "How can I book an appointment?", a: "You can book an appointment by sending us a DM on Instagram (@tipbelle.official) or by messaging us on WhatsApp at +91 92666 77222." },
  { q: "Do you offer custom nail art?", a: "Absolutely! Our artistry is what sets us apart. You can share your design ideas with us, and our experts will craft something unique for you." },
  { q: "Do you have any special offers?", a: "Yes, we regularly have special offers, including our popular March offers. Follow us on Instagram to stay updated on our latest deals!" },
  { q: "Do you provide training or courses?", a: "Yes, we offer basic to advanced nail courses. Check our 'Students' highlight on Instagram or contact us for more details." },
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
