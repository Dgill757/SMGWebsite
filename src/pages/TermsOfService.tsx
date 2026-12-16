import React from 'react';
import PolicyLayout from '@/components/PolicyLayout';
import { COMPANY } from '@/data/company';

const TermsOfService: React.FC = () => (
  <PolicyLayout
    title="Terms of Service"
    path="/terms-of-service"
    description="The terms that apply when you use the services of Summit Systems, including Summit Voice AI."
  >
    <p>
      These terms are between {COMPANY.legalEntity} ("Summit", "we", "us") and the person or company using our services
      ("Customer", "you"). Summit Systems is the umbrella brand. Its divisions are Summit Marketing Group, Summit Voice AI
      and Summit Estimates. This website is the Summit Voice AI division.
    </p>
    <p>
      <strong>The signed agreement controls.</strong> If you sign a Master Services Agreement or an Order Form with us and
      it conflicts with this page, the signed agreement wins.
    </p>

    <h2>1. Services and the Order Form</h2>
    <p>
      The services you buy, and their prices, are defined in a signed Order Form. Anything not listed in the Order Form is
      not included. Work outside the Order Form is quoted to you in writing before we start it.
    </p>

    <h2>2. Using the services</h2>
    <p>You agree to:</p>
    <ul>
      <li>Use the services in line with applicable law, including rules on calling, texting and recording.</li>
      <li>Give us accurate information and the access we need to do the work.</li>
      <li>Get any consent required from your own customers and leads before we contact them for you.</li>
    </ul>
    <p>You agree not to:</p>
    <ul>
      <li>Copy, modify or reverse-engineer the services.</li>
      <li>Resell, sublicense or lease the services to others.</li>
      <li>Use the services for unlawful, harmful or deceptive purposes.</li>
    </ul>

    <h2>3. Ownership</h2>
    <p>
      We keep ownership of our software, automation systems, templates, AI configurations and related know-how. You keep
      ownership of your customer data and business content that you put into the services.
    </p>

    <h2>4. Data</h2>
    <p>
      We use your data to run, support and improve the services we deliver to you. We share it only with service providers
      we need to deliver the work, such as phone, texting, email, calendar and CRM platforms. See our Privacy Policy for
      details.
    </p>

    <h2>5. Fees and payment</h2>
    <ul>
      <li>Setup fees are due at signing unless your Order Form says otherwise.</li>
      <li>Monthly fees are billed in advance.</li>
      <li>If a payment fails, we retry it and tell you before anything is paused.</li>
      <li>Fees are non-refundable unless your Order Form says otherwise.</li>
      <li>You are responsible for taxes, other than our income taxes.</li>
    </ul>

    <h2>6. Term and cancellation</h2>
    <p>
      The agreement starts on the date you sign and runs for the term in your Order Form. Cancellation terms are in your
      Order Form. When the agreement ends, we turn off the services and remove your content from our active systems.
    </p>

    <h2>7. Guarantees and disclaimers</h2>
    <p>
      Except for any guarantee written in your Order Form, Summit does not guarantee any number of calls answered, leads,
      booked appointments, jobs, revenue, rankings or profit. A guarantee in your Order Form is the only guarantee and
      applies on the terms written there. AI systems can make mistakes, and we fix issues we are told about.
    </p>

    <h2>8. Limit of liability</h2>
    <p>
      Summit is not liable for indirect, incidental or consequential damages, or for lost profits. Our total liability is
      limited to the fees you paid in the 12 months before the claim.
    </p>

    <h2>9. Governing law and disputes</h2>
    <p>
      Maryland law governs these terms, without regard to its conflict of laws rules. Disputes are resolved by binding
      arbitration in Frederick, MD, or in a state or federal court located in Maryland.
    </p>

    <h2>10. General</h2>
    <p>
      These terms and your signed agreement are the full understanding between us. We may update this page by posting a new
      version. If a part of these terms is found unenforceable, the rest still applies.
    </p>

    <h2>Contact</h2>
    <p>
      {COMPANY.founder}, {COMPANY.founderTitle}
      <br />
      <a href={COMPANY.emailHref}>{COMPANY.email}</a> | <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
      <br />
      {COMPANY.address.line}
    </p>
  </PolicyLayout>
);

export default TermsOfService;
