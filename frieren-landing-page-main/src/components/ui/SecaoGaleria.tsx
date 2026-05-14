import { motion } from "framer-motion";
import AssimetricPhotos from "./AssimetricPhotos";

export default function GallerySection() {
  const letters = "Gallery".split("");

  return (
    <>
      <div className="w-full h-screen bg-black flex flex-col text-center pt-25">
        <h2 id="galeria" className="text-amber-50 text-7xl font-bold">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
              // Use whileInView to animate when the element is visible
              whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.1,
                delay: i * 0.1, // progressive delay
                type: "spring",
                stiffness: 20,
              }}
              // viewport once so the animation occurs only the first time
              viewport={{ once: true }}
            >
              {letter}
            </motion.span>
          ))}
        </h2>
        <AssimetricPhotos />
      </div>
    </>
  );
}