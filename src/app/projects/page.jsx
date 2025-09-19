"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "animate.css";
import Cursor from "@/components/Cursor";

export default function ProjectsPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const projects = [
        {
            title: "MNTN",
            description:
                "An educational platform with interactive teaching materials is under development.",
            url: "https://mntn-lyart.vercel.app/",
            delay: 0.2,
        },
        {
            title: "INVOICE",
            description:
                "internet ishlamayapti",
            url: "https://8-oy-imtihon-phi.vercel.app/",

            delay: 0.4,
        },
        {
            title: "TODO",
            description: "todo listlar toplami ",
            url: "https://8-oy-7-dars-mu.vercel.app/",
            delay: 0.4,
        },
        {
            title: "Confy ",
            description: "kichik onlayn dokon barcha joyi ishledi ",
            url: "https://7-oy-6-dars-confy.netlify.app/",
            delay: 0.2,
        },
        {
            title: "X pense",
            description: "eng birinchi loyham ",
            url: "https://3-oyimtihoni.netlify.app/",
            widht: "full",
            delay: 0.2,
        },
    ];

    return (
        <section className="min-h-screen  from-slate-50 to-slate-100 py-10">
            <Cursor />
            <div className="container mx-auto px-4">
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 animate__animated animate__fadeInDown">
                    Loyihalarim
                </h1>
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: project.delay }}
                            className={`bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${project.widht ? "col-span-2" : ""
                                }`}
                        >
                            <div className="p-4">
                                <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                            </div>
                            <div className="relative h-[600px] w-full border-t">
                                <iframe
                                    src={project.url}
                                    className="absolute inset-0 w-full h-full"
                                    style={{ border: "none" }}
                                    title={project.title}
                                />
                            </div>
                            <div className="p-4 bg-gray-50 flex items-center gap-5">
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                                >
                                    Loyihani ko'rish →
                                </a>
                                {project.oldUrl && (
                                    <a
                                        href={project.oldUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                                    >
                                        Eski holatini ko'rish →
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
