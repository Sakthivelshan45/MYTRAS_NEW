import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface RouterContextValue {
  pathname: string;
  navigate: (to: string, replace?: boolean) => void;
}

export function scrollToPageTop() {
  const resetScroll = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  resetScroll();
  window.requestAnimationFrame(resetScroll);
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname || "/" : "/",
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || "/");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to: string, replace = false) => {
    if (typeof window === "undefined") return;

    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname || "/";
    const hash = url.hash;

    if (replace) {
      window.history.replaceState({}, "", url.pathname + url.search + hash);
    } else {
      window.history.pushState({}, "", url.pathname + url.search + hash);
    }

    setPathname(nextPath);

    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else {
      scrollToPageTop();
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function usePathname(): string {
  return useContext(RouterContext).pathname;
}

export function useRouter() {
  const { navigate } = useContext(RouterContext);
  return {
    push: (href: string) => navigate(href, false),
    replace: (href: string) => navigate(href, true),
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => window.location.reload(),
    prefetch: () => {},
  };
}

export class NotFoundError extends Error {
  constructor() {
    super("NEXT_NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export function notFound(): never {
  throw new NotFoundError();
}
