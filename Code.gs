function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const list = Array.isArray(data.to) ? data.to : [data.to].filter(Boolean);
    const subject = String(data.subject || "อัปเดตเอกสารประจำวัน");
    const body = String(data.body || "มีรายการแจ้งเตือนใหม่ในระบบ กรุณาตรวจสอบ");

    list.forEach((email) => {
      if (email && String(email).includes("@")) {
        MailApp.sendEmail({
          to: String(email).trim(),
          subject: subject,
          body: body
        });
      }
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
