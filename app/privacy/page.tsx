import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Logist Movers",
  description: "How Logist Movers handles information submitted through its carrier form and SMS signup.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#06101d] px-5 py-16 text-slate-200 sm:py-24">
      <article className="mx-auto max-w-3xl leading-7">
        <Link href="/#contact" className="text-cyan-300 underline">Back to Logist Movers</Link>
        <h1 className="mt-8 text-4xl font-black text-white">Privacy Policy</h1>
        <p className="mt-6">Logist Movers collects the contact and carrier details you provide through our website, including your name, phone number, email, MC number, equipment type and message. We use these details to respond to your inquiry and provide dispatch services.</p>
        <h2 className="mt-10 text-2xl font-bold text-white">Text messages</h2>
        <p className="mt-4">If you separately choose the SMS checkbox, we use your mobile number to send the dispatch service and load opportunity texts described on the form. The form submission records your choice and the wording displayed when you submitted it. You may reply STOP to opt out or contact us at logistmovers@gmail.com. We do not sell or share SMS opt-in data or mobile numbers with third parties or affiliates for their marketing or promotional purposes.</p>
        <h2 className="mt-10 text-2xl font-bold text-white">Form processing</h2>
        <p className="mt-4">Our carrier form is processed through FormSubmit, which delivers submissions to our business email. We may share information with service providers as needed to operate the form and messaging service, and when required by law. Please do not include sensitive personal information in your message.</p>
        <h2 className="mt-10 text-2xl font-bold text-white">Questions and requests</h2>
        <p className="mt-4">To ask about information you submitted or request its removal from our records, email <a className="text-cyan-300 underline" href="mailto:logistmovers@gmail.com">logistmovers@gmail.com</a>. You can also call (281) 716-3420.</p>
      </article>
    </main>
  );
}
