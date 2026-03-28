import { Search, ShoppingBag, Truck, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const STEPS = [
  { icon: Search, step: "01", title: "Choose Your Design", desc: "Browse our curated collection and pick your favorite set." },
  { icon: ShoppingBag, step: "02", title: "Place Your Order", desc: "Order via our website or WhatsApp — quick and easy." },
  { icon: Truck, step: "03", title: "Get It Delivered", desc: "Fast shipping right to your doorstep, pan-India." },
  { icon: Sparkles, step: "04", title: "Apply & Enjoy", desc: "Press on, glam up, and enjoy salon-quality nails instantly." },
];

const HowItWorksSection = () => (
  <section className="section-padding">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Simple Steps</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          How It Works
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STEPS.map((s, i) => (
          <AnimatedSection key={s.step} delay={i * 0.12}>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-blush/40 flex items-center justify-center relative group-hover:bg-primary/20 transition-colors duration-300">
                <s.icon className="w-8 h-8 text-accent" />
                <span className="absolute -top-2 -right-2 font-display text-xs font-bold text-primary-foreground bg-primary rounded-full w-7 h-7 flex items-center justify-center">
                  {s.step}
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
