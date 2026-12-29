import { useEffect, useRef, useState } from "react";
import { Check, Copy, Github, Linkedin, X } from "lucide-react";
import { links } from "./data/content";

function BehanceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -0.5 25 25" fill="none" className={`${className ?? ""} scale-[1.3]`} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.5 12V6H8.5C10.1569 6 11.5 7.34315 11.5 9C11.5 10.6569 10.1569 12 8.5 12C10.1569 12 11.5 13.3431 11.5 15C11.5 16.6569 10.1569 18 8.5 18H5.5V12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.5 15C19.5 13.3431 18.1569 12 16.5 12C14.8431 12 13.5 13.3431 13.5 15H19.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 11.25C5.08579 11.25 4.75 11.5858 4.75 12C4.75 12.4142 5.08579 12.75 5.5 12.75V11.25ZM8.5 12.75C8.91421 12.75 9.25 12.4142 9.25 12C9.25 11.5858 8.91421 11.25 8.5 11.25V12.75ZM14.25 15C14.25 14.5858 13.9142 14.25 13.5 14.25C13.0858 14.25 12.75 14.5858 12.75 15L14.25 15ZM15.4295 17.8024L15.1619 18.5031L15.4295 17.8024ZM19.295 17.5C19.5712 17.1913 19.5447 16.7172 19.236 16.441C18.9273 16.1648 18.4532 16.1913 18.177 16.5L19.295 17.5ZM18.5 10.75C18.9142 10.75 19.25 10.4142 19.25 10C19.25 9.58579 18.9142 9.25 18.5 9.25V10.75ZM14.5 9.25C14.0858 9.25 13.75 9.58579 13.75 10C13.75 10.4142 14.0858 10.75 14.5 10.75V9.25ZM5.5 12.75H8.5V11.25H5.5V12.75ZM12.75 15C12.75 16.5548 13.7095 17.9483 15.1619 18.5031L15.6971 17.1018C14.8257 16.7689 14.25 15.9328 14.25 15L12.75 15ZM15.1619 18.5031C16.6143 19.0578 18.2584 18.6588 19.295 17.5L18.177 16.5C17.5551 17.1953 16.5686 17.4347 15.6971 17.1018L15.1619 18.5031ZM18.5 9.25H14.5V10.75H18.5V9.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SOCIALS = [
  { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: links.behance, label: "Behance", Icon: BehanceIcon },
  { href: links.github, label: "GitHub", Icon: Github },
];

interface ContactCardProps {
  open: boolean;
  onClose: () => void;
}

/** "Get in touch": opens under the icon menu, with the email to copy and the social links. */
export default function ContactCard({ open, onClose }: ContactCardProps) {
  const [copied, setCopied] = useState(false);
  const copy = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) copy.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.emailAddress);
      setCopied(true);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Get in touch"
      className={`absolute left-1/2 top-full z-50 mt-2 w-[24rem] max-w-[calc(100vw-2rem)] origin-top -translate-x-1/2 rounded-2xl bg-neutral-900 p-5 text-left text-white shadow-2xl ring-1 ring-white/10 transition-all duration-200 ease-out ${
        open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-medium text-white/60">Get in touch</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-m-2 rounded-lg p-2 text-white/60 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] text-white/60">Email</p>
          <a href={links.email} className="block truncate text-[15px] font-semibold">
            {links.emailAddress}
          </a>
        </div>
        <button
          ref={copy}
          type="button"
          onClick={copyEmail}
          aria-label={copied ? "Email copied" : "Copy email"}
          className="shrink-0 rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <Check className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
        {SOCIALS.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-white/75 transition-colors hover:bg-gradient-to-br hover:from-[#2563eb] hover:to-[#60a5fa] hover:text-white"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        ))}
      </div>
    </div>
  );
}
