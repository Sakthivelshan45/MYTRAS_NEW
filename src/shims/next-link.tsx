import React from "react";
import { useRouter } from "./next-navigation";

export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string | { pathname?: string; hash?: string };
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
}

export default function Link({
  href,
  prefetch: _prefetch,
  replace = false,
  scroll: _scroll,
  onClick,
  children,
  ...rest
}: LinkProps) {
  const router = useRouter();
  const resolvedHref =
    typeof href === "string"
      ? href
      : `${href.pathname || ""}${href.hash ? `#${href.hash}` : ""}` || "/";

  const isExternal =
    resolvedHref.startsWith("http://") ||
    resolvedHref.startsWith("https://") ||
    resolvedHref.startsWith("mailto:") ||
    resolvedHref.startsWith("tel:");

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      isExternal ||
      rest.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (resolvedHref.startsWith("#")) {
      const targetId = resolvedHref.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        event.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    event.preventDefault();
    if (replace) {
      router.replace(resolvedHref);
    } else {
      router.push(resolvedHref);
    }
  };

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
