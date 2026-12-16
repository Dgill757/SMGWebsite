
import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface Comparison {
  feature: string;
  traditional: boolean;
  voiceAI: boolean;
}

interface SolutionBenefitsSectionProps {
  benefits: string[];
  comparisons: Comparison[];
}

const SolutionBenefitsSection = ({ benefits, comparisons }: SolutionBenefitsSectionProps) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="heading-md text-center mb-4">
          The <span style={{
            background: 'linear-gradient(135deg, #00D9F5, #0066FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Summit Voice AI</span> Solution
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          Transform your business with AI voice technology designed specifically for your industry
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xl font-semibold mb-6">Key Benefits</h3>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <div className="mr-4 mt-1" style={{ color: '#00D9F5' }}>
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <p>{benefit}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Feature Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left pb-2 border-b">Feature</th>
                    <th className="px-4 pb-2 border-b text-center">Traditional Approach</th>
                    <th className="px-4 pb-2 border-b text-center">Summit Voice AI</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((item, index) => (
                    <tr key={index} className="border-b border-border/30">
                      <td className="py-3">{item.feature}</td>
                      <td className="px-4 py-3 text-center">
                        {item.traditional ? 
                          <CheckCircle className="h-5 w-5 inline text-green-500" /> : 
                          <XCircle className="h-5 w-5 inline text-red-500" />}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {item.voiceAI ?
                          <CheckCircle className="h-5 w-5 inline" style={{ color: '#00D9F5' }} /> :
                          <XCircle className="h-5 w-5 inline text-muted-foreground" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h3 className="mb-2 text-xl font-semibold text-white">Do the math on your own phones</h3>
          <p className="mb-5 text-white/70">Move three sliders and see what your missed calls could be worth. It is arithmetic, not a promise.</p>
          <a href="/#problem" className="inline-flex min-h-[48px] items-center rounded-lg bg-summit-blue px-6 font-semibold text-white hover:bg-[#0058dd]">Open the calculator</a>
        </div>
      </div>
    </section>
  );
};

export default SolutionBenefitsSection;
