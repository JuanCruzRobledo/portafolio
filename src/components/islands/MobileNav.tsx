import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Lang = "es" | "en";

interface NavItem {
  href: string;
  label: string;
  active: boolean;
}

interface Props {
  lang: Lang;
  currentPath: string;
  items: NavItem[];
  labels: {
    open: string;
    close: string;
    themeToggle: string;
    themeDark: string;
    themeLight: string;
    langSwitch: string;
    langEs: string;
    langEn: string;
  };
}

function swapLocale(pathname: string, target: Lang): string {
  const trailing = pathname.endsWith("/");
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 0 && (parts[0] === "es" || parts[0] === "en")) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }
  return "/" + parts.join("/") + (trailing ? "/" : "");
}

export default function MobileNav({ lang, currentPath, items, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function setTheme(next: "dark" | "light") {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked */
    }
  }

  function goLocale(target: Lang) {
    if (target === lang) return;
    try {
      document.cookie = `lang=${target}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      /* cookies blocked */
    }
    window.location.assign(swapLocale(currentPath, target));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border text-fg-2 hover:text-fg transition-colors"
        style={{
          borderColor: "var(--hairline)",
          background: "var(--glass-1)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open && mounted && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.open}
          className="fixed inset-0 z-50 md:hidden"
          style={{
            animation: "mobileNavFade 240ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => setOpen(false)}
            className="absolute inset-0"
            style={{
              background: "rgba(7, 9, 13, 0.6)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          />

          {/* Sheet */}
          <div
            className="absolute right-3 top-3 bottom-3 w-[calc(100%-1.5rem)] max-w-sm rounded-2xl p-6 flex flex-col gap-6"
            style={{
              background: "var(--glass-3)",
              border: "1px solid var(--hairline)",
              boxShadow: "var(--shadow-lg)",
              backdropFilter: "blur(20px) saturate(140%)",
              WebkitBackdropFilter: "blur(20px) saturate(140%)",
              animation:
                "mobileNavSheet 320ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="caption uppercase tracking-wide text-fg-3">
                Menu
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={labels.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-fg-2 hover:text-fg"
                style={{ background: "var(--glass-1)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <nav>
              <ul className="flex flex-col gap-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-3 rounded-md text-base"
                      style={{
                        color: item.active ? "var(--fg-1)" : "var(--fg-2)",
                        background: item.active
                          ? "var(--glass-1)"
                          : "transparent",
                      }}
                      aria-current={item.active ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className="mt-auto flex items-center justify-between pt-4"
              style={{ borderTop: "1px solid var(--hairline-soft)" }}
            >
              <div
                className="inline-flex rounded-md p-0.5 border"
                role="group"
                aria-label={labels.langSwitch}
                style={{
                  borderColor: "var(--hairline)",
                  background: "var(--glass-1)",
                }}
              >
                {(["es", "en"] as const).map((code) => {
                  const active = code === lang;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => goLocale(code)}
                      className="px-2.5 py-1 text-xs font-medium rounded-sm uppercase tracking-wide"
                      style={{
                        color: active ? "var(--fg-1)" : "var(--fg-3)",
                        background: active ? "var(--glass-3)" : "transparent",
                      }}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className="px-3 py-1.5 text-xs rounded-md"
                  style={{
                    color: "var(--fg-2)",
                    background: "var(--glass-1)",
                    border: "1px solid var(--hairline)",
                  }}
                >
                  {labels.themeDark}
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className="px-3 py-1.5 text-xs rounded-md"
                  style={{
                    color: "var(--fg-2)",
                    background: "var(--glass-1)",
                    border: "1px solid var(--hairline)",
                  }}
                >
                  {labels.themeLight}
                </button>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes mobileNavFade {
              from { opacity: 0; }
              to   { opacity: 1; }
            }
            @keyframes mobileNavSheet {
              from { opacity: 0; transform: translateY(8px) scale(0.97); }
              to   { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
        </div>,
        document.body
      )}
    </>
  );
}
