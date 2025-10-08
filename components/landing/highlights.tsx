"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Rocket, BookOpen, Target } from "lucide-react"
import { motion } from "framer-motion"

const items = [
  {
    title: "Why this course works",
    Icon: Rocket,
    points: [
      "Project-first learning with real deliverables",
      "Senior-level patterns explained simply",
      "Clear roadmap and accountability",
    ],
  },
  {
    title: "What you’ll learn",
    Icon: BookOpen,
    points: [
      "Modern React, Next.js App Router",
      "TypeScript, state, data fetching",
      "Deployments and production workflows",
    ],
  },
  {
    title: "Who it’s for",
    Icon: Target,
    points: [
      "Beginners who want a job-ready foundation",
      "Self-taught devs needing structure",
      "Engineers upskilling to modern React",
    ],
  },
]

export function Highlights() {
  return (
    <section className="container mx-auto px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-pretty text-2xl font-semibold sm:text-3xl">About the Course</h2>
        <p className="mt-2 text-muted-foreground">
          Short, sharp, and practical. Learn what companies actually hire for.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ title, Icon, points }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader className="flex-row items-center gap-3">
                <div className="rounded-md p-2 bg-secondary">
                  <Icon className="h-5 w-5 text-[var(--brand-purple)]" aria-hidden="true" />
                </div>
                <CardTitle className="text-base sm:text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
