import SectionTitle from "@/components/section-title";
import { LaptopMinimalCheck, MonitorSmartphone, Handbag, Shirt, ZapIcon } from "lucide-react";
import { 
    PaletteIcon, 
    DeviceMobileCameraIcon, 
    ShoppingBagIcon, 
    DressIcon, 
    RulerIcon, 
    SparkleIcon, 
    SuitcaseRollingIcon, 
    CameraIcon, 
    WindIcon 
} from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Features() {

    const refs = useRef([]);

    const featuresData = [
        {
            icon: PaletteIcon,
            title: "Coloração Pessoal",
            description: "Encontramos as cores que já estão na sua beleza para trazê-las ao seu vestir, acessórios e maquiagem.",
        },
        {
            icon: MonitorSmartphone, 
            title: "Coloração Digital",
            description: "Análise técnica realizada de forma remota, mantendo a precisão na identificação da sua cartela ideal.",
        },
        {
            icon: DressIcon, 
            title: "Análise de Estilo",
            description: "Identificamos sua essência para que você se expresse de forma autêntica e confiante.",
        },
        {
            icon: RulerIcon,
            title: "Proporção Corporal",
            description: "Identificamos cortes e modelos que valorizam sua silhueta de forma harmônica.",
        },
        {
            icon: WindIcon, 
            title: "Close Detox",
            description: "Organização e otimização do guarda-roupa: mantemos o que faz sentido e liberamos o que não te serve mais. Além de montar looks e criar uma lista de novas compras.",
        },
        {
            icon: ShoppingBagIcon,
            title: "Personal Shopping",
            description: "Curadoria assertiva de peças para renovar seu closet sem desperdícios.",
        },
    ];

    return (
        <section id="servicos" className="mt-32">
            <SectionTitle
                title="Serviços"
        ></SectionTitle>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 px-6">
                {featuresData.map((feature, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (refs.current[index] = el)}
                        className="hover:-translate-y-0.5 p-6 rounded-xl space-y-4 glass max-w-80 w-full h-64 flex flex-col"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                            mass: 1
                        }}
                        onAnimationComplete={() => {
                            const card = refs.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <feature.icon className="size-8.5" />
                        <h3 className="text-base font-medium">
                            {feature.title}
                        </h3>
                        <p className="text-black-100 max-h-20 overflow-y-auto pr-1 scroll-hidden">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
