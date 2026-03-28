import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="container mx-auto px-4 max-w-5xl">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Get In Touch</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            We'd Love to Hear from You
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="font-body text-xs text-muted-foreground mb-1 block">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground mb-1 block">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground mb-1 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Send className="w-4 h-4" /> Send Inquiry
              </button>
            </form>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-foreground mb-2">Message on WhatsApp</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">Quick inquiries and custom requests — just a message away.</p>
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 text-xs"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-foreground mb-2">Follow & DM on Instagram</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">Browse our latest designs and send us a message on Instagram.</p>
                <a
                  href="https://instagram.com/artistrybytanya__"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2 text-xs"
                >
                  @artistrybytanya__
                </a>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-foreground mb-2">Shipping Info</h3>
                <p className="font-body text-sm text-muted-foreground">PAN India Shipping Available</p>
                <p className="font-body text-sm text-muted-foreground">Prepaid Orders Only · No COD</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
