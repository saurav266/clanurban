import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowRight, Mail, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Frequently Asked Questions (FAQ) | Clan Urban (OPC) Private Limited",
  description:
    "Frequently Asked Questions about Clan Urban (OPC) Private Limited, Clan Fresh, Tanggy, websites, mobile applications, orders, payments, refunds, food safety, privacy, and support.",
  keywords: [
    "Clan Urban FAQ",
    "Clan Fresh FAQ",
    "Tanggy FAQ",
    "Clan Urban (OPC) Private Limited",
    "talktous@clanurban.in",
  ],
  openGraph: {
    title: "Frequently Asked Questions | Clan Urban (OPC) Private Limited",
    description:
      "Answers to common questions about Clan Urban, Clan Fresh, Tanggy, websites, mobile apps, orders, refunds, and support.",
    type: "website",
  },
};

const faqCategories = [
  {
    id: "sec-1",
    tocLabel: "1. About Clan Urban",
    title: "1. About Clan Urban",
    items: [
      {
        q: "What is Clan Urban (OPC) Private Limited?",
        a: "Clan Urban (OPC) Private Limited is a company that develops and operates digital platforms and consumer-facing brands in the food and related services space. The company provides information about its business, brands, products and services through its websites and operates the Clan Fresh and Tanggy mobile applications.",
      },
      {
        q: "What is the relationship between Clan Urban, Clan Fresh and Tanggy?",
        a: "Clan Urban (OPC) Private Limited is the company behind the Clan Fresh and Tanggy brands and applications. Clan Fresh and Tanggy are brands/platforms operated by the company and are not separate legal entities. Unless stated otherwise, the company’s applicable policies and legal notices govern the relevant services.",
      },
      {
        q: "What is the purpose of clanurban.in, tanggy.in and clanfresh.in?",
        a: "These websites are intended to provide customers and visitors with general information about Clan Urban, Clan Fresh and Tanggy, including brand details, product or service information, announcements, customer guidance, policies and contact information. They are not online ordering or checkout websites.",
      },
      {
        q: "Can I place an order through clanurban.in, tanggy.in or clanfresh.in?",
        a: "No. Orders cannot be placed through any of these websites. The websites do not provide an order cart, checkout or payment facility. If ordering is available for your location and the relevant products or services, please use the official Clan Fresh or Tanggy mobile application, as applicable.",
      },
      {
        q: "Do the websites accept online payments or booking requests?",
        a: "No. The websites do not accept payments, orders or bookings. Do not transfer money to any person or account on the assumption that a website enquiry or message is an accepted order. Any available ordering and payment process will be presented within the relevant official mobile application.",
      },
      {
        q: "What products or services are associated with the brands?",
        a: "The brands may feature food products and related offerings, which may include fresh chicken, fish, mutton, prepared food and other categories. The actual range, specifications and availability may vary by brand, location and time. Please refer to the relevant mobile application for current ordering information, where available.",
      },
      {
        q: "Where does Clan Urban operate?",
        a: "The company’s services may be available in selected locations. Website content is general information and does not confirm that a service is currently available at a particular address. Please check the relevant official mobile application for serviceability, where that feature is available.",
      },
      {
        q: "Does Clan Urban operate its own stores or processing facilities?",
        a: "The company may work with vendors and delivery or fulfilment partners, depending on the business model and location. The website’s general information should not be taken as a representation that every product is prepared, stored or supplied from a company-owned facility.",
      },
    ],
  },
  {
    id: "sec-2",
    tocLabel: "2. Websites & Mobile Apps",
    title: "2. Websites and Mobile Applications",
    items: [
      {
        q: "Which digital platforms are associated with Clan Urban?",
        a: "Clan Urban maintains the informational websites clanurban.in, tanggy.in and clanfresh.in and operates the Clan Fresh and Tanggy mobile applications. The websites provide information; the mobile applications may provide customer-facing features, including ordering where enabled.",
      },
      {
        q: "What is the difference between the websites and the mobile applications?",
        a: "The websites are informational and do not accept orders or payments. The Clan Fresh and Tanggy mobile applications are separate digital platforms. Where ordering is enabled, customers can view the applicable products, service area, prices, delivery options and terms in the relevant app.",
      },
      {
        q: "Where can I place an order?",
        a: "If ordering is available, place it only through the relevant official Clan Fresh or Tanggy mobile application and follow the instructions shown there. An enquiry submitted through a website contact form, email, phone call or social media message is not an order confirmation.",
      },
      {
        q: "Do I need an account to use the websites?",
        a: "You may browse the public information on the websites without creating an account, unless a specific feature clearly states otherwise. The websites do not provide customer order checkout.",
      },
      {
        q: "Do I need an account to use the mobile applications?",
        a: "The relevant app may require registration, sign-in or verification to access certain features or place an order. Follow the instructions displayed in that app and keep your account details accurate and secure.",
      },
      {
        q: "Can I use the websites to check product or brand information?",
        a: "Yes. You may use the websites to learn about the company, brands, product categories, general service information, announcements, policies and customer support channels. Information on a website may be general and may not reflect live stock, prices or serviceability.",
      },
      {
        q: "Are website product details a guarantee of availability?",
        a: "No. Website descriptions are for general information unless expressly stated otherwise. Product availability, specifications, prices, offers and delivery options, if applicable, should be checked in the relevant mobile application before placing an order.",
      },
    ],
  },
  {
    id: "sec-3",
    tocLabel: "3. Products, Pricing & Offers",
    title: "3. Product Information, Pricing and Offers",
    items: [
      {
        q: "Are prices shown on the websites final prices?",
        a: "Any price or indicative commercial information shown on a website is for general reference only unless expressly identified as a current, binding offer. The applicable product price, taxes, delivery charges and other fees, if any, will be shown in the relevant mobile application before an order is submitted.",
      },
      {
        q: "Why might information on a website differ from the mobile application?",
        a: "Website content may not update in real time. The mobile application, where ordering is enabled, is the place to check current product listings, availability, prices, offers, serviceability and applicable charges.",
      },
      {
        q: "How do promotional offers work?",
        a: "Promotional offers, if any, are subject to the specific terms displayed in the relevant official mobile application or communicated through an authorised company channel. Check eligibility, validity, location, minimum order value and usage limits before relying on an offer.",
      },
      {
        q: "Can I redeem a coupon through a website?",
        a: "No. The websites do not process orders or coupon redemptions. If a coupon is available, follow the redemption instructions in the relevant mobile application and review its terms.",
      },
    ],
  },
  {
    id: "sec-4",
    tocLabel: "4. Orders, Payments & Delivery",
    title: "4. Orders, Payments and Delivery",
    items: [
      {
        q: "How do I place an order?",
        a: "Open the official Clan Fresh or Tanggy mobile application, as relevant, and follow the ordering steps available there. Confirm the products, address, applicable charges and payment details in the app. The order is accepted only when the app provides an order confirmation or otherwise communicates successful acceptance.",
      },
      {
        q: "Can I place an order by sending an email or website enquiry?",
        a: "No. Emails, contact-form submissions, calls and social media messages are enquiries only. They do not create an order. Use the relevant official mobile application if ordering is available.",
      },
      {
        q: "Which payment methods are accepted?",
        a: "Available payment methods, if ordering is enabled in the app, will be displayed during the app’s checkout process. The company does not collect order payments through clanurban.in, tanggy.in or clanfresh.in.",
      },
      {
        q: "What should I do if money is debited but I do not receive an order confirmation?",
        a: "Check the order status in the mobile application used for the attempted order and review any notification received from the app or payment provider. If no confirmed order appears, contact customer support with the transaction reference, amount, date and time. Never share your UPI PIN, OTP, CVV or banking password.",
      },
      {
        q: "Will I receive an invoice or payment receipt?",
        a: "For an order successfully placed through an official mobile application, the applicable invoice or payment receipt will be made available through the app or sent to your registered contact details, as applicable. Website browsing or enquiries do not generate an order invoice.",
      },
      {
        q: "How can I check delivery availability or estimated delivery time?",
        a: "Where supported, check serviceability and the estimated delivery information in the relevant mobile application before placing an order. Website content does not provide a live delivery commitment.",
      },
      {
        q: "How can I track an order?",
        a: "Use the order status or tracking feature in the mobile application through which the order was placed, where available. For help, contact customer support and provide the app order ID.",
      },
      {
        q: "Can I change or cancel an order?",
        a: "Requests to change or cancel an order must be made through the relevant mobile application or customer support channel as soon as possible. Eligibility depends on the order’s status and the cancellation terms applicable to that app order.",
      },
    ],
  },
  {
    id: "sec-5",
    tocLabel: "5. Returns, Refunds & Quality",
    title: "5. Returns, Refunds and Product Quality",
    items: [
      {
        q: "Can I return fresh chicken, fish or mutton?",
        a: "Perishable food products may not be eligible for change-of-mind returns after delivery. However, customers may report a genuine issue such as a missing, incorrect, damaged, spoiled, unsafe or materially different product. Complaints will be reviewed under the applicable law and the company’s published policies.",
      },
      {
        q: "What should I do if an item is damaged, spoiled, incorrect or missing?",
        a: "Contact customer support promptly through the support details provided in the relevant mobile application or on the company website. Share the app order ID, a description of the issue and clear photographs or other reasonable evidence if requested. Do not consume a product you reasonably believe is unsafe.",
      },
      {
        q: "When will I receive an approved refund?",
        a: "If a refund is approved for an app order, it will be initiated in accordance with the applicable refund policy. The time taken for the credit to appear depends on the bank, payment instrument and payment service provider. Refer to the relevant app policy or support communication for the applicable timeline.",
      },
      {
        q: "How does Clan Urban address food safety and product quality?",
        a: "The company expects relevant vendors and food business operators to maintain applicable licences or registrations and follow relevant food-safety, hygiene, handling, packaging and labelling requirements. The responsible vendor and fulfilment arrangement may vary by product and location.",
      },
      {
        q: "How should I store products after delivery?",
        a: "Follow the storage instructions and use-by or best-before information on the product packaging or label. Keep raw meat and seafood separate from ready-to-eat foods and refrigerate or freeze promptly as directed.",
      },
      {
        q: "What should I do if packaging is open, leaking or damaged?",
        a: "Do not consume the product if its packaging appears tampered with, leaking or compromised. Take photographs and contact customer support promptly with the app order ID.",
      },
      {
        q: "What should I do if I suspect a food-safety issue?",
        a: "Stop using or consuming the product and contact customer support immediately. Share the app order ID, product details, label or batch information and photographs, if available, so the concern can be reviewed.",
      },
    ],
  },
  {
    id: "sec-6",
    tocLabel: "6. Privacy & Tech Support",
    title: "6. Privacy, Website Enquiries and Technical Support",
    items: [
      {
        q: "How does Clan Urban handle personal information?",
        a: "Personal information is handled in accordance with the company’s Privacy Policy and applicable law. Please read the Privacy Policy published on the relevant company website for information about data collection, purposes, sharing, retention, security and available rights or choices.",
      },
      {
        q: "What happens when I submit an enquiry through a website?",
        a: "If a website provides a contact or enquiry facility, the information you submit may be used to respond to your enquiry, provide requested information and handle related customer support in accordance with the Privacy Policy. Submitting an enquiry does not place an order.",
      },
      {
        q: "How can I stop promotional messages?",
        a: "Use the unsubscribe option in the relevant message, where available, or contact the company using the contact details published on its website. Service or security communications may continue where permitted by law.",
      },
      {
        q: "The website is not working properly. What should I do?",
        a: "Check your internet connection, refresh the page or try another browser or device. If the issue continues, contact the company with the website address, device and browser details, screenshots and a brief description of the issue. Do not include passwords or OTPs.",
      },
      {
        q: "The mobile application is not working properly. What should I do?",
        a: "Check your internet connection and ensure that you are using the latest available version of the relevant app. If the issue continues, contact customer support with your device model, app version, screenshots and a brief description. Do not share passwords, OTPs or payment credentials.",
      },
    ],
  },
  {
    id: "sec-7",
    tocLabel: "7. Contact & Grievances",
    title: "7. Contact, Grievances and Business Enquiries",
    items: [
      {
        q: "How can I contact Clan Urban?",
        a: "For customer, general or website-related enquiries, email: talktous@clanurban.in. Website: www.clanurban.in. You may also refer to the contact information published on tanggy.in or clanfresh.in.",
      },
      {
        q: "How can I raise a complaint or escalate an unresolved issue?",
        a: "Email talktous@clanurban.in with your name, contact details, relevant app order ID (if any) and a clear description of the concern. If the issue remains unresolved, follow the grievance escalation process published in the company’s applicable Terms & Conditions or Grievance Redressal Policy.",
      },
      {
        q: "How can I make a vendor, supply, delivery or partnership proposal?",
        a: "For vendor onboarding, supply, delivery, franchise or other business proposals, contact talktous@clanurban.in. Any commercial relationship is subject to verification, written approval and a separate agreement where required.",
      },
      {
        q: "Where can I read Clan Urban’s legal terms and policies?",
        a: "Please review the current Privacy Policy, Terms & Conditions, Refund/Cancellation Policy, Delivery Policy and other applicable notices published on the company’s websites or within the relevant mobile application. App orders are governed by the terms and policies applicable to the app through which the order is placed.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#13231e]">
        {/* Clean Document Header */}
        <header className="border-b border-neutral-200 bg-[#fafbfa]">
          <div className="mx-auto max-w-[1160px] px-5 py-10 sm:py-12">
            <div className="mb-3 h-1 w-10 rounded-full bg-[#b8f34b]" />
            <h1 className="font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#13231e] sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 max-w-[680px] text-sm leading-relaxed text-[#4e5a56] sm:text-[15px]">
              Find answers to common questions about{" "}
              <strong className="font-semibold text-[#13231e]">
                Clan Urban (OPC) Private Limited
              </strong>
              , our operating brands{" "}
              <strong className="font-semibold text-[#13231e]">
                Clan Fresh
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#13231e]">Tanggy</strong>,
              our websites, mobile applications, orders, food safety, and
              support channels.
            </p>
          </div>
        </header>

        {/* Body + Sticky TOC */}
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 py-12 lg:grid-cols-[260px_1fr] lg:gap-14">
          {/* Sticky Sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4e5a56]">
                Categories
              </p>
              <nav aria-label="FAQ categories">
                <ul className="space-y-1.5 border-l border-neutral-200 pl-3.5 text-[13px]">
                  {faqCategories.map((cat) => (
                    <li key={cat.id}>
                      <a
                        href={`#${cat.id}`}
                        className="block py-0.5 text-[#4e5a56] transition-colors hover:text-[#13231e]"
                      >
                        {cat.tocLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 rounded-2xl border border-neutral-200 bg-[#f9faf9] p-4">
                <p className="text-xs font-bold text-[#13231e]">
                  Still have questions?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4e5a56]">
                  Reach out to our team for general, customer, or partnership
                  enquiries.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#13231e] hover:text-[#4e7c10]"
                >
                  Contact Us
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </aside>

          {/* FAQ Sections */}
          <div className="max-w-[780px] space-y-12">
            {faqCategories.map((category, idx) => (
              <section
                key={category.id}
                id={category.id}
                className={
                  idx > 0
                    ? "scroll-mt-24 space-y-5 border-t border-neutral-200 pt-10"
                    : "scroll-mt-24 space-y-5"
                }
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[1.8px] text-[#4e7c10] before:h-[2.5px] before:w-5 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                  Category {idx + 1}
                </div>
                <h2 className="font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-[#13231e]">
                  {category.title}
                </h2>

                <div className="space-y-4">
                  {category.items.map((item) => (
                    <article
                      key={item.q}
                      className="rounded-2xl border border-neutral-200 bg-[#fafbfa] p-5 transition-colors hover:border-[#b8f34b] hover:bg-white sm:p-6"
                    >
                      <h3 className="mb-2 flex items-start gap-2.5 font-[var(--font-heading)] text-[16px] font-bold leading-snug text-[#13231e]">
                        <HelpCircle
                          size={18}
                          className="mt-0.5 shrink-0 text-[#4e7c10]"
                          aria-hidden="true"
                        />
                        <span>{item.q}</span>
                      </h3>
                      <p className="pl-[28px] text-[14.5px] leading-[1.75] text-[#4e5a56]">
                        {item.a}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}

            {/* Bottom Help Banner */}
            <div className="rounded-3xl bg-[#13231e] p-7 text-white sm:p-9">
              <span className="mb-2 block text-xs font-bold uppercase tracking-[2px] text-[#b8f34b]">
                Need Further Assistance?
              </span>
              <h2 className="mb-3 font-[var(--font-heading)] text-2xl font-extrabold">
                Connect With Clan Urban
              </h2>
              <p className="mb-6 max-w-[560px] text-sm leading-relaxed text-neutral-300">
                For customer, general, grievance, or partnership enquiries, write
                to us at{" "}
                <a
                  href="mailto:talktous@clanurban.in"
                  className="font-semibold text-white underline"
                >
                  talktous@clanurban.in
                </a>{" "}
                or visit our Contact Us page.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3 text-sm font-extrabold text-[#13231e] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Contact Us
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="mailto:talktous@clanurban.in"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#b8f34b] hover:bg-white/10"
                >
                  <Mail size={15} />
                  talktous@clanurban.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
