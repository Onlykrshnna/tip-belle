import AnimatedSection from "./AnimatedSection";
import aboutImg from "@/assets/about-beauty.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding bg-cream">
    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
      <AnimatedSection>
        <div className="rounded-3xl overflow-hidden shadow-soft">
          <img
            src={aboutImg}
            alt="Beauty brand workspace with nail art supplies and pink flowers"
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
          Born from a Love for Beauty & Self-Expression
        </h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          We believe every woman deserves to feel elegant, confident, and beautiful — starting with her fingertips. Our press-on nails are handmade with premium materials, designed to be lightweight, comfortable, and reusable.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed mb-6">
          Each set is a wearable piece of art, inspired by the latest beauty trends and crafted for effortless application. No salon visit needed — just press, glam, and go.
        </p>
        <a href="#collection" className="btn-primary">Explore Collection</a>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
