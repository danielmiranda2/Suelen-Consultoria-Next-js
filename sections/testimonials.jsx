import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Testimonials() {

    const ref = useRef([]);

    const data = [
        {
            review: 'Fiz uma tarde de colometria junto com minha mãe e minha cunhada, e foi simplesmente maravilhosa! 💕 Foi um momento de muito autoconhecimento, aprendizado e conexão entre nós...',
            name: 'Aimee Nagase',
            rating: 5,
            image: '/assets/testimonal2.png',
        },
        {
            review: 'Amei a consultoria com a Suelen, mudou a minha perspectiva de estilo...',
            name: 'Sthefany Nobrega Xisto',
            rating: 5,
            image: '/assets/testimonal3.png',
        },
        {
            review: 'Fiz minha análise de coloração com a Suelen. Além de querida e atenciosa...',
            name: 'Camilla Pinheiro Cardozo',
            rating: 5,
            image: '/assets/testimonal4.png',
        },
        {
            review: "A Suelen é maravilhosa, muito atenciosa e profissional, eu simplesmente amei 💖",
            name: 'Andresa Pires',
            rating: 5,
            image: '/assets/testimonal5.png',
        },
        {
            review: 'Profissionalismo e dedicação. Atendimento personalizado com muito carinho.',
            name: 'Vanessa Carvalho',
            rating: 5,
        },
        {
            review: 'Conheci o trabalho da Suelen Velasco Consultoria de Imagem e Coloração Pessoal e só tenho elogios!',
            name: 'Lohane Alexia',
            rating: 5,
        },
    ];

    return (
        <section className="mt-32 flex flex-col items-center">
            <SectionTitle
                title="O que dizem nossas clientes"
                description="Relatos reais de mulheres que viveram uma experiência de autoconhecimento, estilo e transformação."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.map((item, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (ref.current[index] = el)}
                        className="w-full max-w-88 space-y-5 rounded-xl glass p-6 hover:-translate-y-1"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                        }}
                        onAnimationComplete={() => {
                            const card = ref.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1 text-yellow-500 text-sm">
                                {"★".repeat(item.rating)}
                            </div>

                            {item.image && (
                                <img
                                    className="size-10 rounded-full object-cover"
                                    src={item.image}
                                    alt={item.name}
                                />
                            )}
                        </div>

                        <p className="text-sm leading-relaxed line-clamp-4">
                            “{item.review}”
                        </p>

                        <p className="text-sm font-medium text-neutral-600">
                            — {item.name}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
