"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Frontend Developer",
    quote: "Best course I’ve ever taken. Clear, practical, and got me hired.",
  },
  {
    name: "Riya Sharma",
    role: "Software Engineer",
    quote: "The projects are gold. Finally understood React deeply.",
  },
  {
    name: "Karthik Rao",
    role: "UI Engineer",
    quote: "Premium content. Loved the mentorship vibe and structure.",
  },
]

export function Testimonials() {
  return (
    <section className="container mx-auto px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-pretty text-2xl font-semibold sm:text-3xl">Student Results</h2>
        <p className="mt-2 text-muted-foreground">Real outcomes from focused learning.</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage alt={`${t.name} profile picture`} src="/diverse-student-headshots.png" />
                  <AvatarFallback className="text-xs">{t.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="text-sm">
                  <p className="font-medium leading-none">{t.name}</p>
                  <p className="text-muted-foreground">{t.role}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
