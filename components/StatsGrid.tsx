"use client";

import { motion } from "framer-motion";

interface StatItem {
    label: string;
    value: string;
}

const stats: StatItem[] = [
    { label: "Design products", value: "for 12 years" },
    { label: "Contributed to", value: "over 40+ projects as a primary designer" },
    { label: "Shipped", value: "12 products" },
    { label: "Created", value: "2 design systems that are in use and still scaling" },
    { label: "Managing design team", value: "2+ years" },
    { label: "Hired", value: "30+ designers and researchers" },
    { label: "Mentored", value: "30+ designers in and outside of the work" },
    { label: "Have", value: "2 cats" },
];

export function StatsGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
            {stats.map((stat, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-white p-6 flex flex-col justify-between h-40"
                >
                    <span className="text-neutral-500 text-xs uppercase tracking-wider">
                        {stat.label}
                    </span>
                    <span className="text-xl md:text-2xl font-medium leading-tight mt-2">
                        {stat.value}
                    </span>
                </motion.div>
            ))}
        </div>
    );
}
