'use client';
import { DribbbleIcon, GithubIcon, LinkedinIcon } from "lucide-react";
import {FacebookLogoIcon, InstagramLogoIcon, WhatsappLogoIcon} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    const links = [
        
    ];
    return (
        <motion.footer className="flex flex-col items-center px-4 md:px-16 lg:px-24 justify-center w-full pt-16 mt-40 glass border-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <a href="/">
                <Image src='/assets/logo-foot.png' alt='logo' className='h-16 w-auto' width={205} height={48} />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-8 py-8">
                {links.map((link, index) => (
                    <Link key={index} href={link.href} className='transition hover:text-gray-300'>
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex items-center gap-6 pb-6">
                <a href="https://www.facebook.com/suelen.velasco" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:-translate-y-0.5 text-black transition-all duration-300">
                    <FacebookLogoIcon className="w-9 h-9" />
                </a>
                <a href="https://api.whatsapp.com/send/?phone=5521979953826&text=Olá, Suelen. Gostaria da sua ajuda para a transformação da minha imagem!"
                className="hover:-translate-y-0.5 text-black transition-all duration-300"
                target="_blank"
                rel="noopener noreferrer">
                    <WhatsappLogoIcon className="w-9 h-9" />
                </a>
                <a href="https://www.instagram.com/suelenvelasconsultoria" 
                className="hover:-translate-y-0.5 text-black transition-all duration-300"
                target="_blank"
                rel="noopener noreferrer">
                    <InstagramLogoIcon className="w-9 h-9" />
                </a>
            </div>
            <hr className="w-full border-white/20 mt-6" />
            <div className="flex flex-col md:flex-row items-center w-full justify-between gap-4 py-4">
                <p>Consultoria de Imagem</p>
                <p>Copyright © 2026 <a href="https://github.com/danielmiranda2" target="_blank">Por Daniel Miranda</a> • Distributed by <a href="https://themewagon.com" target="_blank">ThemeWagon</a>. All rights reservered.</p>
            </div>
        </motion.footer>
    );
};