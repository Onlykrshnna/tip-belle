import AnimatedSection from "./AnimatedSection";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import product1 from "@/assets/product-1.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import aboutImg from "@/assets/about-beauty.jpg";

const IMAGES = [
  { src: gallery1, alt: "Artistry by Tanya nail art flat lay", span: "col-span-2 row-span-2" },
  { src: product1, alt: "Luxury press-on nail packaging" },
  { src: product3, alt: "French tip press-on nails close-up" },
  { src: gallery2, alt: "Pink press-on nail collection" },
  { src: product4, alt: "Floral nail art design by Artistry by Tanya" },
  { src: aboutImg, alt: "Artistry by Tanya workspace and nail designs", span: "col-span-2" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-cream">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Lookbook</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Beauty in Every Detail
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
        {IMAGES.map((img, i) => (
          <AnimatedSection key={i} delay={i * 0.08} className={img.span || ""}>
            <div className="h-full rounded-2xl overflow-hidden group cursor-pointer relative">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
                <span className="font-body text-xs text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wider uppercase">
                  View
                </span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
