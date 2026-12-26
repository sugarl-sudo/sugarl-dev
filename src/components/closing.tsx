import type { Profile } from "@/types";

const linkClass =
  "underline decoration-2 underline-offset-4 hover:text-poster-yellow focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-paper";

interface ClosingProps {
  id: string;
  title: string;
  profile: Profile;
  children: React.ReactNode;
}

export function Closing({ id, title, profile, children }: ClosingProps) {
  const links = [
    { label: "GitHub", href: `https://github.com/${profile.github}` },
    { label: "X", href: `https://x.com/${profile.twitter}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/in/${profile.linkedin}` },
  ];

  return (
    <footer
      id={id}
      className="relative z-10 bg-poster-blue px-5 py-[clamp(4rem,10vw,8rem)] text-paper sm:px-[4vw]"
    >
      <h2 className="text-[clamp(2rem,5.4vw,3.75rem)] leading-tight font-black">{title}</h2>
      {children}
      <ul className="mt-10 flex gap-6">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className={linkClass}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
