import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import milkshake from "@/assets/menu-milkshake.jpg";
import mocktail from "@/assets/menu-mocktail.jpg";
import juice from "@/assets/menu-juice.jpg";

const drinks = [
  { name: "Fruit Milkshake", desc: "Creamy blend of seasonal fruits with whipped cream", price: "₹100", img: milkshake },
  { name: "Sunset Mocktail", desc: "Vibrant layered mocktail with mint & citrus", price: "₹80", img: mocktail },
  { name: "Fresh Orange Juice", desc: "Freshly squeezed with no added sugar", price: "₹60", img: juice },
];

const DrinksSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="drinks" className="py-24 bg-muted" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Refreshing & Chilled</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Best Selling Drinks</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {drinks.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-heading text-xl font-bold text-dark-foreground">{item.name}</h3>
                  <p className="text-dark-foreground/70 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <span className="text-gold font-heading font-bold text-xl">{item.price}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Fresh Daily</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DrinksSection;
