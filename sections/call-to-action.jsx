import { ArrowRightIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function CallToAction() {
    return (
        <motion.div
            className="flex flex-col max-w-5xl mt-40 px-6 mx-auto items-center justify-center text-center py-20 rounded-2xl glass"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 320, damping: 70 }}
        >
            <motion.h2
                className="text-2xl md:text-4xl font-medium"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70 }}
            >
                Vamos conversar sobre a sua imagem?
            </motion.h2>

            <motion.p
                className="mt-4 text-sm md:text-base max-w-md text-neutral-600 leading-relaxed"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 70 }}
            >
                Um primeiro passo leve e personalizado para entender sua história,
                suas necessidades e como sua imagem pode trabalhar a seu favor.
                Essa conversa inicial é <b>gratuita</b> e sem compromisso.
            </motion.p>

            <motion.a
                href='https://api.whatsapp.com/send/?phone=5521979953826&text=Olá, Suelen. Gostaria da sua ajuda para a transformação da minha imagem!'
                target='_blank'
                rel='noopener noreferrer'
                className="btn max-md:w-full glass py-3
                      flex items-center justify-center gap-2
                      text-center
                      transition-all duration-300 ease-out
                      hover:bg-green-500/5 hover:text-green-700
                      hover:shadow-md gap-2 mt-8"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70 }}
            >
                Iniciar Conversa
                <ArrowRightIcon className="size-4" />
            </motion.a>
        </motion.div>
    );
}
