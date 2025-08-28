import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-semibold mb-3">Get In Touch</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="mailto:c.bhaskarreddy03@gmail.com"
                  className="hover:text-white"
                >
                  c.bhaskarreddy03@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917032913057" className="hover:text-white">
                  +91 7032913057
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/Bhaskar-Reddy.pdf" className="hover:text-white">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Connect</h3>
            <div className="flex gap-4">
              <Link
  href="https://github.com/bhaskar747"   // <-- exact username
  aria-label="GitHub"
  className="text-gray-400 hover:text-white"
  target="_blank"
  rel="noopener"
>
  <Github className="h-6 w-6" />
</Link>

             <Link
  href="https://linkedin.com/in/bhaskarreddychinthakunta"
  target="_blank"
  rel="noopener"
  prefetch={false}
  className="text-gray-400 hover:text-white"
  aria-label="LinkedIn"
>
  <Linkedin className="h-6 w-6" />
</Link>
              <Link
                href="mailto:c.bhaskarreddy03@gmail.com"
                aria-label="Email"
                className="text-gray-400 hover:text-white"
              >
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-gray-400">
          © {new Date().getFullYear()} Bhaskar Reddy. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
