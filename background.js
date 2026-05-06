function getDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "unknown";
  }
}

// 🔥 Severity logic
function getSeverity(permission) {
  if (permission === "camera" || permission === "microphone") return "CRITICAL";
  if (permission === "geolocation") return "HIGH";
  return "SUSPICIOUS";
}

// ✅ Prevent rapid duplicate alerts (NEW FIX)
let recentKeys = new Map();

function isDuplicate(key) {
  const now = Date.now();

  if (recentKeys.has(key)) {
    const lastTime = recentKeys.get(key);

    // ignore duplicates within 3 seconds
    if (now - lastTime < 3000) return true;
  }

  recentKeys.set(key, now);

  // cleanup memory
  setTimeout(() => recentKeys.delete(key), 4000);

  return false;
}

browser.runtime.onMessage.addListener((msg, sender) => {

  if (!sender.tab) return;

  if (msg.type === "PERMISSION_STATUS") {

    if (msg.state === "prompt") return;

    const domain = getDomain(sender.tab.url);
    const key = `${domain}-${msg.permission}`;

    // 🚫 STOP DUPLICATES HERE
    if (isDuplicate(key)) return;

    browser.storage.local.get("logs").then(data => {
      let logs = data.logs || [];

      // remove old duplicate if exists
      logs = logs.filter(
        l => `${l.domain}-${l.permission}` !== key
      );

      const severity = getSeverity(msg.permission);

      // ✅ NEWEST FIRST
      logs.unshift({
        permission: msg.permission,
        domain,
        severity,
        time: Date.now()
      });

      browser.storage.local.set({ logs });

      // 🚨 ALERT TO CONTENT SCRIPT
      browser.tabs.sendMessage(sender.tab.id, {
        type: "SHOW_WARNING",
        level: severity,
        reasons: [`${msg.permission} → ${domain}`]
      });
    });
  }
});
