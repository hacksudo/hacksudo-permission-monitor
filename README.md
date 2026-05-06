# 🛡️ Hacksudo Permission Monitor

A Firefox extension that monitors website permission usage in real time and alerts users when sensitive permissions like camera, microphone, or location are accessed.

---

## 🚀 Features

- 🔍 Real-time permission monitoring
- 🚨 Instant alerts for sensitive permissions
- 🔴 Severity classification (CRITICAL / HIGH / SUSPICIOUS)
- 📊 Logs all permission events with timestamps
- 📌 Recent alerts always shown on top
- ❌ Duplicate alert prevention
- 🌐 Works on all websites (`<all_urls>`)

---

## ⚙️ Permissions Monitored

- Camera 🎥
- Microphone 🎤
- Geolocation 📍
- Other browser permissions

---

## 📁 Project Structure

```

Hacksudo-Permission-Monitor/
│── manifest.json
│── background.js
│── content.js
│── popup.html
│── popup.js
│── icons/
│   ├── icon16.png
│   ├── icon48.png
│   ├── icon128.png

````

---

## 🧠 How It Works

1. Extension injects `content.js` into every website  
2. Detects permission-related activity  
3. Sends data to `background.js`  
4. Background script:
   - Filters duplicate alerts  
   - Assigns severity levels  
   - Stores logs in browser storage  
5. Popup UI displays logs (newest first)

---

## 🔥 Severity Levels

| Level        | Meaning |
|--------------|--------|
| CRITICAL 🔴  | Camera / Microphone access |
| HIGH 🟠      | Geolocation access |
| SUSPICIOUS 🟡| Other permissions |

---

## 📦 Installation (Local Testing)

```bash
git clone https://github.com/your-username/Hacksudo-Permission-Monitor.git
````

Open Firefox:

```
about:debugging#/runtime/this-firefox
```

Click:

```
Load Temporary Add-on
```

Select:

```
manifest.json
```

---

## 🖼️ Icons

Make sure icons are placed in:

```
/icons/icon16.png
/icons/icon48.png
/icons/icon128.png
```

---

## 🧪 Usage

* Open any website
* Extension automatically monitors permissions
* Click extension icon to view alerts
* New alerts always appear on top

---

## 🛡️ Security Note

This extension runs completely in the browser.
No data is sent to any external server.

---

## 👨‍💻 Developer

Built by **Hacksudo**

---

## 📌 Future Improvements

* 🔔 Real-time toast notifications
* 🧠 AI-based risk scoring
* 📊 Dashboard for permission history
* 📤 Export logs to CSV
* 🌙 Dark mode UI

---

## 📜 License

MIT License — Free to use and modify
