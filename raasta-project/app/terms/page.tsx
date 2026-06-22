import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal-layout";

export const metadata: Metadata = { title: "Terms of Service | raasta", description: "Terms governing use of the raasta waitlist website." };

export default function TermsPage() { return <LegalLayout title="Terms of Service" updated="22 June 2026">
  <LegalSection title="1. About these terms"><p>These terms govern your use of the raasta website and waitlist. By using this site, you agree to these terms. If you do not agree, do not use the site.</p></LegalSection>
  <LegalSection title="2. Informational service only"><p>raasta is a technology product in development. It is not a law firm, does not provide legal advice, and does not create a lawyer-client relationship. Information on this site is general and should not be relied on as a substitute for advice from a qualified professional familiar with your circumstances.</p></LegalSection>
  <LegalSection title="3. Waitlist"><p>Joining the waitlist does not guarantee access, a launch date, pricing, or any particular feature. We may change, pause, or discontinue the planned service. You must provide accurate information and may not submit information on behalf of someone else without authority.</p></LegalSection>
  <LegalSection title="4. Acceptable use"><p>You may not interfere with the site, attempt unauthorised access, submit malicious content, scrape the service, impersonate another person, or use the site unlawfully. We may restrict access where needed to protect the service or its users.</p></LegalSection>
  <LegalSection title="5. Intellectual property"><p>The site, brand, design, and original content belong to raasta or its licensors. These terms do not transfer any intellectual-property rights to you.</p></LegalSection>
  <LegalSection title="6. Disclaimers and liability"><p>The site is provided on an “as available” basis. To the fullest extent permitted by law, we disclaim implied warranties and are not responsible for decisions, losses, delays, or outcomes arising from reliance on the site or third-party services.</p></LegalSection>
  <LegalSection title="7. Changes"><p>We may update these terms as the product develops. The updated date above shows when the latest version took effect. Continued use after an update means you accept the revised terms.</p></LegalSection>
  <LegalSection title="8. Contact"><p>Questions about these terms can be sent to <a className="font-medium text-brand underline" href="mailto:hello@raasta.pk">hello@raasta.pk</a>.</p></LegalSection>
</LegalLayout>; }
