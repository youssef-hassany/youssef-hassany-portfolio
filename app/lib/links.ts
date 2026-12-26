import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiX } from "react-icons/si";
import { Mail, type LucideIcon } from "lucide-react";

export const email = "youssefhassany22@gmail.com";
export const resume = "/Youssef-Hassany-Resume.pdf";

export const links: {
  label: string;
  href: string;
  icon: IconType | LucideIcon;
  external: boolean;
}[] = [
  {
    label: "GitHub",
    href: "https://github.com/youssef-hassany",
    icon: SiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/youssef-hassany-862a37284/",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/ywsf_hassany",
    icon: SiX,
    external: true,
  },
  { label: "Email", href: `mailto:${email}`, icon: Mail, external: false },
];
