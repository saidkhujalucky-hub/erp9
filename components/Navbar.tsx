"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/expenses", label: "Xarajatlar" },
  { href: "/expenses/add", label: "Qo‘shish" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="logo">Xarajatlar</Link>
        <nav>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? "active" : ""}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
