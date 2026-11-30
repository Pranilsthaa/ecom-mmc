"use server";

export type Service = "frame" | "flowers";

export type OrderState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: Record<string, string>;
    }
  | { status: "draft"; emailUrl: string };

const QUOTE_RECIPIENT = "hello@memoryframe.com";
const SERVICE_LABELS = { frame: "Photo frame", flowers: "Flower preservation" };
const REQUEST_FIELDS: Record<Service, Record<string, string>> = {
  frame: {
    frameSize: "Frame size", finish: "Finish", quantity: "Quantity",
    mat: "Mat", glass: "Glazing", engraving: "Engraving", gift: "Gift options",
    giftMessage: "Gift message", photoStory: "About the photo",
  },
  flowers: {
    occasion: "Occasion", eventDate: "Event date", arrangementSize: "Arrangement size",
    flowerDescription: "About the flowers", style: "Keepsake style",
    extras: "Extras", arrival: "Preferred delivery method",
  },
};

const SERVICE_REQUIRED: Record<Service, Record<string, string>> = {
  frame: {
    frameSize: "Pick a frame size.",
    finish: "Pick a wood finish.",
    quantity: "How many frames would you like?",
  },
  flowers: {
    occasion: "Let us know what the flowers are from.",
    eventDate: "Add the date of your event.",
    style: "Choose a keepsake style.",
    arrival: "Tell us how your flowers will reach us.",
  },
};

const MAX_FIELD_LENGTH = 2000;

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : "";
}

export async function prepareQuote(
  _prev: OrderState,
  formData: FormData,
): Promise<OrderState> {
  const service = text(formData, "service");
  if (service !== "frame" && service !== "flowers") {
    return {
      status: "error",
      message: "Please choose a photo frame or flower preservation first.",
      fieldErrors: {},
    };
  }

  const fieldErrors: Record<string, string> = {};
  const required = SERVICE_REQUIRED[service];
  for (const [name, message] of Object.entries(required)) {
    if (!text(formData, name)) fieldErrors[name] = message;
  }

  if (service === "frame") {
    const quantity = Number(text(formData, "quantity"));
    if (text(formData, "quantity") && (!Number.isInteger(quantity) || quantity < 1 || quantity > 50)) {
      fieldErrors.quantity = "Choose between 1 and 50 frames.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "A few details need a second look.",
      fieldErrors,
    };
  }

  const details = Object.entries(REQUEST_FIELDS[service]).flatMap(([name, label]) => {
    const value = formData.getAll(name)
      .filter((entry): entry is string => typeof entry === "string")
      .map((entry) => entry.trim().slice(0, MAX_FIELD_LENGTH))
      .filter(Boolean)
      .join(", ");
    return value ? [`${label}: ${value}`] : [];
  });
  const subject = encodeURIComponent(`Quote request: ${SERVICE_LABELS[service]}`);
  const body = encodeURIComponent([
    "Hi Magic Memory Crafts,",
    "",
    `I’d like a quote for this keepsake: ${SERVICE_LABELS[service]}.`,
    "",
    ...details,
    "",
    "Please let me know the price, timing, and what you need from me. Thank you!",
  ].join("\r\n"));

  return { status: "draft", emailUrl: `mailto:${QUOTE_RECIPIENT}?subject=${subject}&body=${body}` };
}
