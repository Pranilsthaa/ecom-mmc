import {
  DEFAULT_LOCALE,
  isLocale,
  translations,
} from "@/lib/i18n/translations";
import {
  IMAGE_EXTENSIONS,
  MAX_IMAGES,
  MAX_IMAGE_BYTES,
  MAX_IMAGE_MB,
  detectImageType,
} from "@/lib/image-upload";
import { isService, quoteText, validateQuote } from "@/lib/order-validation";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";

const DEFAULT_RECIPIENT = "magicmemory38@gmail.com";

type ValidatedAttachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

type AttachmentCheckResult =
  | { ok: true; attachments: ValidatedAttachment[] }
  | { ok: false; status: 400 | 413; message: string };

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ] as string,
  );

function createTransport() {
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    host: process.env.MAIL_HOST ?? "smtp.gmail.com",
    port: Number(process.env.MAIL_PORT ?? 465),
    secure: (process.env.MAIL_PORT ?? "465") === "465",
    auth: { user, pass },
  });
}

async function validateAttachments(
  files: File[],
): Promise<AttachmentCheckResult> {
  if (files.length > MAX_IMAGES) {
    return {
      ok: false,
      status: 400,
      message: `You can attach up to ${MAX_IMAGES} images.`,
    };
  }

  const attachments: ValidatedAttachment[] = [];

  for (const file of files) {
    if (file.size > MAX_IMAGE_BYTES) {
      return {
        ok: false,
        status: 413,
        message: `Each image must be ${MAX_IMAGE_MB} MB or smaller.`,
      };
    }

    if (file.size === 0 || !Object.hasOwn(IMAGE_EXTENSIONS, file.type)) {
      return {
        ok: false,
        status: 400,
        message: "Only JPG, PNG, WebP, and GIF images are allowed.",
      };
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const detectedType = detectImageType(bytes);
    if (!detectedType || !Object.hasOwn(IMAGE_EXTENSIONS, detectedType)) {
      return {
        ok: false,
        status: 400,
        message: "One of the uploaded files is not a valid image.",
      };
    }

    attachments.push({
      filename: `${randomUUID()}.${IMAGE_EXTENSIONS[detectedType]}`,
      content: Buffer.from(bytes),
      contentType: detectedType,
    });
  }

  return { ok: true, attachments };
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { status: "error", message: "Invalid form data." },
      { status: 400 },
    );
  }

  const rawLocale = quoteText(formData.get("locale"));
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const t = translations[locale];

  const values = Object.fromEntries(
    [...formData.entries()].filter(([, v]) => typeof v === "string"),
  );
  const rawImages = [
    ...formData.getAll("images"),
    ...formData.getAll("photos"),
  ].filter((v): v is File => v instanceof File && v.size > 0);

  const service = quoteText(values.service);
  if (!isService(service)) {
    return Response.json(
      {
        status: "error",
        message: t.quoteAction.formError,
        fieldErrors: { service: t.quoteAction.chooseServiceError },
      },
      { status: 400 },
    );
  }

  // Validate text fields first; image files are checked separately with magic bytes.
  const fieldErrors = validateQuote(values, t, []);
  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      { status: "error", message: t.quoteAction.formError, fieldErrors },
      { status: 400 },
    );
  }

  let attachments: ValidatedAttachment[] = [];
  if (service === "frame" && rawImages.length > 0) {
    const checked = await validateAttachments(rawImages);
    if (!checked.ok) {
      return Response.json(
        {
          status: "error",
          message: checked.message,
          fieldErrors: { photos: checked.message },
        },
        { status: checked.status },
      );
    }
    attachments = checked.attachments;
  }

  const transport = createTransport();
  if (!transport) {
    console.error(
      "Order email is not configured: set MAIL_USER and MAIL_APP_PASSWORD.",
    );
    return Response.json(
      { status: "error", message: t.wizard.sendError },
      { status: 500 },
    );
  }

  // Email content is always English: it's read by the shop owner.
  const en = translations.en;
  const details: [string, string][] = [
    ["Service", en.quoteAction.serviceLabels[service]],
    ["WhatsApp number", quoteText(values.whatsapp)],
    ["City or area", quoteText(values.location)],
    ["Event date", quoteText(values.eventDate)],
    ["Text for the frame", quoteText(values.frameText, 120)],
  ];
  if (service === "flowers") {
    details.push(["How the flowers will reach us", quoteText(values.arrival)]);
  } else {
    details.push([
      "Photos attached",
      attachments.length ? String(attachments.length) : "None",
    ]);
  }
  const rows = details.filter(([, value]) => value);

  try {
    await transport.sendMail({
      from: `"Magic Memory Craft Website" <${process.env.MAIL_USER}>`,
      to: process.env.ORDER_RECIPIENT ?? DEFAULT_RECIPIENT,
      subject: `Quote request: ${en.quoteAction.serviceLabels[service]}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2>New quote request</h2><table cellpadding="6">${rows
        .map(
          ([label, value]) =>
            `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("")}</table>`,
      attachments,
    });
  } catch (error) {
    console.error("Failed to send order email", error);
    return Response.json(
      { status: "error", message: t.wizard.sendError },
      { status: 502 },
    );
  }

  return Response.json({ status: "sent" });
}
