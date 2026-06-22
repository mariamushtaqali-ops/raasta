import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Privacy Policy | raasta", description: "How raasta collects, uses, and protects waitlist information." };

export default function PrivacyPage() { return <LegalLayout title="Privacy Policy" updated="22 June 2026">
  <LegalSection title="1. Who we are"><p>raasta is an early-stage technology product helping overseas Pakistanis navigate property and legal processes in Pakistan. We are not a law firm and do not provide legal advice.</p></LegalSection>
  <LegalSection title="2. Information we collect"><p>When you join our waitlist, we collect your email address, country, area of interest, and any challenge you choose to describe. We also collect limited, aggregated website usage data through Plausible Analytics when analytics is configured.</p></LegalSection>
  <LegalSection title="3. How we use information"><p>We use your information to manage the waitlist, contact you about early access, understand user needs, improve the product, prevent misuse, and measure demand. We do not sell your personal information.</p></LegalSection>
  <LegalSection title="4. Legal basis and choices"><p>We process waitlist information because you ask us to keep you informed and because we have a legitimate interest in validating and improving the service. You can withdraw at any time by emailing us.</p></LegalSection>
  <LegalSection title="5. Service providers and transfers"><p>We use service providers including Supabase for data hosting, Vercel for application hosting, and Plausible for privacy-conscious analytics. Information may be processed outside your country. We select providers with appropriate security and data-protection measures.</p></LegalSection>
  <LegalSection title="6. Retention and security"><p>We retain waitlist information while we validate and launch the product, or until you ask us to delete it. We apply reasonable technical and organisational safeguards, but no internet service can guarantee absolute security.</p></LegalSection>
  <LegalSection title="7. Your rights"><p>Depending on where you live, you may have rights to access, correct, delete, restrict, or object to processing of your information. Contact us to make a request. We may need to verify your identity.</p></LegalSection>
  <LegalSection title="8. Contact"><p>For privacy questions or deletion requests, email <a className="font-medium text-brand underline" href="mailto:privacy@raasta.pk">privacy@raasta.pk</a>.</p></LegalSection>
</LegalLayout>; }
