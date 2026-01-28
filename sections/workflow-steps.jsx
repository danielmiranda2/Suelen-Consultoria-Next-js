import { motion } from "framer-motion";
import SectionTitle from "@/components/section-title";
import { ExternalLinkIcon } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Diagnóstico & Escuta",
        description:
            "Iniciamos com uma conversa profunda para entender sua história, seus objetivos e as dores que você sente em relação à sua imagem pessoal ou profissional.",
        link: "#!",
        image: "/assets/workflow1.png",
    },
    {
        id: 2,
        title: "Análise na Prática",
        description:
            "A partir desse diagnóstico, realizamos análises técnicas práticas de estilo, coloração, proporção e closet.",
        link: "#!",
        image: "/assets/workflow2.png",
    },
    {
        id: 3,
        title: "Alinhamento & Direcionamento",
        description:
            "Ao longo do processo, realizamos encontros estratégicos para ajustar caminhos, esclarecer dúvidas e garantir que cada decisão faça sentido para você.",
        link: "#!",
        image: "/assets/workflow3.png",
    },
    {
        id: 4,
        title: "Entrega & Aplicação",
        description:
            "Você recebe um portfólio personalizado com orientações práticas de cores, estilos, combinações e referências visuais para aplicar no seu dia a dia com segurança e autenticidade.",
        link: "#!",
        image: "/assets/workflow4.png",
    },
];

export default function WorkflowSteps() {
    return (
        <section id="etapas" className="mt-32 relative">
            <SectionTitle
    title="Um processo pensado para revelar sua essência"
    description="Uma jornada estruturada e personalizada para alinhar imagem, identidade e objetivos com autenticidade."
/>

            <motion.div className="relative space-y-20 md:space-y-30 mt-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex-col items-center hidden md:flex absolute left-1/2 -translate-x-1/2">
                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        01
                    </p>
                    <div className="h-72 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent" />
                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        02
                    </p>
                    <div className="h-72 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent" />
                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        03
                    </p>
                       <div className="h-72 w-0.5 bg-gradient-to-b from-transparent via-white to-transparent" />
                    <p className="flex items-center justify-center font-medium my-10 aspect-square bg-black/15 p-2 rounded-full">
                        04
                    </p>
                    
                </div>
                {steps.map((step, index) => (
                    <motion.div key={index} className={`flex items-center justify-center gap-6 md:gap-20 ${index % 2 !== 0 ? 'flex-col md:flex-row-reverse' : 'flex-col md:flex-row'}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <img src={step.image} alt="step" className="flex-1 h-auto w-full max-w-sm rounded-2xl" />
                        <div key={index} className="flex-1 flex flex-col gap-6 md:px-6 max-w-md">
                            <h3 className="text-2xl font-medium">
                                {step.title}
                            </h3>
                            <p className="text-gray-700 text-sm/6 pb-2">
                                {step.description}
                            </p>
                            {/* <a href={step.link} className="flex items-center gap-2">
                                Learn More
                                <ExternalLinkIcon className="size-4" />
                            </a> */}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
