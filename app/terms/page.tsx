import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";

const updated = "December 2, 2026";

export const metadata: Metadata = {
    title: "Terms of Service | System Castle",
    description: "Terms for using the System Castle website.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="mt-8">
            <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
            <div className="mt-3 space-y-3 leading-7 text-slate-600">{children}</div>
        </section>
    );
}

export default function TermsOfServicePage() {
    return (
        <main className="min-h-screen bg-slate-50 px-5 py-16 sm:py-24">
            <article className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
                <Link href="/" className="text-sm font-medium text-indigo-700 hover:text-indigo-900">
                    ← System Castle home
                </Link>
                <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-indigo-700">System Castle</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Terms of Service</h1>
                <p className="mt-4 text-sm text-slate-500">Last updated: {updated}</p>
                <p className="mt-6 leading-7 text-slate-600">
                    These terms apply to your use of the System Castle website. By using the website, you agree to use it lawfully and in accordance with these terms.
                </p>

                <Section title="About this website">
                    <p>This website provides information about System Castle, its software, technology, and professional services. Website content is general information; it is not a binding offer to provide a particular service or a guarantee that a service is available in every location.</p>
                </Section>

                <Section title="Project inquiries and service agreements">
                    <p>Submitting a contact form or sending us a message does not create a client, agency, employment, or other contractual relationship. Any project work, scope, fees, delivery dates, and service obligations will be set out in a separate written agreement signed or otherwise accepted by the relevant parties.</p>
                </Section>

                <Section title="Acceptable use">
                    <p>You may not misuse the website, interfere with its operation, attempt unauthorized access, introduce malicious code, or use the website in a way that violates another person’s rights or applicable law.</p>
                </Section>

                <Section title="Website content and intellectual property">
                    <p>Unless stated otherwise, the text, branding, graphics, and other materials on this website belong to System Castle or are used with permission. You may view and share links to public pages for personal or business reference. You may not copy, republish, modify, or commercially use website materials without the owner’s prior written permission.</p>
                </Section>

                <Section title="Third-party services and links">
                    <p>The website may include links or embedded services operated by third parties, such as Google Maps. Those services are provided under their own terms and privacy policies. System Castle does not control third-party services or their availability.</p>
                </Section>

                <Section title="Changes and availability">
                    <p>We may update website content or change, suspend, or remove parts of the website at any time. We work to keep information useful and current, but do not promise that every page will always be available or error-free.</p>
                </Section>

                <Section title="Disclaimers and liability">
                    <p>The website and its general information are provided on an “as available” basis. To the extent allowed by applicable law, System Castle excludes implied warranties and is not liable for indirect or consequential loss arising from use of, or inability to use, this website. Nothing in these terms limits liability where the law does not allow that limitation.</p>
                </Section>

                <Section title="Applicable law">
                    <p>These terms are subject to applicable laws. Any mandatory rights or protections provided by the law that applies to you remain unaffected.</p>
                </Section>

                <Section title="Contact System Castle">
                    <p>Email: <a className="font-medium text-indigo-700 underline" href="mailto:info@systemcastle.com">info@systemcastle.com</a></p>
                    <p>System Castle, 3rd floor, 101 East AKM Fazl-ul-Haq Road, Block I, G-7/2, Blue Area, Islamabad, Pakistan.</p>
                </Section>

                <div className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-500">
                    Also see our <Link className="text-indigo-700 underline" href="/privacy">Privacy Policy</Link>.
                </div>
            </article>
        </main>
    );
}
