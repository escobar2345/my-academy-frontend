/* High-intent FAQ copy shared by the /faq page and the FAQPage JSON-LD.
   Keep the question and answer strings identical in both places so search
   engines and AI crawlers see the same Q&As that visitors read. */

export const SITE_URL = "https://lipacademy.vercel.app";

export const CONTACT = {
  whatsappDisplay: "+234 807 678 9825",
  whatsappHref: "https://wa.me/2348076789825",
  email: "lipacademy.com.ng@gmail.com",
  xHandle: "@Liptech00",
  xUrl: "https://x.com/Liptech00",
};

export const FAQ_ITEMS = [
  {
    id: "what-is-lip-academy",
    q: "What is Lip Academy (Learning Intelligence Platform) and where is it located?",
    a: "Lip Academy, also known as the Learning Intelligence Platform, is a tech academy based in Port Harcourt, Rivers State, Nigeria. We offer in-person training in Port Harcourt and online classes for students across Nigeria and worldwide.",
  },
  {
    id: "courses",
    q: "What tech skills and courses does Lip Academy teach?",
    a: "Lip Academy teaches Cybersecurity, Web Development (Frontend and Backend), and AI / AI Automation. Training is hands-on, with real-world projects that typically span 3 to 6 months.",
  },
  {
    id: "who-can-join",
    q: "Who can join Lip Academy?",
    a: "University students, school leavers, beginners, career switchers, and secondary-school bootcamps or summer camps can join Lip Academy.",
  },
  {
    id: "register",
    q: "How do I register for a cohort?",
    a: "Register for a Lip Academy cohort on the registration page at https://lipacademy.vercel.app/registration.",
    links: [{ to: "/registration", label: "Register for a cohort" }],
  },
  {
    id: "jobs",
    q: "Does Lip Academy help with job placement, internships, or career readiness?",
    a: "Yes. Lip Academy provides practical project-based training and talent placement with partner companies. See current opportunities at https://lipacademy.vercel.app/job-offer.",
    links: [{ to: "/job-offer", label: "View job offers and internships" }],
  },
  {
    id: "lip-security",
    q: "What is Lip Security and how can businesses partner with Lip?",
    a: "Lip Security provides authorized, permission-based website and digital footprint security testing. Businesses can also partner with Lip for custom web and app development and to hire trained tech talent. Learn more at https://lipacademy.vercel.app/services.",
    links: [{ to: "/services", label: "Explore Lip services" }],
  },
  {
    id: "contact",
    q: "How do I contact Lip Academy?",
    a: "Contact Lip Academy on WhatsApp at +234 807 678 9825 (https://wa.me/2348076789825) or by email at lipacademy.com.ng@gmail.com.",
    links: [
      {
        href: "https://wa.me/2348076789825",
        label: "WhatsApp +234 807 678 9825",
        external: true,
      },
      {
        href: "mailto:lipacademy.com.ng@gmail.com",
        label: "lipacademy.com.ng@gmail.com",
      },
    ],
  },
];

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE_URL}/faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function educationalOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Lip Academy",
    alternateName: "Learning Intelligence Platform",
    url: SITE_URL,
    areaServed: "Nigeria",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Port Harcourt",
      addressRegion: "Rivers State",
      addressCountry: "NG",
    },
    email: CONTACT.email,
    telephone: "+2348076789825",
    sameAs: [CONTACT.xUrl],
  };
}
