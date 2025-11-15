import Link from "next/link";

const links = [
  { href: "/", label: "Index" },
  { href: "/characters", label: "Faces" },
  { href: "/themes", label: "Motives" },
  { href: "/motifs", label: "Signals" },
  { href: "/process", label: "Process" }
];

export function SiteNav() {
  return (
    <nav>
      <div className="container">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
