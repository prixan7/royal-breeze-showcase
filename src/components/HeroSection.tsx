import { motion } from "framer-motion";
import shopExterior from "@/assets/shop-exterior.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={shopExterior}
          alt="Royal Breeze storefront at night"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold font-body text-sm md:text-base uppercase tracking-[0.3em] mb-4"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-dark-foreground mb-6 leading-tight"
        >
          Royal <span className="text-gold italic">Breeze</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-dark-foreground/80 font-body text-lg md:text-xl mb-4 tracking-wide"
        >
          Tea • Juice • Burger • Mocktails • Shawarma
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex items-center justify-center gap-2 text-gold mb-8"
        >
          {"★★★★★".split("").map((s, i) => (
            <span key={i} className="text-xl">{i < 4 ? "★" : "☆"}</span>
          ))}
          <span className="text-dark-foreground/70 text-sm ml-2">4.7 Rating</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            Explore Menu
          </a>
          <a
            href="#contact"
            className="border-2 border-gold text-gold hover:bg-gold hover:text-gold-foreground font-body font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-lg transition-all duration-300"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-dark-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
