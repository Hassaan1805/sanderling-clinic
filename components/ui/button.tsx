import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { isExternalHref } from "@/lib/links";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "outline-inverse" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/button inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-150 ease-out-quint disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 [&_svg]:size-[18px] [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary: "rounded-full bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary: "rounded-full border border-border-strong text-foreground hover:bg-foreground/5",
  inverse: "rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90",
  "outline-inverse":
    "rounded-full border border-primary-muted text-primary-foreground hover:bg-primary-foreground/10",
  ghost: "link-underline text-primary",
};

const sizes: Record<ButtonSize, string> = {
  // sm is 40px tall; the ::after extends the tap target to 48px on touch screens.
  sm: "relative h-10 px-4 text-[0.875rem] after:absolute after:-inset-y-1 after:inset-x-0 after:content-['']",
  md: "h-12 px-[22px] text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  // Ghost buttons are text links: no fixed height or padding.
  return cn(base, variants[variant], variant !== "ghost" && sizes[size], className);
}

/** Trailing arrow that nudges right when its button is hovered. */
export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="transition-transform duration-150 ease-out-quint group-hover/button:translate-x-[3px]"
    />
  );
}

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Leading icon. */
  icon?: ReactNode;
};

export function Button({
  variant,
  size,
  icon,
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ComponentProps<"button"> & SharedProps & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : icon}
      {children}
    </button>
  );
}

/**
 * A link styled as a button. Internal paths use next/link;
 * http(s), tel: and mailto: links use a plain <a>. http(s) opens in a new tab.
 */
export function ButtonLink({
  href,
  variant,
  size,
  icon,
  className,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href"> & SharedProps & { href: string }) {
  const classes = buttonClasses({ variant, size, className });

  if (isExternalHref(href)) {
    const opensNewTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {icon}
      {children}
    </Link>
  );
}
