import { t } from "../lib/i18n.js";
import {
  IconComment,
  IconCursor,
  IconEye,
  IconEyeOff,
  IconList,
  IconPower,
  IconPin,
  IconRegion,
  IconDraw,
  IconAgent,
} from "./icons.jsx";

const TOOLS = [
  { value: "pin", Icon: IconPin, label: "toolPin" },
  { value: "region", Icon: IconRegion, label: "toolRegion" },
  { value: "draw", Icon: IconDraw, label: "toolDraw" },
];

export function Toolbar({
  mode,
  onMode,
  tool,
  onTool,
  pinsVisible,
  onTogglePins,
  sidebarOpen,
  onToggleSidebar,
  count,
  loading,
  onDisable,
  agent = false,
  agentOpen = false,
  agentBusy = false,
  onToggleAgent,
}) {
  return (
    <div class="fa-toolbar" role="toolbar" aria-label="Faaaster annotate">
      <div class="fa-toolbar-modes">
        <button
          type="button"
          class={"fa-mode-btn" + (mode === "comment" ? " fa-active" : "")}
          onClick={() => onMode("comment")}
          title={t.annotate}
        >
          <IconComment />
          <span>{t.annotate}</span>
        </button>
        <button
          type="button"
          class={"fa-mode-btn" + (mode === "browse" ? " fa-active" : "")}
          onClick={() => onMode("browse")}
          title={t.navigate}
        >
          <IconCursor />
          <span>{t.navigate}</span>
        </button>
      </div>
      {mode === "comment" && (
        <div class="fa-tools" role="radiogroup">
          {TOOLS.map(({ value, Icon, label }) => (
            <button
              type="button"
              key={value}
              role="radio"
              aria-checked={tool === value}
              aria-label={t[label]}
              class={"fa-icon-btn" + (tool === value ? " fa-active" : "")}
              onClick={() => onTool(value)}
              title={t[label]}
            >
              <Icon />
            </button>
          ))}
        </div>
      )}
      <div class="fa-toolbar-sep" />
      <button
        type="button"
        class="fa-icon-btn"
        onClick={onTogglePins}
        title={pinsVisible ? t.hidePins : t.showPins}
      >
        {pinsVisible ? <IconEye /> : <IconEyeOff />}
      </button>
      <button
        type="button"
        class={"fa-icon-btn" + (sidebarOpen ? " fa-active" : "")}
        onClick={onToggleSidebar}
        title={t.tasks}
      >
        <IconList />
        {loading ? (
          <span class="fa-badge fa-badge-loading" />
        ) : (
          count > 0 && <span class="fa-badge">{count}</span>
        )}
      </button>
      {agent && (
        <button
          type="button"
          class={"fa-icon-btn" + (agentOpen ? " fa-active" : "")}
          onClick={onToggleAgent}
          title={t.agent}
        >
          <IconAgent />
          {agentBusy && <span class="fa-badge fa-badge-loading" />}
        </button>
      )}
      <div class="fa-toolbar-sep" />
      <button type="button" class="fa-icon-btn fa-quit" onClick={onDisable} title={t.quit}>
        <IconPower />
      </button>
    </div>
  );
}
