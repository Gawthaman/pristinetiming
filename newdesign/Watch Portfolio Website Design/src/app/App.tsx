import { WatchCard } from "./components/WatchCard";
import { motion } from "motion/react";

export default function App() {
  const watches = [
    {
      imageUrl: "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      name: "Heritage Chronograph",
      collection: "Classic Collection",
      description: "A timeless masterpiece featuring a hand-assembled mechanical movement with 42-hour power reserve."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1618215650148-e8e61eae521c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      name: "Dress Watch Élégance",
      collection: "Signature Series",
      description: "Refined elegance in rose gold with a guilloché dial, embodying understated sophistication."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1670404160620-a3a86428560e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      name: "Sportive Automatic",
      collection: "Modern Line",
      description: "Contemporary design meets traditional craftsmanship in this versatile automatic timepiece."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      name: "Moonphase Prestige",
      collection: "Complications",
      description: "An intricate moon phase complication within a sleek case, showcasing horological artistry."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1600003014608-c2ccc1570a65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      name: "Minimalist Bauhaus",
      collection: "Design Icons",
      description: "Clean lines and perfect proportions define this modernist interpretation of classic watchmaking."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl tracking-wider"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            PRISTINE TIMING
          </motion.h1>

          <nav className="flex gap-12">
            <a href="#collection" className="text-sm tracking-[0.1em] uppercase hover:text-accent transition-colors">
              Collection
            </a>
            <a href="#philosophy" className="text-sm tracking-[0.1em] uppercase hover:text-accent transition-colors">
              Philosophy
            </a>
            <a href="#contact" className="text-sm tracking-[0.1em] uppercase hover:text-accent transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="mb-4">
            <span className="text-accent text-sm tracking-[0.2em] uppercase">Bespoke Horology</span>
          </div>
          <h2 className="text-7xl mb-8 leading-[1.1]" style={{ fontFamily: 'var(--font-serif)', fontWeight: 300 }}>
            Timeless craftsmanship,<br />refined for eternity
          </h2>
          <p className="text-lg leading-relaxed opacity-70 font-light max-w-2xl">
            Each timepiece is meticulously handcrafted in our atelier, where traditional horological artistry
            meets contemporary design sensibility. Every watch tells a story of precision, passion, and timeless elegance.
          </p>
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h4 className="text-[11px] tracking-[0.2em] mb-4 opacity-60">Featured Works</h4>
          <h2 className="text-5xl" style={{ fontFamily: 'var(--font-serif)', fontWeight: 300 }}>
            The Collection
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {watches.map((watch, index) => (
            <WatchCard key={index} {...watch} index={index} />
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h4 className="text-[11px] tracking-[0.2em] mb-4 opacity-60">Our Philosophy</h4>
              <h2 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)', fontWeight: 300 }}>
                Art in motion
              </h2>
              <div className="space-y-6 text-base leading-relaxed opacity-70 font-light">
                <p>
                  For over a decade, we have dedicated ourselves to the noble art of watchmaking,
                  creating pieces that transcend mere timekeeping to become wearable works of art.
                </p>
                <p>
                  Every component is carefully selected, every movement meticulously assembled by hand.
                  We believe in the marriage of aesthetic purity and mechanical excellence, where form
                  and function exist in perfect harmony.
                </p>
                <p>
                  Our commitment is not to quantity, but to the enduring quality that defines true luxury.
                  Each watch that leaves our atelier carries with it a legacy of craftsmanship and a
                  promise of timeless elegance.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="aspect-[4/5] bg-secondary flex items-center justify-center"
            >
              <div className="text-center px-12">
                <div className="w-px h-16 bg-accent mx-auto mb-8"></div>
                <h3 className="text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                  Limited Edition
                </h3>
                <p className="text-sm tracking-[0.15em] uppercase opacity-60">
                  Exclusively crafted<br />in numbered series
                </p>
                <div className="w-px h-16 bg-accent mx-auto mt-8"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>PRISTINE TIMING</h3>
              <p className="text-sm leading-relaxed opacity-60 font-light">
                Bespoke timepieces crafted<br />with uncompromising attention<br />to detail and artistry.
              </p>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.2em] mb-4 opacity-60">Visit</h4>
              <p className="text-sm leading-relaxed opacity-70 font-light">
                By appointment only<br />
                Geneva, Switzerland
              </p>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.2em] mb-4 opacity-60">Inquiries</h4>
              <p className="text-sm leading-relaxed opacity-70 font-light">
                contact@pristinetiming.com<br />
                +41 22 XXX XXXX
              </p>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-border text-center">
            <p className="text-xs tracking-[0.15em] uppercase opacity-40">
              © 2026 Pristine Timing. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}