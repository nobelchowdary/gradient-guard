"use client";

import { motion } from "framer-motion";

export function AgentVisualizer({ status }: { status: "idle" | "scanning" | "fixing" | "completed" }) {
    const getColor = () => {
        switch (status) {
            case "idle": return "#0ea5e9"; // Sky blue
            case "scanning": return "#00ff9d"; // Neon Green
            case "fixing": return "#eab308"; // Yellow
            case "completed": return "#a855f7"; // Purple
            default: return "#0ea5e9";
        }
    };

    const color = getColor();

    return (
        <div className="relative flex items-center justify-center w-64 h-64">
            {/* Core */}
            <motion.div
                animate={{
                    scale: status === "scanning" ? [1, 1.2, 1] : 1,
                    opacity: [0.8, 1, 0.8],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 rounded-full blur-xl absolute"
                style={{ backgroundColor: color }}
            />

            <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-20 h-20 rounded-full glass-panel border border-white/20 relative z-10 flex items-center justify-center shadow-lg"
                style={{ borderColor: color }}
            >
                <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full" style={{ backgroundColor: color, opacity: 0.8 }} />
                </div>
            </motion.div>

            {/* Orbitals */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute w-40 h-40 rounded-full border border-dashed border-white/10"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-56 h-56 rounded-full border border-dotted border-white/5"
            />

            {/* Scanning Effect */}
            {status === "scanning" && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full rounded-full border-t-2 border-transparent"
                        style={{ borderTopColor: color }}
                    />
                </div>
            )}
        </div>
    );
}
