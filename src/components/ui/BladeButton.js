import Link from "next/link";

export default function BladeButton({
  href,
  variant = "primary",
  children,
  className = "",
  external = false,
}) {
  const classes = `blade ${variant === "primary" ? "blade-primary" : ""} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  if (href?.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href || "/"} className={classes}>
      {children}
    </Link>
  );
}
