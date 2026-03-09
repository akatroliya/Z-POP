import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 md:px-6">
      <Link
        href="/"
        className="text-lg font-semibold text-brand-ink"
      >
        POP
      </Link>
      <div className="flex items-center gap-4">
        {/* Placeholder for other header items */}
        <ThemeToggle />
        {/* Avatar can be added back here */}
      </div>
    </header>
  );
}