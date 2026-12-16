import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '@/lib/seo';
import { COMPANY } from '@/data/company';

interface PolicyLayoutProps {
  children: React.ReactNode;
  title: string;
  path: string;
  description: string;
}

/** Shared shell for the legal pages. Navbar and Footer come from App. */
const PolicyLayout: React.FC<PolicyLayoutProps> = ({ children, title, path, description }) => (
  <main id="main" className="bg-background pb-20 pt-28 text-foreground">
    <SEO title={`${title} | Summit Voice AI`} description={description} canonical={path} />
    <div className="mx-auto max-w-3xl px-5">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-summit-cyan hover:underline">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to home
      </Link>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-white/60">Effective {COMPANY.effectiveDate}</p>
      <div className="prose prose-invert prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-3 mt-8 max-w-none prose-headings:font-display prose-a:text-summit-cyan prose-strong:text-white">
        {children}
      </div>
    </div>
  </main>
);

export default PolicyLayout;
