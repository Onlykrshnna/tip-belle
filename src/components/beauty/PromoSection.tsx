import AnimatedSection from "./AnimatedSection";
import promoImg from "@/assets/promo-banner.jpg";

const PromoSection = () => (
  <section className="section-padding bg-cream overflow-hidden">
    <div className="container mx-auto px-4">
      <AnimatedSection>
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src={promoImg}
            alt="Artistry by Tanya loyalty card and special offers"
            loading="lazy"
            width={1280}
            height={640}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent flex items-center">
            <div className="p-8 md:p-16 max-w-lg">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-blush mb-3">Exclusive Perks</p>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
                Join Our Loyal Beauties Club
              </h2>
              <p className="font-body text-sm text-blush/90 mb-3">
                ✨ Loyal client discounts on repeat orders
              </p>
              <p className="font-body text-sm text-blush/90 mb-3">
                🌸 Early access to new collection drops
              </p>
              <p className="font-body text-sm text-blush/90 mb-6">
                💅 Custom set inquiry perks for returning clients
              </p>
              <a
                href="https://instagram.com/artistrybytanya__"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Follow for Updates
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default PromoSection;
