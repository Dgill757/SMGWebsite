import React from 'react';
import PolicyLayout from '@/components/PolicyLayout';
import { COMPANY } from '@/data/company';
import { TRACKING } from '@/data/tracking';

const CookiePolicy: React.FC = () => (
  <PolicyLayout
    title="Cookie Policy"
    path="/cookie-policy"
    description="How summitvoiceai.com uses cookies and similar storage, and how to control them."
  >
    <p>
      This page explains how this website, operated by {COMPANY.legalEntity} ("Summit"), uses cookies and similar browser
      storage. Summit Voice AI is a division of Summit Systems.
    </p>

    <h2>1. What cookies are</h2>
    <p>
      Cookies are small files a website stores in your browser. They help a site work, remember choices and measure use.
    </p>

    <h2>2. How we use them</h2>
    <ul>
      <li>To make the site and its interactive features work, including the browser voice demo.</li>
      <li>To keep the booking and contact tools working.</li>
      <li>To understand, in general terms, how the site is used so we can improve it.</li>
      {TRACKING.ga4 && (
        <li>
          For that measurement we use Google Analytics, which sets cookies and collects usage data such as pages
          viewed and buttons clicked. Google explains how it handles this data at{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>,
          and offers an opt-out browser add-on at{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">tools.google.com/dlpage/gaoptout</a>.
        </li>
      )}
    </ul>

    <h2>3. Third parties</h2>
    <p>
      Some features come from service providers, such as our voice AI demo provider and our scheduling and CRM platform.
      They may set their own cookies or storage when you use those features. Their policies explain what they do.
    </p>

    <h2>4. Your choices</h2>
    <p>
      You can block or delete cookies in your browser settings. If you do, some features, such as the browser voice demo
      or online booking, may not work.
    </p>
    <ul>
      <li>Chrome: Settings, Privacy and security, Cookies and other site data</li>
      <li>Safari: Settings, Privacy, Manage Website Data</li>
      <li>Firefox: Settings, Privacy and Security, Cookies and Site Data</li>
    </ul>

    <h2>5. Changes</h2>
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

export default CookiePolicy;
