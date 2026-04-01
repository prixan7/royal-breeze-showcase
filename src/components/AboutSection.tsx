import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import shopInterior from "@/assets/shop-interior.png";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={shopInterior}
                alt="Inside Royal Breeze"
                loading="lazy"
                className="w-full h-80 lg:h-[28rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-lg hidden md:block">
              <p className="font-heading text-3xl font-bold">4.7</p>
              <p className="font-body text-xs uppercase tracking-wider">Star Rating</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Our Story</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Royal Breeze
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Nestled in the heart of Kuthambakkam, Tamil Nadu, Royal Breeze is more than just a cafe — it's a destination for food lovers who appreciate quality, freshness, and flavor.
              </p>
              <p>
                From our signature masala chai and freshly squeezed juices to our crispy shawarma wraps and gourmet burgers, every item is crafted with love using the finest ingredients.
              </p>
              <p>
                Our vibrant fruit displays and warm, inviting atmosphere make every visit a delightful experience. Whether you're craving a quick snack or a refreshing drink, Royal Breeze is your perfect stop.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
              {[
                { num: "50+", label: "Menu Items" },
                { num: "1000+", label: "Happy Customers" },
                { num: "Fresh", label: "Daily Prep" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-heading text-2xl md:text-3xl font-bold text-gold">{stat.num}</p>
                  <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
