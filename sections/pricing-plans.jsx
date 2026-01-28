import SectionTitle from "@/components/section-title";
import { CheckIcon, SparklesIcon, HeartHandshakeIcon, CrownIcon, ArchiveIcon, MonitorSmartphoneIcon} from "lucide-react";
import { 
    PaletteIcon,  
    ShoppingBagIcon, 
    DressIcon,
    CoatHangerIcon,
    WhatsappLogoIcon 
} from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function PricingPlans() {
    const ref = useRef([]);

    const data = [
  { 
    icon: SparklesIcon,
    title: "Análise de Estilo",
    price: "R$ 200",
    description: "Tenha coerência no seu próprio estilo.",
    ButonText: '',
    features: [
      "Diagnóstico de estilo atual",
      "Estratégia de adequação ou mudança",
      "Orientações práticas de uso",
      "Lista de compras personalizada",
      "Dossiê personalizado",
      "Atendimento online"
    ]
  },
  {
    icon: PaletteIcon,
    title: "Coloração Pessoal",
    price: "R$ 350",
    ButonText: '',
    description: "Identificação das cores que te valorizam.",
    features: [
      "Teste com tecidos",
      "Cartela de cores impressa",
      "Análise de maquiagens",
      "Teste de mechas para cabelo",
      "Dossiê completo",
      "Presencial – Campo Grande"
    ]
  },
  {
    icon: MonitorSmartphoneIcon,
    title: "Coloração Pessoal Digital",
    price: "R$ 179",
    ButonText: '',
    description: "Análise de coloração pessoal online.",
    features: [
      "Análise digital",
      "Cartela digital personalizada",
      "Guia de maquiagens e cabelo",
      "Reunião de entrega",
      "Pasta no Pinterest",
      "Dossiê digital"
    ]
  },
  {
    icon: CoatHangerIcon,
    title: "Montagem de Looks",
    price: "R$ 400",
    ButonText: '',
    description: "Looks criados com as roupas do seu closet.",
    features: [
      "Diagnóstico de estilo",
      "Diagnóstico de biotipo",
      "Média de 20 looks",
      "Lookbook personalizado",
      "Online ou presencial"
    ]
  },
  {
    icon: ShoppingBagIcon,
    title: "Personal Shopping",
    price: "R$ 500",
    ButonText: '',
    description: "Compras conscientes com acompanhamento.",

    features: [
      "Diagnóstico de estilo",
      "Análise de necessidade de compra",
      "Indicação de cores e imagem",
      "Até 4h de acompanhamento",
      "Online ou presencial"
    ]
  },
  {
    icon: ArchiveIcon,
    title: "Closet Cleaning",
    price: "R$ 1.300",
    ButonText: '',
    description: "Transformação completa do seu closet.",
    features: [
      "Closet Detox",
      "Closet cápsula",
      "Montagem de looks",
      "Lista de compras",
      "Online ou presencial"
    ]
  },
  {
    icon: HeartHandshakeIcon,
    title: "Consultoria Essencial",
    price: "R$ 1.500",
    ButonText: '',
    description: "Transformação completa de imagem.",
    features: [
      "Análise de estilo",
      "Coloração pessoal",
      "Closet Detox",
      "Montagem de looks",
      "Dossiê completo"
    ]
  },
  {
    icon: CrownIcon,
    title: "Consultoria Completa",
    price: "R$ 2.000",
    ButonText: '',
    description: "Transformação completa com acompanhamento.",
    features: [
      "Análise de estilo",
      "Coloração pessoal",
      "Closet Detox",
      "Montagem de looks",
      "Personal Shopping (4h)",
      "1 mês de suporte via WhatsApp"
    ]
  },
];

    return (
        <section id= "pacotes" className="mt-32">
            <SectionTitle
                title="Serviços de Consultoria"
                description="Atendimentos personalizados para alinhar sua imagem à sua essência, rotina e objetivos."
            />

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
                {data.map((item, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (ref.current[index] = el)}
                        className="group w-full max-w-80 glass p-6 rounded-xl hover:-translate-y-0.5 flex flex-col h-[420px]"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                        }}
                    >
 <div className="flex items-center gap-2 text-sm font-medium glass rounded-full px-3 py-1 w-max text-neutral-800  ml-auto">
        <item.icon className="size-4 shrink-0" />
        <span>{item.title}</span>
    </div>                       
 <div className="flex flex-col flex-1">
    <h3 className="mt-4 text-2xl font-semibold">
        {item.price}
    </h3>

    <p className="text-neutral-600 mt-3 min-h-[48px]">
        {item.description}
    </p>

    <a href={`https://api.whatsapp.com/send/?phone=5521979953826&text=${encodeURIComponent(
    `Olá, Suelen. Gostaria de saber mais sobre o serviço de ${item.title}.`
  )}`}  target="_blank"
        rel="noopener noreferrer"
        className={`btn max-md:w-full glass py-3
    flex items-center justify-center gap-2
    text-center
    transition-all duration-300 ease-out
    hover:bg-green-500/5 hover:text-green-700
    hover:shadow-md ${
    item.mostPopular ? "bg-white text-gray-800" : "glass"
  }`}
    >
      <WhatsappLogoIcon size={18} weight="fill" />
        {item.buttonText ?? "Falar com Suelen"}
    </a>
</div>
                        <div className="mt-6 flex flex-col gap-2 flex-1">
                            {item.features.map((feature, i) => (
                                <div key={i} className="flex items-start gap-2">
                                    <div className="rounded-full glass p-1">
                                        <CheckIcon className="size-3" strokeWidth={3} />
                                    </div>
                                    <p className="text-sm">{feature}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
