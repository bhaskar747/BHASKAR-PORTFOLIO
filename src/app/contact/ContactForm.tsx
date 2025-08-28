"use client";

import { useState } from "react";
import { sendContactEmail } from "./actions";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  return (
    <form
      className="mt-10 space-y-4 rounded-lg border p-6 bg-white"
      action={async (formData) => {
        setStatus("sending");
        setError("");
        const res = await sendContactEmail(formData);
        if (res.ok) {
          setStatus("sent");
        } else {
          setStatus("error");
          setError(res.error || "Something went wrong.");
        }
      }}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input name="name" className="w-full rounded-md border px-3 py-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input name="email" type="email" className="w-full rounded-md border px-3 py-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea name="message" className="w-full rounded-md border px-3 py-2 min-h-[120px]" required />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send"}
      </button>

      {status === "sent" && <p className="text-green-600 mt-2">Thanks! Message sent.</p>}
      {status === "error" && <p className="text-red-600 mt-2">{error}</p>}
    </form>
  );
}
