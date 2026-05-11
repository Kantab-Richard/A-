import Link from "next/link";
import { Facebook, Instagram, Linkedin, MessageCircle, Youtube } from "lucide-react";

const topLinkHrefs: Record<string, string> = {
  PLUS: "/apps",
  SPACES: "/apps/profile",
  "GET CERTIFIED": "/admin",
  "FOR TEACHERS": "/register",
  BOOTCAMPS: "/apps",
  "CONTACT US": "/",
};

const topLinks = ["PLUS", "SPACES", "GET CERTIFIED", "FOR TEACHERS", "BOOTCAMPS", "CONTACT US"];

const footerColumns = [
  {
    title: "Top Tutorials",
    links: [
      "HTML Tutorial",
      "CSS Tutorial",
      "JavaScript Tutorial",
      "How To Tutorial",
      "SQL Tutorial",
      "Python Tutorial",
      "W3.CSS Tutorial",
      "Bootstrap Tutorial",
      "PHP Tutorial",
      "Java Tutorial",
      "C++ Tutorial",
      "jQuery Tutorial",
    ],
  },
  {
    title: "Top References",
    links: [
      "HTML Reference",
      "CSS Reference",
      "JavaScript Reference",
      "SQL Reference",
      "Python Reference",
      "W3.CSS Reference",
      "Bootstrap Reference",
      "PHP Reference",
      "HTML Colors",
      "Java Reference",
      "AngularJS Reference",
      "jQuery Reference",
    ],
  },
  {
    title: "Top Examples",
    links: [
      "HTML Examples",
      "CSS Examples",
      "JavaScript Examples",
      "How To Examples",
      "SQL Examples",
      "Python Examples",
      "W3.CSS Examples",
      "Bootstrap Examples",
      "PHP Examples",
      "Java Examples",
      "XML Examples",
      "jQuery Examples",
    ],
  },
  {
    title: "Get Certified",
    links: [
      "HTML Certificate",
      "CSS Certificate",
      "JavaScript Certificate",
      "Front End Certificate",
      "SQL Certificate",
      "Python Certificate",
      "PHP Certificate",
      "jQuery Certificate",
      "Java Certificate",
      "C++ Certificate",
      "C# Certificate",
      "XML Certificate",
    ],
  },
];

const socialLinks = [
  { icon: Youtube, label: "YouTube" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: MessageCircle, label: "Discord" },
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
];

const footerLinkHrefs: Record<string, string> = {
  "HTML Tutorial": "/tutorials/html-tutorial",
  "CSS Tutorial": "/tutorials/css-tutorial",
  "JavaScript Tutorial": "/tutorials/javascript-tutorial",
  "How To Tutorial": "/tutorials/html-tutorial",
  "SQL Tutorial": "/tutorials/sql-tutorial",
  "Python Tutorial": "/tutorials/python-tutorial",
  "W3.CSS Tutorial": "/tutorials/css-tutorial",
  "Bootstrap Tutorial": "/tutorials/css-tutorial",
  "PHP Tutorial": "/tutorials/html-tutorial",
  "Java Tutorial": "/tutorials/javascript-tutorial",
  "C++ Tutorial": "/tutorials/python-tutorial",
  "jQuery Tutorial": "/tutorials/javascript-tutorial",
  "HTML Reference": "/references",
  "CSS Reference": "/references",
  "JavaScript Reference": "/references",
  "SQL Reference": "/references",
  "Python Reference": "/references",
  "W3.CSS Reference": "/references",
  "Bootstrap Reference": "/references",
  "PHP Reference": "/references",
  "HTML Colors": "/references",
  "Java Reference": "/references",
  "AngularJS Reference": "/references",
  "jQuery Reference": "/references",
  "HTML Examples": "/editor",
  "CSS Examples": "/editor",
  "JavaScript Examples": "/editor",
  "How To Examples": "/editor",
  "SQL Examples": "/editor",
  "Python Examples": "/editor",
  "W3.CSS Examples": "/editor",
  "Bootstrap Examples": "/editor",
  "PHP Examples": "/editor",
  "Java Examples": "/editor",
  "XML Examples": "/editor",
  "jQuery Examples": "/editor",
  "HTML Certificate": "/admin",
  "CSS Certificate": "/admin",
  "JavaScript Certificate": "/admin",
  "Front End Certificate": "/admin",
  "SQL Certificate": "/admin",
  "Python Certificate": "/admin",
  "PHP Certificate": "/admin",
  "jQuery Certificate": "/admin",
  "Java Certificate": "/admin",
  "C++ Certificate": "/admin",
  "C# Certificate": "/admin",
  "XML Certificate": "/admin",
};

export function Footer() {
  return (
    <footer className="mt-10 border-t border-[#40414f] bg-[#282a35] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/8 pb-10">
          <div className="min-w-[120px]">
            <div className="text-5xl font-black tracking-[-0.08em]">A+</div>
            <div className="-mt-1 text-2xl font-black text-white/88">schools</div>
          </div>

          <div className="flex flex-1 flex-wrap justify-start gap-x-10 gap-y-4 text-sm font-bold text-[#fff4a3] lg:justify-between">
            {topLinks.map((item) => (
              <Link key={item} href={topLinkHrefs[item] ?? "/"} className="tracking-[0.02em] transition hover:text-white">
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 xl:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title} className="text-center">
              <h2 className="text-[22px] font-bold">{column.title}</h2>
              <div className="mt-5 space-y-1.5">
                {column.links.map((item) => (
                  <Link
                    key={item}
                    href={footerLinkHrefs[item] ?? "/"}
                    className="block text-[15px] text-white/92 transition hover:text-[#fff4a3]"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-white/90">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.label} href="/" aria-label={item.label} className="transition hover:text-[#fff4a3]">
                <Icon className="h-7 w-7" strokeWidth={1.9} />
              </Link>
            );
          })}
          <div className="ml-2 flex flex-wrap items-center gap-6 text-[13px] font-bold tracking-[0.02em]">
            <Link href="/" className="hover:text-[#fff4a3]">FORUM</Link>
            <Link href="/" className="hover:text-[#fff4a3]">ABOUT</Link>
            <Link href="/" className="hover:text-[#fff4a3]">ACADEMY</Link>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-4xl text-center text-[13px] leading-6 text-white/85">
          <p>
            A+ Academy is optimized for learning and training. Examples might be simplified to improve reading and learning.
            Tutorials, references, and examples are constantly reviewed to avoid errors, but we cannot warrant full correctness
            of all content. While using A+ Academy, you agree to have read and accepted our terms of use, cookies, and privacy policy.
          </p>
          <p className="mt-4">
            Copyright 1999-2026 by Refsnes Data. All Rights Reserved. A+ Academy is powered by W3.CSS-inspired styling.
          </p>
        </div>
      </div>
    </footer>
  );
}
