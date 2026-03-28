import AnimatedSection from "./AnimatedSection";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const PRODUCTS = [
  { img: product1, name: "Rose Gold Luxe Set", desc: "Elegant shimmer for special occasions", tags: ["Glossy", "Soft Glam"] },
  { img: product2, name: "Crystal Dream Set", desc: "Sparkling rhinestone accents", tags: ["Chrome", "Bridal"] },
  { img: product3, name: "Classic French Tips", desc: "Timeless French manicure style", tags: ["Minimal", "Everyday"] },
  { img: product4, name: "Floral Fantasy Set", desc: "Hand-painted floral art designs", tags: ["Floral", "Cute Luxe"] },
];

const BestsellersSection = () => (
  <section id="collection" className="section-padding bg-cream">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Featured Designs</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Our Most-Loved Collections
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {PRODUCTS.map((p, i) => (
          <AnimatedSection key={p.name} delay={i * 0.1}>
            <div className="group rounded-2xl overflow-hidden bg-background shadow-soft hover-lift cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name + " - Artistry by Tanya press-on nail design"}
                  loading="lazy"
                  width={640}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-sm font-semibold text-foreground mb-1">{p.name}</h3>
                <p className="font-body text-xs text-muted-foreground mb-3">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-blush/40 text-[10px] font-body text-foreground/70">{tag}</span>
                  ))}
                </div>
                <a
                  href="https://instagram.com/artistrybytanya__"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs text-primary font-medium hover:text-accent transition-colors"
                >
                  View Details →
                </a>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default BestsellersSection;
