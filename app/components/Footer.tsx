import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-matte-black text-ivory/80 py-16 md:py-20 px-6 md:px-12 border-t border-champagne/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand Section */}
        <div className="flex flex-col space-y-4 md:space-y-6">
          <h2 className="font-serif text-xl md:text-2xl text-ivory tracking-widest">
            THE PERSPECTIVE STORY
          </h2>
          <p className="font-sans text-xs md:text-sm leading-relaxed max-w-sm">
            We don&apos;t just capture weddings. We preserve legacies. Cinematic storytelling from Maharashtra to worldwide destinations, since 2017.
          </p>
          <div className="flex space-x-6 pt-2 md:pt-4 font-sans tracking-widest text-[10px] md:text-xs uppercase">
            <Link href="#" className="hover:text-champagne transition-colors py-2 md:py-0">
              Instagram
            </Link>
            <Link href="https://www.youtube.com/@ThePerspectiveStory" target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors py-2 md:py-0">
              YouTube
            </Link>
            <Link href="#" className="hover:text-champagne transition-colors py-2 md:py-0">
              Facebook
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-4 md:space-y-6">
          <h3 className="font-sans tracking-widest uppercase text-[10px] md:text-xs text-ivory">Links</h3>
          <ul className="space-y-3 md:space-y-4">
            <li>
              <Link href="#about" className="hover:text-champagne transition-colors text-xs md:text-sm py-1 inline-block">Our Story</Link>
            </li>
            <li>
              <Link href="#portfolio" className="hover:text-champagne transition-colors text-xs md:text-sm py-1 inline-block">Portfolio</Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-champagne transition-colors text-xs md:text-sm py-1 inline-block">Services</Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-champagne transition-colors text-xs md:text-sm py-1 inline-block">Book Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-4 md:space-y-6">
          <h3 className="font-sans tracking-widest uppercase text-[10px] md:text-xs text-ivory">Contact</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 text-xs md:text-sm">
              <MapPin size={18} className="text-champagne shrink-0 mt-0.5" />
              <span>P No. 58, Om Shri Sai Nagar Society,<br />Manewada, Besa Road, Nagpur</span>
            </li>
            <li className="flex items-center space-x-3 text-xs md:text-sm">
              <Phone size={18} className="text-champagne shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+918766731880" className="hover:text-champagne transition-colors py-1">+91 8766731880</a>
                <a href="tel:+919518355269" className="hover:text-champagne transition-colors py-1">+91 9518355269</a>
              </div>
            </li>
            <li className="flex items-center space-x-3 text-xs md:text-sm">
              <Mail size={18} className="text-champagne shrink-0" />
              <a href="mailto:hello@theperspectivestory.com" className="hover:text-champagne transition-colors py-1 break-all">hello@theperspectivestory.com</a>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 md:mt-20 pt-6 md:pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs tracking-wider text-center md:text-left gap-2 md:gap-0">
        <p>© {new Date().getFullYear()} The Perspective Story. All rights reserved.</p>
        <p>Premium Wedding Photography & Films</p>
      </div>
    </footer>
  );
}
