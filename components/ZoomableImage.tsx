"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { clsx } from "clsx";
import { X, ZoomIn } from "lucide-react";

interface ZoomableImageProps extends ImageProps {
    alt: string;
    className?: string;
    zoomable?: boolean;
}

export function ZoomableImage({
    src,
    alt,
    className,
    zoomable = true,
    ...props
}: ZoomableImageProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div
                className={clsx(
                    "relative overflow-hidden group w-full h-full",
                    zoomable ? "cursor-zoom-in" : "",
                    className
                )}
                onClick={() => zoomable && setIsOpen(true)}
            >
                <Image
                    src={src}
                    alt={alt}
                    {...props}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {zoomable && (
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="bg-white/90 text-neutral-900 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm flex items-center gap-2 shadow-sm">
                            <ZoomIn size={14} />
                            View
                        </span>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-md p-4 sm:p-8 cursor-zoom-out"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.button
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-6 right-6 p-2 bg-neutral-100 hover:bg-neutral-200 rounded-full text-neutral-900 transition-colors z-50"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsOpen(false);
                            }}
                        >
                            <X size={24} />
                        </motion.button>
                        <motion.div
                            layoutId={`image-${src}`}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing
                        >
                            <Image
                                src={src}
                                alt={alt}
                                fill
                                className="object-contain"
                                quality={100}
                                priority
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
