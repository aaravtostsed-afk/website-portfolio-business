import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouterState } from "@tanstack/react-router";
import { Globe, LayoutDashboard, LogIn, LogOut, Zap } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const routerState = useRouterState();
  const isAuthenticated = loginStatus === "success" && !!identity;
  const currentPath = routerState.location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header — green gradient brand bar */}
      <header className="header-gradient border-b border-primary/30 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="nav-brand"
            >
              <div className="w-8 h-8 rounded-lg gradient-green-yellow flex items-center justify-center shadow-sm glow-green">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span
                className="font-display text-lg font-bold tracking-tight"
                style={{ color: "oklch(0.90 0.10 78)" }}
              >
                Website Portfolio
              </span>
              <span
                className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase"
                style={{
                  background: "oklch(0.78 0.20 78 / 0.25)",
                  color: "oklch(0.88 0.18 78)",
                }}
              >
                <Zap className="w-2.5 h-2.5" />
                Pro
              </span>
            </Link>

            {/* Nav Actions */}
            <div className="flex items-center gap-3">
              {isAuthenticated && (
                <Link to="/admin" data-ocid="nav-admin-link">
                  <Button
                    variant={currentPath === "/admin" ? "default" : "ghost"}
                    size="sm"
                    className="gap-2 text-white hover:text-white hover:bg-white/10 border border-white/20"
                    style={
                      currentPath === "/admin"
                        ? {
                            background: "oklch(0.78 0.20 78)",
                            color: "oklch(0.18 0.06 60)",
                            border: "none",
                          }
                        : {}
                    }
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden sm:inline">Manage</span>
                  </Button>
                </Link>
              )}

              {isAuthenticated ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => clear()}
                  className="gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white"
                  data-ocid="nav-logout-btn"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign Out</span>
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => login()}
                  className="gap-2 font-bold"
                  style={{
                    background: "oklch(0.78 0.20 78)",
                    color: "oklch(0.18 0.06 60)",
                  }}
                  data-ocid="nav-login-btn"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded gradient-green-yellow flex items-center justify-center">
                <Globe className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                Website Portfolio
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground transition-colors duration-200"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
