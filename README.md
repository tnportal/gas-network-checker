# gas-network-checker
Google Apps Script Network Checker

## How to Use

Follow the steps below to set up and run **gas-network-checker** in your Google Apps Script environment.

---

### 1. Create a New Google Apps Script Project

1. Go to **[https://script.google.com/](https://script.google.com/)**
2. Click **New Project**
3. Copy all source code from this repository into your script editor.

---

### 2. Configure Your Settings

Open the script and update the following variables:

```javascript
const TELEGRAM_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN';
const CHAT_ID = 'YOUR_TELEGRAM_CHAT_ID';

const DOMAINS = [
  'https://google.com',
];

const DELAY_MS = 3000;         // Delay between each check (in milliseconds)
const SEND_ONLY_ERROR = false; // true = only send failed checks
```

* Replace `TELEGRAM_TOKEN` with your BotFather token.
* Replace `CHAT_ID` with your Telegram chat ID.
* Add or remove domains/IP addresses in the `DOMAINS` array.

---

### 3. Test Manually

Click **Run** → choose function:

```
checkAllTargets
```

This allows you to confirm Telegram messages are being sent correctly.

---

### 4. Enable Automatic Monitoring (Trigger)

1. Go to **Extensions → Triggers**
2. Click **Add Trigger**
3. Configure:

   * **Function:** `checkAllTargets`
   * **Event source:** `Time-driven`
   * Choose interval (every 1 min, 5 min, hourly, etc.)

Save → authorize the script → done.

Your network checks will now run automatically based on your trigger settings.

---

### 5. Logs & Debugging

Use:

```
View → Logs
```

to see fetch results, timing, and any errors that occur during execution.

---

### 6. Modify Behavior

You can customize:

* **Check interval** → adjust the time-driven trigger
* **Delay between checks** (inside one run) → edit `DELAY_MS`
* **Send only errors** → `SEND_ONLY_ERROR = true`
* **Add more domains** → update the `DOMAINS` array

---

### 7. Limitations

* Google Apps Script execution time is limited (typically 6 minutes per run).
* Frequent checks (every few seconds) are possible inside one run, but not 24/7.
* HTTP-based “ping” is not the same as ICMP ping.

---

You're all set!
Your GAS script will now monitor domains/IPs and send real-time alerts to Telegram. 🚀
