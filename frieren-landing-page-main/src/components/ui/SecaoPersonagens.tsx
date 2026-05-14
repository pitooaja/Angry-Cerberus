import { motion } from "framer-motion";
import CardPersonagem from "../ui/CardPersonagem";

export default function SecaoPersonagens() {
  const letters = "Characters".split("");

  return (
    <>
      <div className="bg-black gap-5 justify-center py-10">
        <h2 id="personagens" className="text-amber-50 text-7xl font-bold text-center">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
              whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.1,
                delay: i * 0.1, // progressive delay
                type: "spring",
                stiffness: 20,
              }}
              viewport={{ once: false }}
            >
              {letter}
            </motion.span>
          ))}
        </h2>

        <div className="flex gap-3 justify-center py-20">
          <CardPersonagem
            nome="Frieren"
            descricao="An elf mage who explores the world with calmness and wisdom."
            imagem="/Frierenfoto.jpeg"
            tags={["Mage", "Elf", "Adventurer"]}
          />
          <CardPersonagem
            nome="Fern"
            descricao="A human mage who travels the world with Frieren."
            imagem="/Fern.jpeg"
            tags={["Mage", "Human", "Adventurer"]}
          />
          <CardPersonagem
            nome="Stark"
            descricao="A brave human warrior who joins Frieren and Fern on their journey."
            imagem="/Stark.jpeg"
            tags={["Warrior", "Human", "Adventurer"]}
          />
        </div>
      </div>
    </>
  );
}