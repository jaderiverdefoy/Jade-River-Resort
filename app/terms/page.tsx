import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Terms of Service — Jade River Resort",
  description:
    "The terms that apply when you use the Jade River Resort website, send a booking enquiry or stay with us in Pahalgam.",
  path: "/terms",
});

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "These Terms of Service govern your use of the Jade River Resort website, operated by Defoy Hotels & Resorts (Defoy Innovation Solutions Pvt Ltd). By accessing or using this website, you agree to comply with these terms.",
    ],
  },
  {
    title: "Intellectual property",
    paragraphs: [
      "All content on this website — including text, photographs, graphics, logos and software — is the property of Jade River Resort or its licensors and is protected by applicable copyright and trademark laws. You may not reproduce, distribute or exploit any content without prior written permission.",
    ],
  },
  {
    title: "User responsibilities",
    paragraphs: [
      "When using this website, you agree not to engage in any unlawful or prohibited activity. In particular, you agree not to:",
    ],
    bullets: [
      "Violate any applicable law or regulation.",
      "Impersonate another person or provide false information.",
      "Attempt to interfere with the website's security or functionality.",
      "Use the website for a commercial purpose without authorisation.",
    ],
  },
  {
    title: "Bookings and stays",
    paragraphs: [
      "A booking enquiry sent through this website is a request, not an instant confirmation. Availability, the final rate and the terms of your stay are confirmed by the resort team in writing. Cancellation, payment, check-in and identification terms are set out on our policies page and in your booking confirmation.",
      "Rates and availability may change without notice. We ask that you check the details in your confirmation before travelling.",
    ],
  },
  {
    title: "Third-party links",
    paragraphs: [
      "This website may contain links to third-party websites or services that are not owned or controlled by Jade River Resort. We do not endorse, and are not responsible for, the content, privacy policies or practices of those third-party sites or services.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "Jade River Resort and its affiliates will not be liable for any direct, indirect, incidental, consequential or punitive damages arising from your use of this website or any content on it. We work to keep property details, rates and availability accurate, but we do not warrant that everything is complete or error-free.",
    ],
  },
  {
    title: "Changes to these terms",
    paragraphs: [
      "We may modify or replace these Terms of Service at any time. The latest version will always appear on this page. It is your responsibility to review this page periodically. Continued use of the website after a change means you accept the revised terms.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "These Terms of Service are governed by and construed in accordance with the laws of Jammu & Kashmir, India, without regard to conflict of law provisions.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ])}
      />
      <LegalPage
        eyebrow="Terms · Legal"
        title={
          <>
            Terms of <em className="mark-sage">service.</em>
          </>
        }
        intro="The terms that apply when you use this website, send a booking enquiry or stay at Jade River Resort."
        updated="3 December 2026"
        sections={sections}
        email={site.email}
        contactText="If you have any questions about these Terms of Service, please write to us at"
        links={[
          { label: "Privacy policy", href: "/privacy" },
          { label: "Stay policies", href: "/policies" },
          { label: "Contact", href: "/contact" },
        ]}
      />
    </>
  );
}
