import { NextResponse } from "next/server";

const MAX_MESSAGE = 12_000;

const PROJECT_TYPES = [
  "Trailer Music",
  "Film Score",
  "Game Music",
  "Advertising",
  "Mixing & Mastering",
  "Coaching",
  "Sync/Licensing",
  "Other",
] as const;

type ValidPayload = {
  name: string;
  email: string;
  projectType: (typeof PROJECT_TYPES)[number];
  message: string;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function validate(data: unknown):
  | { ok: true; value: ValidPayload }
  | { ok: false } {
  if (!isRecord(data)) return { ok: false };
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const projectType =
    typeof data.projectType === "string" ? data.projectType.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!name || !email || !message) return { ok: false };
  if (message.length > MAX_MESSAGE) return { ok: false };
  if (!email.includes("@")) return { ok: false };
  if (
    !PROJECT_TYPES.includes(
      projectType as (typeof PROJECT_TYPES)[number]
    )
  ) {
    return { ok: false };
  }
  return {
    ok: true,
    value: {
      name,
      email,
      projectType: projectType as (typeof PROJECT_TYPES)[number],
      message,
    },
  };
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = validate(json);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Invalid or incomplete payload" },
      { status: 400 }
    );
  }

  const { name, email, projectType, message } = parsed.value;

  // Placeholder: this logs to the server only. In production, wire to Resend, Nodemailer,
  // or your transactional provider and send to info@nineworldsapart.com (or site.contactEmail).
  // Example: await resend.emails.send({ from, to: 'info@nineworldsapart.com', subject, html: ... })
  console.log("[contact]", {
    name,
    email,
    projectType,
    messageLength: message.length,
  });

  return NextResponse.json(
    { ok: true, message: "Message accepted for delivery." },
    { status: 200 }
  );
}
