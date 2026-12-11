import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SMS Terms | Logist Movers",
  description: "Terms for optional Logist Movers dispatch text messages.",
};

export default function SmsTermsPage() {
  return (
    <main className="min-h-screen bg-[#06101d] px-5 py-16 text-slate-200 sm:py-24">
      <article className="mx-auto max-w-3xl leading-7">
        <Link href="/#contact" className="text-cyan-300 underline">Back to Logist Movers</Link>
        <h1 className="mt-8 text-4xl font-black text-white">SMS Terms</h1>
        <p className="mt-6">If you check the optional SMS consent box on the Logist Movers carrier form, you agree to receive recurring texts about dispatch services and load opportunities at the mobile number you provide. Message frequency varies. Message and data rates may apply. Consent is not required to request dispatch information or services.</p>
        <p className="mt-5">Reply STOP to any message to opt out. Reply HELP for help, or contact us at <a className="text-cyan-300 underline" href="mailto:logistmovers@gmail.com">logistmovers@gmail.com</a> or (281) 716-3420. Delivery is subject to your mobile carrier and is not guaranteed.</p>
        <p className="mt-5">See our <Link className="text-cyan-300 underline" href="/privacy">Privacy Policy</Link> for information about how we handle your data.</p>
      </article>
    </main>
  );
}
