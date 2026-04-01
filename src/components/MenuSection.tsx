import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import menuShawarma from "@/assets/menu-shawarma.jpg";
import menuBurger from "@/assets/menu-burger.jpg";
import menuTea from "@/assets/menu-tea.jpg";

const menuItems = [
  { name: "Chicken Shawarma", desc: "Crispy golden wrap with fresh veggies & special sauce", price: "₹120", img: menuShawarma, tag: "Best Seller" },
  { name: "Classic Cheese Burger", desc: "Juicy patty with melted cheese, lettuce & tomato", price: "₹150", img: menuBurger, tag: "Popular" },
  { name: "Masala Chai", desc: "Traditional spiced tea with cardamom & cinnamon", price: "₹30", img: menuTea, tag: "Signature" },
];

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">Our Specialties</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Featured Menu</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading text-xl font-semibold text-foreground">{item.name}</h3>
                  <span className="text-gold font-heading font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm font-body leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
