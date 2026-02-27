"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="gradient-bg relative overflow-hidden px-6 py-24 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl rounded-3xl border border-border/70 bg-card/80 p-10 shadow-glow backdrop-blur"
      >
        <p className="text-sm uppercase tracking-widest text-teal-500">Security-first portfolio platform</p>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">Asif Hasan Ansari</h1>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-300">
          Penetration Tester | Bug Bounty Hunter | Cybersecurity Researcher focused on Web Security, Recon,
          and Secure Architecture.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/projects" className="rounded-2xl bg-teal-500 px-5 py-3 font-medium text-white transition hover:bg-teal-400">View Projects</Link>
          <Link href="/writeups" className="rounded-2xl border border-border px-5 py-3 font-medium transition hover:bg-slate-100 dark:hover:bg-slate-800">Read Writeups</Link>
          <Link href="/contact" className="rounded-2xl border border-border px-5 py-3 font-medium transition hover:bg-slate-100 dark:hover:bg-slate-800">Contact</Link>
        </div>
      </motion.div>
    </section>
  );
}
