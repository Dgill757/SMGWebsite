import React from 'react';
import PolicyLayout from '@/components/PolicyLayout';
import { COMPANY } from '@/data/company';

const GDPRCompliance: React.FC = () => (
  <PolicyLayout
    title="GDPR and Data Rights"
    path="/gdpr-compliance"
    description="How people in the EU and UK can exercise data rights with Summit Systems and Summit Voice AI."
  >
    <p>
      {COMPANY.legalEntity} ("Summit") serves businesses in the United States and Canada. Summit Voice AI is a division of
      Summit Systems. If you are in the European Economic Area or the United Kingdom and we hold personal information about
      you, you have the rights below.
    </p>

    <h2>Your rights</h2>
    <ul>
      <li>Access the personal information we hold about you.</li>
      <li>Correct information that is wrong.</li>
      <li>Ask us to delete your information.</li>
      <li>Object to or ask us to limit certain uses.</li>
      <li>Withdraw consent where we rely on it.</li>
      <li>Ask for a copy of your information in a common format.</li>
    </ul>

    <h2>How we handle it</h2>
    <p>
      We collect and use information as described in our Privacy Policy. We do not sell personal information. We share it
      only with service providers that help us deliver the work. Where we process information on behalf of a client, that
      client is responsible for deciding how it is used, and we may refer your request to them.
    </p>
    <p>
      We do not claim any certification or compliance status we do not hold. This page is a plain description of how to
      exercise your rights, not a legal opinion.
    </p>

    <h2>How to make a request</h2>
    <p>
      Email <a href={COMPANY.emailHref}>{COMPANY.email}</a> with your request and the contact details we have for you. We
      will confirm who you are and reply within a reasonable time, and within any period the law sets.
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

export default GDPRCompliance;
