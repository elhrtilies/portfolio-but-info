import { Code, Database, Globe, HardDrives, Kanban } from "@phosphor-icons/react/ssr";
import type { Domain } from "@/data/content";

const icons = { web: Globe, logiciel: Code, systemes: HardDrives, donnees: Database, gestion: Kanban };

export default function DomainIcon({ domain, size = 20 }: { domain: Domain; size?: number }) {
  const Icon = icons[domain];
  return <Icon size={size} weight="duotone" aria-hidden />;
}
