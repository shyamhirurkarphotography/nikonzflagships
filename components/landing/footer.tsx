import { Camera } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Cameras", "Lenses"],
  Company: ["About", "Blog", "Careers", "Press"],
  Support: ["Help Center", "Contact", "Warranty", "Firmware"],
  Legal: ["Privacy", "Terms", "Cookie Policy"],
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Camera className="h-5 w-5" />
              NikonZ
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Professional mirrorless cameras for every photographer.
            </p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-3">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} NikonZ Flagships. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
