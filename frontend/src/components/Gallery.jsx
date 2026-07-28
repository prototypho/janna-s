import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GALLERY } from "../data";

function GalleryItem({ item, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // alternate parallax direction/intensity for editorial feel
  const dir = index % 2 === 0 ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], [40 * dir, -40 * dir]);

  return (
    <motion.figure
      ref={ref}
      style={{ y }}
      className={`group relative overflow-hidden ${item.tall ? "row-span-2" : ""}`}
      data-testid={`gallery-item-${index}`}
    >
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full overflow-hidden"
      >
        <img
          src={item.url}
          alt={item.caption}
          className={`w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-105 ${
            item.tall ? "h-[560px] md:h-[720px]" : "h-[340px] md:h-[420px]"
          }`}
        />
      </motion.div>
      <figcaption className="absolute bottom-4 left-4 text-xs tracking-[0.2em] uppercase text-pearl opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-difference">
        {item.caption}
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section id="portfolio" className="bg-pearl py-24 md:py-36" data-testid="portfolio">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-14 md:mb-20">
          <h2 className="font-serif font-light text-5xl md:text-7xl tracking-tight leading-none">
            Das <span className="italic text-stone">Portfolio</span>
          </h2>
          <p className="hidden md:block text-xs tracking-[0.25em] uppercase text-muted mb-2">
            Ausgewählte Aufnahmen
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-min">
          {GALLERY.map((item, i) => (
            <GalleryItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
