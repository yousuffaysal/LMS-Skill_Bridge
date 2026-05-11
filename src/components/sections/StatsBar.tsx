"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const stats = [
    { value: "500+", label: "Expert Tutors" },
    { value: "12K+", label: "Students Taught" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "50+", label: "Subjects Covered" },
];

export function StatsBar() {
    return (
        <section className="bg-background relative border-y border-border/50 py-12 overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
            <div className="container mx-auto px-4 relative z-10">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
                >
                    {stats.map((stat, i) => (
                        <motion.div key={stat.label} variants={fadeUp} custom={i * 0.1}>
                            <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default StatsBar;
