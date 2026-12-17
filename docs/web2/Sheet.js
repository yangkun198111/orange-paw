import React, { useLayoutEffect, useRef } from "./vendor.js";
import { createPortal } from "./vendor.js";
function Sheet({ label, close, report = false, children }) {
  const cover = useRef(null);
  const cancel = useRef(close);
  cancel.current = close;
  useLayoutEffect(() => {
    const target = cover.current;
    const last = document.activeElement;
    const y = window.scrollY;
    const body = document.body, prev = body.style.cssText;
    const vv = window.visualViewport;
    const size = () => {
      target.style.height = (vv?.height || window.innerHeight) + "px";
      target.style.top = (vv?.offsetTop || 0) + "px";
    };
    const key = (e) => {
      if (e.key === "Escape") cancel.current();
      if (e.key !== "Tab") return;
      const nodes = target.querySelectorAll("button:not(:disabled),input,select,a[href]");
      const first = nodes[0], end = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        end?.focus();
      }
      if (!e.shiftKey && document.activeElement === end) {
        e.preventDefault();
        first?.focus();
      }
    };
    Object.assign(body.style, { position: "fixed", width: "100%", top: -y + "px", overflow: "hidden" });
    size();
    window.addEventListener("keydown", key);
    window.addEventListener("resize", size);
    vv?.addEventListener("resize", size);
    vv?.addEventListener("scroll", size);
    target.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", size);
      vv?.removeEventListener("resize", size);
      vv?.removeEventListener("scroll", size);
      body.style.cssText = prev;
      last?.focus({ preventScroll: true });
      window.scrollTo(0, y);
    };
  }, []);
  return createPortal(/* @__PURE__ */ React.createElement("div", { ref: cover, className: "sheetCover" + (report ? " recipe" : ""), onClick: (e) => {
    if (e.target === e.currentTarget) close();
  } }, /* @__PURE__ */ React.createElement("div", { className: "sheetPanel", role: "dialog", "aria-modal": "true", "aria-label": label }, children)), document.body);
}
export {
  Sheet as default
};
