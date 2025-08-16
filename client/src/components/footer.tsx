import { Gem, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="bg-black border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Gem className="h-8 w-8 text-primary" />
              <span className="heading-font text-2xl font-bold">Eventora</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Creating unforgettable experiences with luxury, elegance, and precision. 
              Your dream event is our passion.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h5 className="heading-font text-xl font-semibold mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h5 className="heading-font text-xl font-semibold mb-4">
              Follow Us
            </h5>
            <div className="flex space-x-4">
              <a href="#" className="social-icon">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="social-icon">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="social-icon">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <hr className="border-border mb-8" />
        
        <div className="text-center">
          <p className="text-muted-foreground">
            &copy; 2025 Eventora. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
