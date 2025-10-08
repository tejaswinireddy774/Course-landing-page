"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background blurred gradient shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(closest-side, var(--brand-purple), transparent)" }}
        />
        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(closest-side, var(--brand-cyan), transparent)" }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 sm:py-24 relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--brand-purple)] to-[var(--brand-cyan)]">
              {"Master React. Launch Your Dream Career."}
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {"Join 2,000+ students who upskilled with me."}
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button
              asChild
              className="bg-gradient-to-r from-[var(--brand-purple)] to-[var(--brand-cyan)] text-[var(--color-primary-foreground)] shadow-md hover:opacity-95"
              aria-label="Join the course"
            >
              <Link href="#pricing">Join Course</Link>
            </Button>
            <Button asChild variant="outline" aria-label="See free preview">
              <Link href="#preview">Free Preview</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
