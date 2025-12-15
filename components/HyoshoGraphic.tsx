
"use client";

import { motion } from "framer-motion";

export function HyoshoGraphic() {
    return (
        <div className="flex flex-row-reverse items-start gap-8 opacity-100 mix-blend-multiply pointer-events-none select-none">
            {/* Large Kanji "Form" */}
            <h1
                className="text-[20rem] font-serif font-bold leading-none tracking-tighter hidden md:block"
                style={{ writingMode: "vertical-rl" }}
            >
                形
            </h1>

            {/* Animated Geometric Column */}
            <div className="flex flex-col gap-0 border-x border-neutral-900/20">
                {Array.from({ length: 4 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-32 h-32 md:w-40 md:h-40 relative flex items-center justify-center border-b border-neutral-900/20 last:border-b-0 overflow-hidden"
                    >
                        {/* Base Square */}
                        <div className="absolute inset-2 border border-neutral-900/50" />

                        {/* Rotating Circle Group */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 20 + i * 5,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="w-[85%] h-[85%] rounded-full border border-neutral-900/50 flex items-center justify-center relative"
                        >
                            {/* Inner Square */}
                            <div className="w-[70%] h-[70%] border border-neutral-900/50 absolute" />

                            {/* Inner Rotated Square (Diamond) */}
                            <div className="w-[50%] h-[50%] bg-neutral-900/10 border border-neutral-900/50 rotate-45" />

                            {/* Center Text/Symbol simulation */}
                            <span className="text-xs font-bold text-neutral-900/50 rotate-[-45deg]">
                                {i % 2 === 0 ? "表象" : "現象"}
                            </span>
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

