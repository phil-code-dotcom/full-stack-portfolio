import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedin, FaTelegram, FaEnvelope } from "react-icons/fa6";

export const socials = [
  {
    name: "GitHub",
    href: "https://github.com/phil-code-dotcom",
    icon: SiGithub,
    ariaLabel: "GitHub profile",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/philip-ajik-a22944384",
    icon: FaLinkedin,
    ariaLabel: "LinkedIn profile",
  },
  {
    name: "X",
    href: "https://x.com/phil_builds",
    icon: SiX,
    ariaLabel: "X (Twitter) profile",
  },
  {
    name: "Telegram",
    href: "https://t.me/philipajik",
    icon: FaTelegram,
    ariaLabel: "Telegram profile",
  },
  {
    name: "Email",
    href: "mailto:philipajik4@gmail.com",
    icon: FaEnvelope,
    ariaLabel: "Email Philip",
    isEmail: true,
  },
];