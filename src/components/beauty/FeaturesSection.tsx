import { Sparkles, Recycle, Paintbrush, Feather, Truck, Gem, Heart, Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FEATURES = [
  { icon: Sparkles, title: "Handmade with Care", desc: "Every set is crafted by hand with love and attention to detail." },
  { icon: Recycle, title: "Reusable & Eco-Friendly", desc: "Designed to be worn multiple times, reducing waste beautifully." },
  { icon: Paintbrush, title: "Trendy Custom Designs", desc: "Stay ahead of trends with our exclusive, fashion-forward styles." },
  { icon: Feather, title: "Lightweight & Comfortable", desc: "So light you'll forget you're wearing them — all-day comfort." },
  { icon: Truck, title: "Pan-India Delivery", desc: "We deliver across the country with fast, safe shipping." },
  { icon: Gem, title: "Premium Quality", desc: "Only the finest materials for a salon-quality finish at home." },
  { icon: Heart, title: "Beginner Friendly", desc: "Easy application — no skill or tools needed, just stick and go." },
  { icon: Star, title: "100+ Designs", desc: "A growing collection to match every mood, outfit, and occasion." },
];

const FeaturesSection = () => (
  <section className="section-padding">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Why Choose Us</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Designed for the Modern Woman
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {FEATURES.map((f, i) => (
          <AnimatedSection key={f.title} delay={i * 0.08}>
            <div className="glass-card rounded-2xl p-6 text-center hover-lift cursor-default group">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blush/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <f.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
