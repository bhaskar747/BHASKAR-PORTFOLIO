import ContactForm from "./ContactForm";
export const metadata = {
  title: "Contact | Bhaskar Reddy",
  description: "Get in touch for collaboration, roles, or project work.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Contact</h1>

      <p className="text-gray-700">
        For opportunities or collaboration, send an email or connect via LinkedIn.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <a
          href="mailto:c.bhaskarreddy03@gmail.com"
          className="rounded-lg border p-6 bg-white hover:bg-gray-50"
        >
          <div className="font-semibold">Email</div>
          <div className="text-gray-700">c.bhaskarreddy03@gmail.com</div>
        </a>

        <a
          href="https://linkedin.com/in/bhaskarreddychinthakunta"
          target="_blank"
          rel="noopener"
          className="rounded-lg border p-6 bg-white hover:bg-gray-50"
        >
          <div className="font-semibold">LinkedIn</div>
          <div className="text-blue-700">linkedin.com/in/bhaskarreddychinthakunta</div>
        </a>
      </div>

      <ContactForm />
    </main>
  );
}
