import Link from "next/link"
import { Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#objectives", label: "Objectives" },
    { href: "#programs", label: "Programs" },
    { href: "#highlights", label: "2024 Highlights" },
    { href: "#get-involved", label: "Get Involved" },
    { href: "#contact", label: "Contact" },
  ]

  const boardOfTrustees = [
    { title: "Chairman", name: "Isaac Folorunsho ADEWOLE" },
    { title: "Secretary", name: "AYORINDE Mobolanle FOLASIRE" },
    { title: "Executive Director", name: "Oluyemisi Folake FOLASIRE" },
  ]

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <span className="font-semibold text-lg">GHLFoundation</span>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              Empowering lives through nutrition, innovation, and skills. Building healthier communities across Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold text-base mb-4">Connect With Us</h3>
            <div className="space-y-3 mb-6">
              <p className="text-sm text-background/70">
                Email:{" "}
                <a href="mailto:ghlfoundation2022@gmail.com" className="hover:text-background transition-colors">
                  ghlfoundation2022@gmail.com
                </a>
              </p>
              <p className="text-sm text-background/70">
                Phone:{" "}
                <a href="tel:+2348089130688" className="hover:text-background transition-colors">
                  +234 808 913 0688
                </a>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/ghl_foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/2348089130688"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Board of Trustees */}
          <div>
            <h3 className="font-semibold text-base mb-4">Board of Trustees, GHLF</h3>
            <ul className="space-y-3">
              {boardOfTrustees.map((member, index) => (
                <li key={index} className="text-sm">
                  <p className="font-medium text-background">{member.title}</p>
                  <p className="text-background/70">{member.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-background/70">
            <p>© 2025 Gateway to Healthy Living Foundation. All Rights Reserved.</p>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p>RC: 174877 • Registered Non-Profit Organization</p>
              <p className="hidden sm:block">•</p>
              <p>Registered with EFCC</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
