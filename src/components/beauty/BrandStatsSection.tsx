import { motion } from "framer-motion";
import { Instagram, Clock, Recycle, Truck, Ban } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const STATS = [
  { icon: Instagram, value: "135", label: "Posts" },
  { icon: Instagram, value: "2,566", label: "Followers" },
  { icon: Clock, value: "10 min", label: "Application" },
  { icon: Recycle, value: "Reusable", label: "Quality" },
  { icon: Truck, value: "PAN India", label: "Shipping" },
  { icon: Ban, value: "No COD", label: "Prepaid Only" },
];

const BrandStatsSection = () => (
  <section className="py-12 bg-gradient-to-r from-blush/30 via-primary/10 to-blush/30">
    <div className="container mx-auto px-4">
      <AnimatedSection>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="text-center group"
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                <s.icon className="w-4 h-4 text-accent" />
              </div>
              <p className="font-display text-lg font-bold text-foreground">{s.value}</p>
              <p className="font-body text-[10px] text-muted-foreground tracking-wider uppercase">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default BrandStatsSection;
