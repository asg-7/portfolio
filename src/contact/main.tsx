import { createRoot } from "react-dom/client";
import { Volvelle } from "../components/motion/volvelle";
import { ICONS } from "../components/motion/volvelle/icons";
import type { VolvelleItem } from "../components/motion/volvelle";

const destinations = [
  { id: "mail", name: "Mail", key: "M", value: "EMAIL", note: "Write to Anubhav", icon: ICONS.mail, actions: [], url: "mailto:anubhavsengupta618@gmail.com" },
  { id: "linkedin", name: "LinkedIn", key: "L", value: "PROFILE", note: "Connect professionally", icon: ICONS.people, actions: [], url: "https://www.linkedin.com/in/anubhav-sengupta-03a2732b2/" },
  { id: "instagram", name: "Instagram", key: "I", value: "PHOTOGRAPHY", note: "See field notes", icon: ICONS.search, actions: [], url: "https://www.instagram.com/asgclicks_/" },
  { id: "github", name: "GitHub", key: "G", value: "CODE", note: "Explore repositories", icon: ICONS.files, actions: [], url: "https://github.com/asg-7" },
] satisfies (VolvelleItem & { url: string })[];

const roots = document.querySelectorAll<HTMLElement>("#contact-volvelle, #home-contact-volvelle");
roots.forEach((root) => {
  createRoot(root).render(
    <Volvelle
      items={destinations}
      openOnMount
      centerLabel="LET'S CONNECT"
      labels={{ question: "LET'S CONNECT", menu: "Contact destinations" }}
      onChoose={(item) => {
        const destination = destinations.find((entry) => entry.id === item.id);
        if (!destination) return;
        if (destination.url.startsWith("mailto:")) window.location.assign(destination.url);
        else window.open(destination.url, "_blank", "noopener,noreferrer");
      }}
    />,
  );
});
