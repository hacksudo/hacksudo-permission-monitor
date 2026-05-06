const container = document.getElementById("logs");

// 🎯 ICONS (HTML based)
function getIcon(p) {
  if (p === "camera") return `<span class="icon cam"></span>`;
  if (p === "microphone") return `<span class="icon mic"></span>`;
  if (p === "geolocation") return `<span class="icon loc"></span>`;
  return `<span class="icon"></span>`;
}

// 🎯 Severity color class
function getSeverityClass(s) {
  if (s === "CRITICAL") return "sev-critical";
  if (s === "HIGH") return "sev-high";
  return "sev-low";
}

browser.storage.local.get("logs").then(data => {
  const logs = data.logs || [];

  // ✅ UI dedup safety
  let unique = {};

  logs.forEach(log => {
    const key = log.permission + "_" + log.domain;
    unique[key] = log;
  });

  container.innerHTML = "";

  Object.values(unique).forEach(log => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <div class="row">
        ${getIcon(log.permission)}
        <span>${log.permission}</span>
      </div>

      <div class="domain">${log.domain}</div>

      <div class="${getSeverityClass(log.severity)}">
        ${log.severity}
      </div>
    `;

    container.appendChild(div);
  });
});
