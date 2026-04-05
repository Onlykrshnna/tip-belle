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
          Tip Belle: Beauty, Crafted with Passion
        </h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          Hare Krishna 🌿. At Tip Belle, we believe that your nails are an extension of your personality. Our studio in Patel Nagar is dedicated to providing top-tier nail artistry, extensions, and luxe care.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">
          Founded by Krishika Aneja, our mission is to serve your nail goals daily. Whether you're looking for elegant extensions or intricate nail art, our team of experts ensures a premium experience that leaves you feeling confident and beautiful.
        </p>
        <p className="font-body text-muted-foreground leading-relaxed mb-6">
          Join our community of over 400 followers and discover why we're the go-to destination for nail enthusiasts.
        </p>
        <a href="#contact" className="btn-primary">Book an Appointment</a>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
