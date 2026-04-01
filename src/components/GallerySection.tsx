import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import shopExterior from "@/assets/shop-exterior.png";
import shopInterior from "@/assets/shop-interior.png";
import menuBurger from "@/assets/menu-burger.jpg";
import menuShawarma from "@/assets/menu-shawarma.jpg";
import menuMilkshake from "@/assets/menu-milkshake.jpg";
import menuMocktail from "@/assets/menu-mocktail.jpg";

const images = [
  { src: shopExterior, alt: "Royal Breeze storefront" },
  { src: shopInterior, alt: "Fresh fruits counter" },
  { src: menuBurger, alt: "Gourmet burger" },
  { src: menuShawarma, alt: "Chicken shawarma" },
  { src: menuMilkshake, alt: "Fruit milkshake" },
  { src: menuMocktail, alt: "Colorful mocktails" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="gallery" className="py-24 bg-background" ref={ref}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Visual Tour</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Our Gallery</h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden rounded-xl cursor-pointer group aspect-square"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-all duration-300 flex items-center justify-center">
                  <span className="text-dark-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body text-sm uppercase tracking-wider">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-dark-foreground hover:text-gold transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GallerySection;
