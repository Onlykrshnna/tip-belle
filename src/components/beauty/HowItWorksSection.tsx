import { Search, Heart, MessageCircle, CheckCircle, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const STEPS = [
  { icon: Search, step: "01", title: "Browse the Collection", desc: "Explore our curated designs on Instagram or this website." },
  { icon: Heart, step: "02", title: "Shortlist Your Favorites", desc: "Pick the styles and designs that match your vibe." },
  { icon: MessageCircle, step: "03", title: "Contact Us", desc: "Reach out via Instagram DM or WhatsApp to confirm." },
  { icon: CheckCircle, step: "04", title: "Confirm Details", desc: "Share your size, design choice, and shipping details." },
  { icon: Sparkles, step: "05", title: "Receive & Enjoy", desc: "Get your handmade press-on set delivered to your door." },
];

const HowItWorksSection = () => (
  <section className="section-padding">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">How It Works</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          From Browsing to Beautiful Nails
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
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
