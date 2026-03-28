import { motion } from "framer-motion";
import heroImg from "@/assets/hero-beauty.jpg";
import { Clock, Recycle, Truck, CreditCard } from "lucide-react";

const BADGES = [
  { icon: Clock, label: "10 Min Application" },
  { icon: Recycle, label: "Reusable" },
  { icon: Truck, label: "PAN India Shipping" },
  { icon: CreditCard, label: "No COD" },
];

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blush/40 blur-3xl animate-float pointer-events-none" />
    <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl animate-float-delayed pointer-events-none" />
    <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-rose-gold animate-sparkle pointer-events-none" />
    <div className="absolute top-1/2 left-1/3 w-2 h-2 rounded-full bg-accent animate-sparkle pointer-events-none" style={{ animationDelay: "1s" }} />

    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center md:text-left"
      >
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
          Press On Nails 💅
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6">
          Artistry by{" "}
          <span className="text-gradient italic">Tanya</span>
        </h1>
        <p className="font-body text-muted-foreground max-w-md mx-auto md:mx-0 mb-6 leading-relaxed">
          Premium handmade press-on nails designed for the modern woman. Effortless elegance in just 10 minutes — reusable, trendy, and delivered across India.
        </p>

        <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
          {BADGES.map((b) => (
            <span key={b.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blush/40 text-foreground font-body text-[11px] tracking-wide">
              <b.icon className="w-3.5 h-3.5 text-accent" />
              {b.label}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a href="#collection" className="btn-primary">View Collection</a>
          <a
            href="https://instagram.com/artistrybytanya__"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Message on Instagram
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="relative flex justify-center"
      >
        <div className="relative rounded-3xl overflow-hidden shadow-elevated max-w-lg w-full">
          <img
            src={heroImg}
            alt="Artistry by Tanya premium press-on nails showcase"
            width={1024}
            height={1024}
            className="w-full h-auto object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
