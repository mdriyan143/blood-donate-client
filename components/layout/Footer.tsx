import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";
import { Logo } from "../Logo";

const columns = [
  {
    title: "Find blood",
    links: [
      ["Donation requests", "/donation-requests"],
      ["Search donors", "/search"],
      ["Post a request", "/dashboard/create-donation-request"],
    ],
  },
  {
    title: "Get involved",
    links: [
      ["Join as a donor", "/register"],
      ["Give a fund", "/funding"],
      ["Contact us", "/#contact"],
    ],
  },
];

const socials = [
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/mdriyan143/blood-donate-client", Icon: FaGithub },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs leading-relaxed text-white/70">A bridge between the people who need blood and the people who can give it.</p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-white/20 hover:bg-white/10"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-lg">{column.title}</h2>
            <ul className="mt-4 grid gap-2.5 text-white/70">
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href!} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-lg">Reach us</h2>
          <ul className="mt-4 grid gap-3 text-white/70">
            <li className="flex gap-2">
              <Phone className="mt-1 size-4" />
              <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`}>{CONTACT_PHONE}</a>
            </li>
            <li className="flex gap-2 break-all">
              <Mail className="mt-1 size-4 shrink-0" />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
            <li className="text-sm">In a medical emergency call 999.</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-white/55">© {new Date().getFullYear()} Raktosetu</p>
    </footer>
  );
}
