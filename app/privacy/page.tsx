import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy Policy — Jade River Resort",
  description:
    "How Jade River Resort collects, uses, shares and protects the personal information you share when you enquire about or book a stay.",
  path: "/privacy",
});

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Jade River Resort, operated by Defoy Hotels & Resorts (Defoy Innovation Solutions Pvt Ltd), values the privacy and security of your personal information. This Privacy Policy explains how we collect, use, disclose and safeguard your data when you visit this website, send an enquiry or stay with us.",
    ],
  },
  {
    title: "Information we collect",
    paragraphs: [
      "We collect personal information you choose to give us — such as your name, email address, phone number, travel dates, room preference and any notes you add to a booking enquiry.",
      "We also collect limited technical information automatically, including your IP address, device and browser details, and the pages you visit, through cookies and analytics tools.",
    ],
  },
  {
    title: "How we use your information",
    paragraphs: [
      "We use your information to respond to enquiries, check availability, confirm reservations, prepare for your arrival, improve the website and, where you have agreed, send occasional updates.",
      "We do not use your personal information for any purpose unrelated to your enquiry, your stay or the operation of this website.",
    ],
  },
  {
    title: "Information sharing",
    paragraphs: [
      "We do not sell, trade or rent your personal information to third parties. We may share it with trusted service providers who help us operate the website or deliver a service you have requested, and only to the extent needed for that service. Those providers are required to keep the information confidential.",
    ],
  },
  {
    title: "Data security",
    paragraphs: [
      "We use industry-standard measures to protect your information against unauthorised access, alteration, disclosure or destruction. However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You may ask us to access, correct or delete the personal information we hold about you. You can opt out of marketing communications at any time by using the unsubscribe link in an email or by writing to us.",
      "We will respond to reasonable requests within a practical timeframe, subject to any records we are required to keep by law.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. The latest version will always appear on this page with the date shown above. Your continued use of the website after a change means you accept the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <LegalPage
        eyebrow="Privacy · Legal"
        title={
          <>
            Privacy <em className="mark-sage">policy.</em>
          </>
        }
        intro="What we collect when you enquire, book or stay — why we collect it, who we share it with, and the choices you have."
        updated="3 December 2026"
        sections={sections}
        email={site.email}
        contactText="If you have any questions about this Privacy Policy, or want to access, correct or delete your information, write to us at"
        links={[
          { label: "Terms of service", href: "/terms" },
          { label: "Stay policies", href: "/policies" },
          { label: "Contact", href: "/contact" },
        ]}
      />
    </>
  );
}
