console.log("Hacksudo running");

// 🔥 TEST ALERT (ensures system works)
setTimeout(() => {
  showWarning("SYSTEM ACTIVE", ["Monitoring started"]);
}, 1500);


// -------- PERMISSION MONITOR --------
["camera", "microphone", "geolocation"].forEach(p => {
  try {
    navigator.permissions.query({ name: p }).then(status => {

      function send() {
        browser.runtime.sendMessage({
          type: "PERMISSION_STATUS",
          permission: p,
          state: status.state
        });
      }

      send();
      status.onchange = send;

    });
  } catch {}
});


// -------- ALERT UI --------
function showWarning(level, reasons) {
  const old = document.getElementById("hacksudo-warning");
  if (old) old.remove();

  const div = document.createElement("div");
  div.id = "hacksudo-warning";

  div.innerHTML = `
    <div class="warn-box">
      <b>${level}</b><br>
      <small>${reasons.join(", ")}</small>
    </div>
  `;

  Object.assign(div.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: 999999
  });

  document.body.appendChild(div);

  setTimeout(() => div.remove(), 4000);
}


// -------- RECEIVE ALERT --------
browser.runtime.onMessage.addListener(msg => {
  if (msg.type === "SHOW_WARNING") {
    showWarning(msg.level, msg.reasons);
  }
});
