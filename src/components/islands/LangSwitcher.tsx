import { useState } from "react";

type Lang = "es" | "en";

interface Props {
  lang: Lang;
  labels: {
    switch: string;
    es: string;
    en: string;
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

export default function LangSwitcher({ lang, labels }: Props) {
  const [current, setCurrent] = useState<Lang>(lang);

  function go(target: Lang) {
    if (target === current) return;
    try {
      document.cookie = `lang=${target}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      /* cookies blocked */
    }
    setCurrent(target);
    const next = swapLocale(window.location.pathname, target);
    window.location.assign(next);
  }

  return (
    <div
      className="inline-flex items-center rounded-md p-0.5 border"
      role="group"
      aria-label={labels.switch}
      style={{
        borderColor: "var(--hairline)",
        background: "var(--glass-1)",
      }}
    >
      {(["es", "en"] as const).map((code) => {
        const active = code === current;
        return (
          <button
            key={code}
            type="button"
            onClick={() => go(code)}
            aria-pressed={active}
            className="px-2.5 py-1 text-xs font-medium rounded-sm uppercase tracking-wide transition-colors duration-200"
            style={{
              color: active ? "var(--fg-1)" : "var(--fg-3)",
              background: active ? "var(--glass-3)" : "transparent",
            }}
          >
            <span className="sr-only">
              {code === "es" ? labels.es : labels.en} —{" "}
            </span>
            {code}
          </button>
        );
      })}
    </div>
  );
}
