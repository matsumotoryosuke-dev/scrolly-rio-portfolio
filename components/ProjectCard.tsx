"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { clsx } from "clsx";

interface ProjectCardProps {
    title: string;
    role: string;
    period: string;
    summary: string;
    children: React.ReactNode;
}

export function ProjectCard({
    title,
    role,
    period,
    summary,
    children,
}: ProjectCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            layout
            onClick={() => setIsOpen(!isOpen)}
            className={clsx(
                "cursor-pointer group relative overflow-hidden bg-white border border-neutral-200 transition-colors hover:border-neutral-400",
                isOpen ? "ring-1 ring-neutral-900 border-neutral-900" : ""
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
        >
            <motion.div layout className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <motion.h3
                            layout="position"
                            className="text-2xl md:text-3xl font-bold tracking-tight mb-2"
                        >
                            {title}
                        </motion.h3>
                        <motion.div
                            layout="position"
                            className="flex flex-wrap gap-x-4 text-sm text-neutral-500 uppercase tracking-widest"
                        >
                            <span>{role}</span>
                            <span>{period}</span>
                        </motion.div>
                    </div>
                    <motion.button
                        layout="position"
                        className="p-2 rounded-full bg-neutral-100 group-hover:bg-neutral-200 transition-colors"
                    >
                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </motion.button>
                </div>

                <motion.p
                    layout="position"
                    className="text-lg text-neutral-600 max-w-2xl leading-relaxed"
                >
                    {summary}
                </motion.p>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="border-t border-neutral-100 bg-neutral-50"
                    >
                        <div className="p-6 md:p-8 cursor-auto" onClick={(e) => e.stopPropagation()}>
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
