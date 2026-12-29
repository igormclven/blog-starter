import { cn } from "@/lib/cn";

interface AuthorAvatarProps {
  initials: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "size-9 text-xs",
  md: "size-11 text-sm",
  lg: "size-16 text-lg",
} as const;

export function AuthorAvatar({
  initials,
  name,
  size = "md",
  className,
}: AuthorAvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent-soft font-sans font-bold tracking-wide text-accent-strong",
        SIZES[size],
        className,
      )}
      role="img"
      aria-label={`Avatar de ${name}`}
    >
      {initials}
    </span>
  );
}
