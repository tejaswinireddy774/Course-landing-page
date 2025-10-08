import { Hero } from "@/components/landing/hero"
import { Highlights } from "@/components/landing/highlights"
import { Testimonials } from "@/components/landing/testimonials"
import { Pricing } from "@/components/landing/pricing"
import { SiteFooter } from "@/components/landing/site-footer"

export default function Page() {
  return (
    <main className="bg-background">
      <Hero />
      <Highlights />
      <Testimonials />
      <Pricing />
      <SiteFooter />
    </main>
  )
}
