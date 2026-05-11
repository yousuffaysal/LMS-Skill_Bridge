"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, ChevronDown, Star, Zap, Users, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import {
  fadeUp,
  slideLeft,
  slideRight,
  staggerContainer,
} from "@/lib/animations";

// Dynamic import: prevents SSR crash for WebGL canvas
const Hero3DScene = dynamic(() => import("./Hero3DScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

// ─── Fallback while 3D loads ───────────────────────────────────────────────────
function SceneFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-56 h-56">
        {/* Animated placeholder orbs */}
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <div className="absolute inset-4 rounded-full bg-accent/20 animate-pulse" />
        <div className="absolute inset-8 rounded-full bg-primary/20 animate-ping [animation-delay:0.5s]" />
        <div className="absolute inset-[50%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full gradient-btn animate-pulse" />
      </div>
    </div>
  );
}

// ─── Stat mini-chip ────────────────────────────────────────────────────────────
interface StatChipProps {
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  delay: number;
}

function StatChip({ icon: Icon, label, value, color, delay }: StatChipProps) {
  return (
    <motion.div
      variants={fadeUp}
      custom={delay}
      className="flex items-center gap-3 rounded-2xl border border-white/10 glass-card px-4 py-3 bg-white/5"
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div>
        <p className="text-white/50 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-white font-bold font-display text-sm">{value}</p>
      </div>
    </motion.div>
  );
}

// ─── Scroll indicator ──────────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.6 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-white/40 text-xs tracking-widest uppercase font-bold">Scroll</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5 text-white/30" />
      </motion.div>
    </motion.div>
  );
}

// ─── Main Hero Component ───────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-gradient">
      {/* ── Background decorations ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: "52px 52px",
          }}
        />
        {/* Radial glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-screen py-24">

          {/* ── LEFT: Text & CTAs ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0}>
              <motion.span
                animate={{
                  boxShadow: [
                    "0 0 0px 0px rgba(var(--primary-glow), 0)",
                    "0 0 20px 6px rgba(var(--primary-glow), 0.35)",
                    "0 0 0px 0px rgba(var(--primary-glow), 0)",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm text-primary font-bold tracking-wide backdrop-blur-sm shadow-[0_0_15px_rgba(45,212,191,0.2)]"
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                #1 Platform for Expert Tutoring
              </motion.span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={slideLeft}
              custom={0.1}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg"
            >
              Master Any
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent drop-shadow-none">
                Skill
              </span>{" "}
              with
              <br />
              Expert{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary drop-shadow-none">
                Tutors
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              custom={0.25}
              className="text-white/80 text-lg md:text-xl max-w-lg leading-relaxed font-medium"
            >
              Personalized 1-on-1 sessions with world-class educators. Flexible
              scheduling, verified experts, and measurable results — all in one
              platform.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={0.4}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              {/* Primary CTA */}
              <Button
                size="lg"
                className="relative group rounded-full px-8 py-6 text-lg font-bold border-0 text-white overflow-hidden gradient-btn shadow-[0_0_30px_rgba(45,212,191,0.4)]"
                asChild
              >
                <Link href={ROUTES.REGISTER}>
                  <span className="relative z-10 flex items-center gap-2">
                    Start Learning Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Hover shimmer */}
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                </Link>
              </Button>

              {/* Secondary CTA — Watch Demo */}
              <Button
                size="lg"
                variant="ghost"
                className="group rounded-full px-8 py-6 text-lg font-bold text-white border-2 border-white/20 hover:border-white/50 hover:bg-white/10 glass-card"
              >
                <Play className="w-5 h-5 mr-2 fill-white group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Mini stat chips */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-3 pt-4"
            >
              <StatChip
                icon={Users}
                label="Students"
                value="12,400+"
                color="bg-primary/50 backdrop-blur-md"
                delay={0.55}
              />
              <StatChip
                icon={Star}
                label="Avg Rating"
                value="4.9 / 5.0"
                color="bg-amber-500/50 backdrop-blur-md"
                delay={0.65}
              />
              <StatChip
                icon={Zap}
                label="Live Now"
                value="340 Sessions"
                color="bg-accent/50 backdrop-blur-md"
                delay={0.75}
              />
            </motion.div>
          </motion.div>

          {/* ── RIGHT: 3D Scene ── */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="relative h-[480px] lg:h-[640px] w-full"
          >
            {/* Scene glow backdrop */}
            <div className="absolute inset-0 rounded-3xl bg-white/5 backdrop-blur-sm glass-card border-white/10 hidden md:block" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/20 blur-[80px] pointer-events-none" />

            {/* 3D canvas — hidden on very small screens, shown md+ */}
            <div className="hidden sm:block w-full h-full relative z-10">
              <Suspense fallback={<SceneFallback />}>
                <Hero3DScene />
              </Suspense>
            </div>

            {/* Mobile fallback — simple animated orbs */}
            <div className="sm:hidden absolute inset-0 flex items-center justify-center">
              <SceneFallback />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}
