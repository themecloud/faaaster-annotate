import { render } from "preact";
import { App } from "./app.jsx";
import { Shell } from "./shell.jsx";
import { config } from "./config.js";
import { SHELL_KEY, SHELL_READY, SHELL_VERSION, shellAbove } from "./lib/shell.js";
import styles from "./styles.css";

const HOST_ID = "faaaster-annotate-root";

function mount(node) {
  const host = document.createElement("div");
  host.id = HOST_ID;
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = styles;
  shadow.appendChild(style);

  const root = document.createElement("div");
  root.className = "fa-app";
  shadow.appendChild(root);

  render(node, root);
}

function boot() {
  // The whole page is the annotation surface — never run twice.
  if (document.getElementById(HOST_ID)) return;

  // The agent's panel: the shell holds the sidebar, the page is in its frame
  // (lib/shell.js).
  if (config.shell) {
    if (window === window.top) mount(<Shell />);
    return;
  }
  if (window === window.top) {
    mount(<App />);
    return;
  }

  // In a frame, the widget runs only in the shell's page: anywhere else
  // (page builders, previews), the parent page runs it.
  const above = shellAbove();
  if (!above) return;
  if (above.shell) {
    mount(<App shell={above.shell} />);
    return;
  }
  above.window.addEventListener(
    SHELL_READY,
    () => {
      const shell = above.window[SHELL_KEY];
      if (shell && shell.version === SHELL_VERSION && !document.getElementById(HOST_ID)) {
        mount(<App shell={shell} />);
      }
    },
    { once: true }
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
