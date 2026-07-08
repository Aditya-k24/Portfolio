"use client";
import React from "react";
import { motion } from "framer-motion";

import { LampContainer } from "@/components/ui/lamp";
import { TextScramble } from "@/components/ui/text-scramble";

type LampHeroProps = {
  name: string;
  headline: React.ReactNode;
};

export function LampHero({ name, headline }: LampHeroProps) {
  return (
    <LampContainer className="min-h-[38rem]">
      <TextScramble
        as="span"
        duration={1.2}
        className="text-center font-mono text-sm uppercase tracking-[0.3em] text-cyan-300"
      >
        {name}
      </TextScramble>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent md:text-6xl"
      >
        {headline}
      </motion.h1>
    </LampContainer>
  );
}
