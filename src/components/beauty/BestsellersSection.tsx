import AnimatedSection from "./AnimatedSection";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const PRODUCTS = [
  { img: product1, name: "Rose Gold Luxe Set", desc: "Elegant shimmer for special occasions", price: "₹499" },
  { img: product2, name: "Crystal Dream Set", desc: "Sparkling rhinestone accents", price: "₹599" },
  { img: product3, name: "Classic French Tips", desc: "Timeless French manicure style", price: "₹399" },
  { img: product4, name: "Floral Fantasy Set", desc: "Hand-painted floral art designs", price: "₹549" },
];

const BestsellersSection = () => (
  <section id="collection" className="section-padding bg-cream">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Bestsellers</p>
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
                  alt={p.name + " - premium press-on nail set"}
                  loading="lazy"
                  width={640}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-sm font-semibold text-foreground mb-1">{p.name}</h3>
                <p className="font-body text-xs text-muted-foreground mb-3">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-accent">{p.price}</span>
                  <button className="btn-primary text-[10px] px-5 py-2">Add to Cart</button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default BestsellersSection;
