import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  { name: "Priya S.", text: "Best shawarma in Kuthambakkam! The milkshakes are heavenly too. Love the cozy ambiance.", rating: 5 },
  { name: "Ravi K.", text: "Amazing burgers and fresh juices. The staff is very friendly and the place is super clean.", rating: 5 },
  { name: "Anitha M.", text: "Royal Breeze is our family's go-to spot. Kids love the mocktails and the snacks are always fresh!", rating: 4 },
  { name: "Karthik R.", text: "The tea here is next level! Authentic masala chai with perfect spice balance. Highly recommend.", rating: 5 },
  { name: "Deepa V.", text: "Beautiful cafe with delicious food. The fruit display is so inviting. Great experience every time!", rating: 5 },
];

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-muted" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm uppercase tracking-[0.3em] mb-3">What People Say</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Customer Reviews</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-8 md:p-12 text-center shadow-lg"
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < reviews[current].rating ? "fill-gold text-gold" : "text-border"}
                />
              ))}
            </div>
            <p className="text-foreground font-body text-lg md:text-xl leading-relaxed italic mb-8">
              "{reviews[current].text}"
            </p>
            <p className="text-gold font-heading font-semibold text-lg">{reviews[current].name}</p>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-gold w-6" : "bg-border"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((c) => (c + 1) % reviews.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
