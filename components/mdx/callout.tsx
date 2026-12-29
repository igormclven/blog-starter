import type { ReactNode } from "react";

import { InfoIcon, SparkIcon, WarningIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

type CalloutType = "nota" | "consejo" | "aviso" | "peligro";

const CALLOUT_STYLES: Record<
  CalloutType,
  { label: string; container: string; icon: string; Icon: typeof InfoIcon }
> = {
  nota: {
    label: "Nota",
    container: "border-accent/35 bg-accent-soft/70",
    icon: "text-accent-strong",
    Icon: InfoIcon,
  },
  consejo: {
    label: "Consejo",
    container: "border-success/35 bg-success/8",
    icon: "text-success",
    Icon: SparkIcon,
  },
  aviso: {
    label: "Aviso",
    container: "border-warning/40 bg-warning/8",
    icon: "text-warning",
    Icon: WarningIcon,
  },
  peligro: {
    label: "Importante",
    container: "border-danger/40 bg-danger/8",
    icon: "text-danger",
    Icon: WarningIcon,
  },
};

interface CalloutProps {
  tipo?: CalloutType;
  titulo?: string;
  children: ReactNode;
}

export function Callout({ tipo = "nota", titulo, children }: CalloutProps) {
  const style = CALLOUT_STYLES[tipo] ?? CALLOUT_STYLES.nota;
  const { Icon } = style;

  return (
    <aside
      className={cn(
        "my-8 rounded-2xl border px-5 py-4 font-sans text-[0.95rem] leading-relaxed text-ink-soft",
        style.container,
      )}
      role="note"
      aria-label={titulo ?? style.label}
    >
      <p className="mb-1.5 flex items-center gap-2 font-sans text-sm font-bold text-ink">
        <Icon className={cn("size-4.5 shrink-0", style.icon)} />
        {titulo ?? style.label}
      </p>
      <div className="[&_a]:font-medium [&_a]:text-accent-strong [&_a]:underline [&_a]:underline-offset-2 [&>p]:my-0 [&>p+p]:mt-3">
        {children}
      </div>
    </aside>
  );
}
