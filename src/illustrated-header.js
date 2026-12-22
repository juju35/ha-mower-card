// ---------------------------------------------------------------------------
// Illustrated header
// ---------------------------------------------------------------------------
// A garden at the right of the header, 230 × 80 (x 200 to 430, 26 more with the detail button), fading in after the
// text: sun or moon, clouds, a parasol and a deckchair in front of a hedge, on striped grass; the mower's picture stands
// on the 10 px lawn strip that runs under the whole header. Rain: dark clouds and drops; mowing: cut grass flies behind
// the mower. No ids, so that two cards on a page never share one.
export const gardenSvg = ({ night, activity, wide }) => {
  const k = (day, dark) => (night ? dark : day);
  return `<svg class="mc-scene" viewBox="200 0 ${wide ? 256 : 230} 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${night ? `<circle cx="290" cy="16" r="19.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="290" cy="16" r="6.5" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="288" cy="14.5" r="1.56"/><circle cx="292.2" cy="17.4" r="1.95"/><circle cx="289.4" cy="19.4" r="0.97"/></g>` : `<circle cx="290" cy="16" r="22.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="290" cy="16" r="7.5" fill="#ffb400"/>`}
    ${night ? [[212, 8], [252, 10], [314, 6], [350, 24], [402, 12], [424, 30]].map(([x, y], i) => `<circle class="mc-star${i % 2 ? " tw" : ""}" cx="${x}" cy="${y}" r=".7"/>`).join("") : ""}
    <g class="mc-cloud"><g transform="translate(238 18) scale(0.65)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g></g><g class="mc-cloud"><g transform="translate(334 12) scale(0.45)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g></g>
    <path d="M0 58q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0V74H0Z" fill="${k("#4f9c45", "#26533d")}"/>
    <rect x="200" y="72" width="256" height="8" fill="${k("#8fd069", "#2f6a44")}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${200 + i * 28} 72h14l-6 8h-14Z" fill="${k("#77c152", "#285c3b")}"/>`).join("")}
    <path d="M252 80V34" stroke="${k("#fff", "#8b98a8")}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M226 42Q252 16 278 42Q271 38 265 42Q258 38 252 42Q246 38 239 42Q233 38 226 42Z" fill="${k("#ff6b6b", "#a63a4a")}"/>
    <path d="M239 42Q241 28 252 29Q263 28 265 42Q258 38 252 42Q246 38 239 42Z" fill="${k("#fff", "#c9ced8")}"/>
    <path d="M262 79L268 71H286L294 60" stroke="${k("#a87447", "#8b7355")}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M269 69.5H286L293.5 59" stroke="${k("#3fa7e0", "#5a7fa8")}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M284 72l4 7" stroke="${k("#a87447", "#8b7355")}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M222 80v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="222" cy="75.4" r="1.5" fill="#ff6f91" opacity="${k("1", "0.6")}"/>
    <circle cx="222" cy="75.4" r=".55" fill="#fff3b0"/>
    <path d="M228 81v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="228" cy="76.4" r="1.5" fill="#ffd166" opacity="${k("1", "0.6")}"/>
    <circle cx="228" cy="76.4" r=".55" fill="#fff3b0"/>
    <path d="M234 80v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="234" cy="75.4" r="1.5" fill="#b48cff" opacity="${k("1", "0.6")}"/>
    <circle cx="234" cy="75.4" r=".55" fill="#fff3b0"/>
    ${activity === "rain" ? `<g class="mc-cloud"><g transform="translate(286 16) scale(1.15)"><g fill="${k("#8090a2", "#3d4c63")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.22"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#55657a", "#263247")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g>
      <g transform="translate(350 14)"><g fill="${k("#8090a2", "#3d4c63")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.22"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#55657a", "#263247")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g>
      <g transform="translate(406 16) scale(1.05)"><g fill="${k("#8090a2", "#3d4c63")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.22"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#55657a", "#263247")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g></g><g stroke="${k("#3f8fd0", "#8fb8e6")}" stroke-width="1.4" stroke-linecap="round" opacity=".7">${Array.from({ length: 22 }, (_, i) => `<path class="mc-drop" style="animation-delay:-${((i * 7) % 10) / 10}s" d="M${262 + ((i * 37) % 155)} ${30 + ((i * 13) % 40)}l-2.5 7"/>`).join("")}</g>` : ""}
    ${activity === "mowing" ? `<g class="mc-clip" stroke="${k("#4d9438", "#6fae5a")}" stroke-width="1.7" stroke-linecap="round"><path d="M300 76l-4 -3M296 69l-4 -3M292 62l-4 -3M288 71l-4 -3M284 64l-4 -3M280 73l-4 -3M276 66l-4 -3M272 75l-4 -3M268 68l-4 -3"/></g>` : ""}
    ${activity === "error" ? `<g transform="translate(${wide ? 246 : 286} 24) scale(1.5)"><path d="M0 -8l9 15h-18Z" fill="#e5383b" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 -2.5v4.5M0 4.7v.1" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ""}
  </svg>`;
};


// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".mc-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

// Night picture: forced by illustration_theme, else Home Assistant's dark mode alone (a light theme keeps the day
// picture after sunset).
export const isNight = (hass, config) => {
  const theme = config?.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// Status (and charging / rain binary sensors) → activity of the picture.
export const activityOf = (state, charging, raining) => {
  if (["mowing", "edgecut", "zoning", "starting", "searching_zone", "leaving"].includes(state)) return "mowing";
  if (state === "returning") return "returning";
  if (state === "docked") return charging ? "charging" : "docked";
  if (state === "error" || state === "escaped_digital_fence") return "error";
  if (state === "rain_delayed" || raining) return "rain";
  return null;
};
