export const photoExtensions: Readonly<Record<string, string>> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function isValidPhoto(photo: File) {
  return Object.hasOwn(photoExtensions, photo.type) && photo.size > 0 && photo.size <= 5 * 1024 * 1024;
}

function encodeText(value: string) {
  const bytes = new TextEncoder().encode(value);
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

function wrapBase64(value: string) {
  return value.match(/.{1,76}/g)?.join("\r\n") ?? "";
}

function readPhoto(photo: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(String(reader.result).split(",", 2)[1]);
    reader.readAsDataURL(photo);
  });
}

export async function downloadPhotoDraft(emailUrl: string, photo: File) {
  const draft = new URL(emailUrl);
  const body = draft.searchParams.get("body") ?? "";
  const subject = draft.searchParams.get("subject") ?? "";
  const subjectWords = subject.match(/.{1,10}/gu)?.map((word) => `=?UTF-8?B?${encodeText(word)}?=`);
  const boundary = "magic-memory-crafts-quote";
  const extension = photoExtensions[photo.type];
  const attachment = await readPhoto(photo);
  const message = [
    `To: ${draft.pathname}`,
    `Subject: ${subjectWords?.join("\r\n ") ?? ""}`,
    "X-Unsent: 1",
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(encodeText(body)),
    `--${boundary}`,
    `Content-Type: ${photo.type}`,
    "Content-Transfer-Encoding: base64",
    `Content-Disposition: attachment; filename="frame-photo.${extension}"`,
    "",
    wrapBase64(attachment),
    `--${boundary}--`,
    "",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([message], { type: "message/rfc822" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "magic-memory-crafts-quote.eml";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
