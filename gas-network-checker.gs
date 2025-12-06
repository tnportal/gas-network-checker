const TELEGRAM_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN';
const CHAT_ID = 'YOUR_CHAT_ID';

// ========== CONFIG ==========
const DOMAINS = [
  'https://github.com/',//Use your url
];

const DELAY_MS = 3000; // 3 giây giữa mỗi lần check
const SEND_ONLY_ERROR = false; // true = chỉ gửi khi lỗi, false = gửi tất cả
// ============================

function checkAllTargets() {
  for (const url of DOMAINS) {
    const result = fetchCheck(url);

    if (!SEND_ONLY_ERROR || result.includes("❌")) {
      sendTelegram(result);
    }

    Utilities.sleep(DELAY_MS); // delay giữa các lần check
  }
}

function fetchCheck(url) {

 const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
  try {
    const response = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true,
      followRedirects: true,
      timeout: 30000
    });

    const status = response.getResponseCode();

    return `URL: ${url}\n✅ Status: ${status}\n⏱ Time: ${now}`;
  } catch (err) {
    return `URL: ${url}\n❌ FAILED (${now})\nLỗi: ${err.message}`;
  }
}

function sendTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      chat_id: CHAT_ID,
      text: message
    })
  });
}
