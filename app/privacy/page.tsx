import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";

const updated = "December 2, 2026";

export const metadata: Metadata = {
    title: "Privacy Policy | System Castle",
    description: "Learn how System Castle handles information submitted through its website.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-slate-50 px-5 py-16 sm:py-24">
            <article className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
                <Link href="/" className="text-sm font-medium text-indigo-700 hover:text-indigo-900">
                    ← System Castle home
                </Link>
                <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-indigo-700">System Castle</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Privacy Policy</h1>
                <p className="mt-4 text-sm text-slate-500">Last updated: {updated}</p>
                <p className="mt-6 leading-7 text-slate-600">
                    This policy explains how System Castle handles information when you visit this website or contact us through it.
                </p>

                <Section title="Information you provide">
                    <p>The contact form asks for your name, email address, phone number, and message. A company name may also be provided. We use these details to respond to your inquiry and discuss the services or project you asked about.</p>
                </Section>

                <Section title="How contact messages are handled">
                    <p>When you submit the form, the website sends your message to System Castle’s designated contact email using an email delivery service. The website code does not save contact submissions in a website database. The resulting email may remain in the recipient’s mailbox and related email systems until it is deleted under their retention practices.</p>
                </Section>

                <Section title="Service providers and embedded content">
                    <p>We use service providers needed to host and operate the website and deliver contact messages. The website embeds a Google Maps map in its contact section. Loading that map connects your browser to Google, which may receive technical information such as your IP address and browser details. Those providers handle information under their own privacy terms.</p>
                    <p>We do not sell personal information submitted through the contact form. We may disclose information when needed to respond to a legal request, protect the website or our rights, or comply with applicable law.</p>
                </Section>

                <Section title="Cookies and similar technologies" id="cookies">
                    <p>The website code reviewed for this policy does not include an analytics or advertising tracking script. Hosting or embedded third-party services, including Google Maps, may use cookies or similar technologies under their own policies. Your browser settings can help you manage cookies.</p>
                </Section>

                <Section title="Retention and security">
                    <p>We keep inquiry information for as long as reasonably needed to respond, manage a business relationship, and meet legal or record-keeping requirements. We use reasonable safeguards, but no website or email transmission can be guaranteed completely secure.</p>
                </Section>

                <Section title="Your choices and requests">
                    <p>You may ask us to access, correct, or delete personal information you submitted, subject to applicable legal and business record-keeping requirements. Contact us using the details below.</p>
                </Section>

                <Section title="Changes to this policy">
                    <p>We may update this policy as the website or our practices change. The updated date at the top of this page shows when the latest version was posted.</p>
                </Section>

                <Section title="Contact System Castle">
                    <p>Email: <a className="font-medium text-indigo-700 underline" href="mailto:info@systemcastle.com">info@systemcastle.com</a></p>
                    <p>System Castle, 3rd floor, 101 East AKM Fazl-ul-Haq Road, Block I, G-7/2, Blue Area, Islamabad, Pakistan.</p>
                </Section>

                <div className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-500">
                    Also see our <Link className="text-indigo-700 underline" href="/terms">Terms of Service</Link>.
                </div>
            </article>
        </main>
    );
}

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
    return (
        <section className="mt-8" id={id}>
            <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
            <div className="mt-3 space-y-3 leading-7 text-slate-600">{children}</div>
        </section>
    );
}
