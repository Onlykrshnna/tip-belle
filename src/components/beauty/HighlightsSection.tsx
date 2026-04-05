import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  { label: "REVIEWS", emoji: "💌" },
  { label: "MARCH OFFERS", emoji: "🎁" },
  { label: "NAILS", emoji: "💅" },
  { label: "TIPBELLE", emoji: "✨" },
  { label: "OFFERS", emoji: "✨" },
  { label: "EYELASHES", emoji: "👁️" },
  { label: "STUDENTS", emoji: "👥" },
];

const HighlightsSection = () => (
  <section className="section-padding">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Highlights</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Stories & Highlights
        </h2>
      </AnimatedSection>

      <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.label + i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary/30 via-blush/50 to-accent/20 border-2 border-primary/40 flex items-center justify-center group-hover:border-primary group-hover:shadow-glow transition-all duration-300">
              <span className="text-2xl md:text-3xl">{h.emoji}</span>
            </div>
            <span className="font-body text-[10px] md:text-xs text-muted-foreground tracking-wider uppercase text-center max-w-[80px]">
              {h.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HighlightsSection;
