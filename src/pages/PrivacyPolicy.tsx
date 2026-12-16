import React from 'react';
import PolicyLayout from '@/components/PolicyLayout';
import { COMPANY } from '@/data/company';

const PrivacyPolicy: React.FC = () => (
  <PolicyLayout
    title="Privacy Policy"
    path="/privacy-policy"
    description="What Summit Systems and Summit Voice AI collect, how we use it, who we share it with, and how to ask us to delete it."
  >
    <p>
      This policy explains how {COMPANY.legalEntity} ("Summit") handles personal information. Summit Voice AI is a division
      of Summit Systems. We keep this plain on purpose.
    </p>

    <h2>1. What we collect</h2>
    <ul>
      <li>Contact information, such as name, phone number, email and company name.</li>
      <li>Form submissions and messages you send us.</li>
      <li>
        Call recordings and transcripts from our AI receptionist, including calls to our demo line and calls handled for
        our clients.
      </li>
      <li>CRM data that our clients give us so we can run their systems, such as leads, appointments and notes.</li>
      <li>Basic technical data from this website, such as browser type and pages viewed.</li>
    </ul>

    <h2>2. How we use it</h2>
    <ul>
      <li>To answer calls, book appointments and follow up for our clients.</li>
      <li>To respond to your questions and set up calls.</li>
      <li>To support, maintain and improve our services.</li>
      <li>To meet legal obligations and protect against misuse.</li>
    </ul>
    <p>We do not sell personal information.</p>

    <h2>3. Who we share it with</h2>
    <p>
      We share information with service providers that help us deliver the work, such as phone, texting, email, calendar,
      voice AI and CRM platforms. They may process it only to provide their service to us. We may also share information
      when the law requires it.
    </p>

    <h2>4. Retention</h2>
    <p>
      We keep information only as long as we need it to deliver the services or meet legal duties. Clients can ask us to
      delete their data when the agreement ends.
    </p>

    <h2>5. Texts and calls</h2>
    <p>
      If you receive text messages from us or from a Summit client, you can opt out at any time by replying STOP. Message
      and data rates may apply.
    </p>

    <h2>6. Your choices and deletion requests</h2>
    <p>
      You can ask to see, correct or delete the information we hold about you. Email{' '}
      <a href={COMPANY.emailHref}>{COMPANY.email}</a> and tell us what you need. If you are a customer of one of our
      clients, we may send your request to that client, because they control that data.
    </p>

    <h2>7. Security</h2>
    <p>
      We use reasonable technical and organizational safeguards, including limiting access to people who need it. No system
      is perfectly secure. We do not claim any security certification we do not hold.
    </p>

    <h2>8. Changes</h2>
    <p>We may update this policy. The effective date at the top shows the latest version.</p>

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

export default PrivacyPolicy;
