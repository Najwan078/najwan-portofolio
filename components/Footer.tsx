import { contact } from "@/lib/data";
import { Linkedin, Instagram, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 md:px-10 relative z-20">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mist-400 font-body">
        <p>Muhammad Najwan Pratomo · Portofolio {new Date().getFullYear()}</p>
        <div className="flex items-center gap-4">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-mist-400 hover:text-gold-400 transition-colors p-1"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-mist-400 hover:text-gold-400 transition-colors p-1"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-mist-400 hover:text-gold-400 transition-colors p-1"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
        </div>
        <p>{contact.location}</p>
      </div>
    </footer>
  );
}

