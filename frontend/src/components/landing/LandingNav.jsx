import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import UserMenu from "../UserMenu";
import useAuth from "../../hooks/useAuth";
import { Wordmark, KitLogo } from "./Logo";

const LINKS = [
  ["#how-it-works", "How it works"],
  ["#features", "Features"],
  ["#pricing", "Pricing"],
];

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  // next-themes só resolve o tema no client
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <span className="h-9 w-9" />;
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      data-testid="theme-toggle"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
};

/** Navegação flutuante em "pílula", exclusiva da landing. */
const LandingNav = ({ kit }) => {
  const { isAuthenticated, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-background/75 py-2 pl-3 pr-2 backdrop-blur-xl">
        <Link
          to="/"
          aria-label="SevenX Media"
          className="transition-opacity hover:opacity-80"
          data-testid="logo-link"
        >
          {kit ? <KitLogo kit={kit} variant="bare" size={40} /> : <Wordmark size={24} />}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(([href, text]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              data-testid={href === "#pricing" ? "pricing-nav-link" : undefined}
            >
              {text}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {loading ? (
            <span className="h-9 w-24 animate-pulse rounded-full bg-muted" />
          ) : isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary sm:block"
                data-testid="login-button"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="lx-fill rounded-full px-4 py-2 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95"
                data-testid="register-button"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default LandingNav;
