import { useEffect } from "react";

/** Keeps a private page out of search engines and stops its address leaking through the Referer header. */
export const usePrivatePage = (title: string) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;
    const metas = [
      ["robots", "noindex, nofollow, noarchive"],
      ["referrer", "no-referrer"],
    ].map(([name, content]) => {
      const el = document.createElement("meta");
      el.setAttribute("name", name);
      el.setAttribute("content", content);
      el.dataset.privatePage = "true";
      document.head.appendChild(el);
      return el;
    });
    return () => {
      document.title = prevTitle;
      metas.forEach((m) => m.remove());
    };
  }, [title]);
};
