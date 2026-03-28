import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const REVIEWS = [
  { name: "Priya S.", text: "Absolutely gorgeous! The quality is amazing and they lasted a whole week. Will order again!", stars: 5 },
  { name: "Ananya M.", text: "Best press-on nails I've ever tried. Lightweight, comfortable, and so easy to apply. Obsessed!", stars: 5 },
  { name: "Riya K.", text: "The designs are stunning and unique. I get compliments every time I wear them. Love this brand!", stars: 5 },
  { name: "Sneha D.", text: "Great packaging and premium feel. Worth every penny. My go-to for special occasions now.", stars: 4 },
  { name: "Kavya P.", text: "So easy to apply! I'm not good with nails but these made me look like I just left a salon.", stars: 5 },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? REVIEWS.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === REVIEWS.length - 1 ? 0 : i + 1));

  return (
    <section id="reviews" className="section-padding">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Testimonials</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            What Our Customers Say
          </h2>
        </AnimatedSection>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((r, i) => (
            <AnimatedSection key={r.name} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-8 hover-lift">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                  ))}
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
                  "{r.text}"
                </p>
                <p className="font-display text-sm font-semibold text-foreground">{r.name}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Mobile slider */}
        <div className="md:hidden">
          <AnimatedSection>
            <div className="glass-card rounded-2xl p-8 text-center">
              <div className="flex gap-1 justify-center mb-4">
                {Array.from({ length: REVIEWS[idx].stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
                "{REVIEWS[idx].text}"
              </p>
              <p className="font-display text-sm font-semibold text-foreground">{REVIEWS[idx].name}</p>
            </div>
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={prev} className="w-10 h-10 rounded-full bg-blush/50 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Previous review">
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full bg-blush/50 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Next review">
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
