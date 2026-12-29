"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { ArrowDownRight } from "@phosphor-icons/react";
import { Magnetic } from "@/components/magnetic";

const line: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.035, delayChildren: 0.15 },
  },
};

const letter: Variants = {
  hidden: { y: "110%", rotate: 4 },
  visible: {
    y: "0%",
    rotate: 0,
    transition: { type: "spring", stiffness: 130, damping: 18 },
  },
};

/* Each letter reveals from below on load and springs upward on hover. */
function KineticLine({ text }: { text: string }) {
  return (
    <motion.span
      variants={line}
      initial="hidden"
      animate="visible"
      className="block overflow-hidden pb-[0.06em]"
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={letter}
          whileHover={{ y: -16, color: "var(--accent)" }}
          className="inline-block will-change-transform"
          aria-hidden
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function Hero() {
  return (
    <section className="flex min-h-[100dvh] flex-col justify-end px-4 pb-10 pt-24 md:px-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          Digital Product & UX Designer
        </motion.p>

        <h1 className="cursor-default text-[15vw] font-medium leading-[0.88] tracking-tighter md:text-[11.5vw]">
          <KineticLine text="TOYOSI" />
          <KineticLine text="FALODUN" />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-lg leading-relaxed text-muted">
            I&apos;m Toyosi. I design human-centered digital products that
            enhance user experience and solve real customer problems.
          </p>

          <Magnetic>
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-white active:scale-[0.98]"
            >
              View work
              <ArrowDownRight
                size={16}
                weight="bold"
                className="transition-transform group-hover:rotate-45"
              />
            </Link>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
