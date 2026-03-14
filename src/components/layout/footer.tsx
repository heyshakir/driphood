import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "Shop",
      links: [
        { name: "New Drops", href: "/shop" },
        { name: "Best Sellers", href: "/shop" },
        { name: "Collections", href: "/collections" },
        { name: "Accessories", href: "/shop" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Shipping & Returns", href: "/shipping" },
        { name: "FAQs", href: "/faq" },
        { name: "Size Guide", href: "/size-guide" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Our Story", href: "/about" },
        { name: "Sustainability", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Privacy Policy", href: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="bg-secondary pt-20 pb-10 mt-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-black uppercase tracking-tighter mb-6 block">
              Driphood
            </Link>
            <p className="text-accent text-sm max-w-sm mb-8 leading-relaxed">
              Streetwear born from the culture. We create high-quality, minimal pieces 
              designed for those who define the streets. Join the movement.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></Link>
            </div>
          </div>

          {/* Links Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-black uppercase tracking-widest mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-accent hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-border pt-12 mt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-md">
            <h4 className="text-lg font-black uppercase tracking-tighter mb-2">Join Our Newsletter</h4>
            <p className="text-sm text-accent">Get early access to drops and exclusive offers.</p>
          </div>
          <form className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="bg-background border border-border px-4 py-3 text-xs w-full md:w-80 focus:outline-none focus:border-primary uppercase tracking-widest"
            />
            <button className="bg-primary text-background px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-primary/90 transition-colors">
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-accent uppercase tracking-widest">
            © {currentYear} DRIPHOOD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-6 text-[10px] text-accent font-bold uppercase tracking-widest">
            <Link href="#" className="hover:text-foreground">Payments</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
