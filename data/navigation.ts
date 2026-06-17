export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Meet Homi", href: "#homi-intro" },
  { label: "Students", href: "/students" },
  { label: "Parents", href: "/parents" },
  { label: "Teachers", href: "/teachers" },
  { label: "Schools", href: "/schools" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
