"use client";

export default function ContactForm() {
  return (
    <form
      className="mt-10 space-y-4 rounded-lg border p-6 bg-white"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thanks! This demo form does not submit anywhere yet.");
      }}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input className="w-full rounded-md border px-3 py-2" required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input type="email" className="w-full rounded-md border px-3 py-2" required />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea className="w-full rounded-md border px-3 py-2 min-h-[120px]" required />
      </div>
      <button
        type="submit"
        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700"
      >
        Send
      </button>
    </form>
  );
}
