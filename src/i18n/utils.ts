import { defaultLang, locales, ui, type Lang } from "./ui";

export function isLang(value: string | undefined): value is Lang {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split("/");
  return isLang(segment) ? segment : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[Lang]): string {
    return ui[lang][key] ?? ui[defaultLang][key] ?? String(key);
  };
}

export function localizedPath(lang: Lang, path = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${lang}/${trimmed}/` : `/${lang}/`;
}

export function switchLocalePath(currentPath: string, target: Lang): string {
  const parts = currentPath.split("/").filter(Boolean);
  if (parts.length > 0 && isLang(parts[0])) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }
  return "/" + parts.join("/") + (currentPath.endsWith("/") ? "/" : "");
}

export function alternateLocaleHref(url: URL, target: Lang): string {
  return switchLocalePath(url.pathname, target);
}
