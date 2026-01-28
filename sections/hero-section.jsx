import { ArrowDownWideNarrow  } from "lucide-react";
import {    WhatsappLogoIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {

    return (
        <>
            <motion.div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none"
                initial={{ opacity: 0.4 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px]" />
                <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px]" />
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px]" />
            </motion.div>
            <motion.section className="flex flex-col items-center">
                <motion.div className="flex items-center gap-3 mt-32"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                </motion.div>
                <motion.h1 className="text-center text-4xl/13 md:text-6xl/19 mt-4 font-semibold tracking-tight max-w-3xl"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                  SUELEN VELASCO
                   
                </motion.h1>
                 <p3>A beleza está em transbordar a sua <b>essência</b></p3>
                <motion.p className="text-center text-gray-100 text-base/7 max-w-md mt-6"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
               >
                </motion.p>

                <motion.div className="flex flex-col md:flex-row max-md:w-full items-center gap-4 md:gap-3 mt-6"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    
                    <a
                    
                      href='https://api.whatsapp.com/send/?phone=5521979953826&text=Olá, Suelen. Gostaria da sua ajuda para a transformação da minha imagem!'
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" btn max-md:w-full glass py-3
                      flex items-center justify-center gap-2
                      text-center
                      transition-all duration-300 ease-out
                      hover:bg-green-500/5 hover:text-green-700
                      hover:shadow-md"
                      >
                         <WhatsappLogoIcon size={16} weight="fill" className="shrink-0" />
                            Falar com Suelen
                    </a>
                    <Link
                    href="/#etapas"
                    className="  relative overflow-hidden
                    btn max-md:w-full glass py-3
                    flex items-center justify-center
                    transition-all duration-300 ease-out
                    group"
                    >
                    <span
                      className="transition-all duration-300 ease-out
                        group-hover:opacity-0
                        group-hover:-translate-y-2"
                    >
                      Ver como funciona
                    </span>
                    <ArrowDownWideNarrow className="absolute
      size-4.5
      opacity-0
      translate-y-2
      transition-all duration-300 ease-out
      group-hover:opacity-100
      group-hover:translate-y-0" />
                    </Link>
                </motion.div>
            </motion.section>
        </>
    );
}