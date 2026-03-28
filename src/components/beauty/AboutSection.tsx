import AnimatedSection from "./AnimatedSection";
import aboutImg from "@/assets/about-beauty.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding bg-cream">
    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
      <AnimatedSection>
        <div className="rounded-3xl overflow-hidden shadow-soft">
          <img
            src={aboutImg}
            alt="Artistry by Tanya nail art workspace with designs and flowers"
            loading="lazy"
            width={640}
            height={800}
            className="w-full h-auto object-cover"
          />
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Our Story</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
          Beauty, Crafted with Passion
        </h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          Artistry by Tanya was born from a love for nail art and self-expression. Each press-on nail set is handmade with premium materials — designed to be lightweight, comfortable, and beautifully reusable.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          With a quick 10-minute application, you get salon-quality nails without the salon visit. Whether it's a special occasion, everyday glam, or a custom design — every set is crafted to make you feel elegant and confident.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed mb-6">
          Trusted by over 2,500 beauty lovers across India and shipped PAN India with care.
        </p>
        <a href="#collection" className="btn-primary">Explore Designs</a>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
