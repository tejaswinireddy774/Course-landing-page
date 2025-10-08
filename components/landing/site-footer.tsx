import { Github, Instagram, Linkedin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Premium Creator</p>
        <nav aria-label="socials" className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" /> <span className="sr-only">LinkedIn</span>
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" /> <span className="sr-only">Instagram</span>
          </a>
        </nav>
      </div>
    </footer>
  )
}
