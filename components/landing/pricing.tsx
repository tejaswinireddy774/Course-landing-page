"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

const tiers = [
  {
    name: "Basic",
    price: "₹4,999",
    highlight: false,
    features: ["Full course content", "Projects + code reviews", "Private community access"],
  },
  {
    name: "Pro",
    price: "₹9,999",
    highlight: true,
    features: ["Everything in Basic", "Live Q&A mentorship", "Resume + interview prep"],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="container mx-auto px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-pretty text-2xl font-semibold sm:text-3xl">Simple Pricing</h2>
        <p className="mt-2 text-muted-foreground">Pick your path. Invest in your career.</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tiers.map((t) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <Card className={t.highlight ? "border-transparent" : undefined}>
              {t.highlight ? (
                <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-purple)] to-[var(--brand-cyan)]" />
              ) : null}
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  <span>{t.name}</span>
                  <span className="text-xl font-semibold">{t.price}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                {t.highlight ? (
                  <Button
                    className="w-full bg-gradient-to-r from-[var(--brand-purple)] to-[var(--brand-cyan)] text-[var(--color-primary-foreground)] shadow-md transition hover:shadow-[0_0_24px] hover:shadow-[color:var(--brand-cyan)]/50"
                    aria-label={`Enroll in ${t.name}`}
                  >
                    Enroll Now
                  </Button>
                ) : (
                  <Button className="w-full" variant="secondary" aria-label={`Enroll in ${t.name}`}>
                    Enroll Now
                  </Button>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
