import { useState } from 'react';
import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { products } from '@/data/products';
import { companyInfo } from '@/data/site';

export function QuoteSection({
  full = false,
  light = false,
  product = '',
  search = '',
}: {
  full?: boolean;
  light?: boolean;
  product?: string;
  search?: string;
}) {
  const productParam = new URLSearchParams(search).get('product');
  const queryProduct = products.find(p => p.id === productParam)?.name || product;
  const [done, setDone] = useState(false);
  const [emailBody, setEmailBody] = useState('');
  const fieldClass =
    'mt-2 block min-h-12 w-full rounded-xl border border-[#105762]/20 bg-[#faf8f2] px-3.5 text-sm text-[#105762] transition-colors focus:border-[#105762] focus:outline-none';

  return (
    <section className={`${light ? 'bg-[#faf8f2]' : 'bg-[#eeeee5]'} py-20`}>
      <div className="mx-auto grid max-w-[1360px] gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-14">
        <Reveal variant="up">
          <Eyebrow>Your next partnership starts here</Eyebrow>
          <h2 className="text-[#105762]">
            Let’s Take Your
            <br />
            Requirements
            <br />
            <em>Global</em>
          </h2>
          <p className="mb-8 mt-6 max-w-sm text-[15px] leading-7 text-[#56615c]">
            Share your product, grade and quantity requirements. Let’s explore the right sourcing solution.
          </p>
          <div className="space-y-1 text-sm font-medium text-[#105762]">
            <a href={`mailto:${companyInfo.email}`} className="group inline-flex min-h-10 items-center gap-2 transition-colors hover:text-[#b9652c]">
              <span className="underline underline-offset-4">{companyInfo.email}</span>
              <Arrow className="h-3.5 w-3.5" />
            </a>
            <a href={companyInfo.phoneHref} className="flex min-h-10 items-center transition-colors hover:text-[#b9652c]">
              {companyInfo.phoneDisplay}
            </a>
            <a
              href={companyInfo.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-10 items-center gap-4 border-b border-[#105762]/35 transition-colors hover:border-[#b9652c] hover:text-[#b9652c]"
            >
              <span>Connect on WhatsApp</span>
              <Arrow className="h-3.5 w-3.5" />
            </a>
            {full && (
              <div className="pt-2">
                <a
                  href={companyInfo.instagramHref}
                  className="group inline-flex min-h-10 items-center gap-2 transition-colors hover:text-[#b9652c]"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="underline underline-offset-4">Find us on Instagram</span>
                  <Arrow className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </Reveal>
        <Reveal variant="up" delay={140}>
          {done ? (
            <div
              role="status"
              className="rounded-2xl border border-[#105762]/15 bg-white p-8 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.14)]"
            >
              <Eyebrow>Ready for the next step</Eyebrow>
              <h3 className="font-serif text-3xl text-[#105762] sm:text-4xl">Your enquiry is ready.</h3>
              <p className="my-5 text-[15px] leading-7 text-[#56615c]">
                It has not been sent or stored. Open the prepared email below and send it from your email app to reach our team.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#b9652c] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#985022]"
                  href={`mailto:${companyInfo.email}?subject=${encodeURIComponent(
                    'Product & sourcing enquiry — Cholan Impex',
                  )}&body=${encodeURIComponent(emailBody)}`}
                >
                  <span>Open Email Enquiry</span>
                  <Arrow />
                </a>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="min-h-11 rounded-full border border-[#105762]/25 px-6 text-sm font-medium text-[#105762] transition-colors hover:border-[#105762] hover:bg-[#105762]/5"
                >
                  Edit enquiry
                </button>
              </div>
              <details className="mt-6">
                <summary className="cursor-pointer py-3 text-sm font-medium text-[#105762]">View / copy enquiry details</summary>
                <textarea
                  readOnly
                  aria-label="Enquiry details to copy"
                  className="mt-3 h-64 w-full rounded-xl border border-[#105762]/20 bg-[#faf8f2] p-4 text-sm text-[#105762]"
                  value={emailBody}
                />
              </details>
            </div>
          ) : (
            <form
              key={queryProduct}
              onSubmit={e => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                setEmailBody(
                  Array.from(data.entries())
                    .map(([key, val]) => `${key}: ${val}`)
                    .join('\n'),
                );
                setDone(true);
              }}
              className="grid gap-x-5 gap-y-6 rounded-2xl border border-[#105762]/12 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(16,87,98,0.12)] sm:grid-cols-2 sm:p-8"
            >
              {[
                ['Full Name', 'text', true],
                ['Company Name', 'text', true],
                ['Business Email', 'email', true],
                ['Country', 'text', true],
              ].map(([label, type, required]) => (
                <label key={String(label)} className="text-[12px] font-medium text-[#105762]">
                  {String(label)} {required && '*'}
                  <input
                    name={String(label)}
                    type={String(type)}
                    required={Boolean(required)}
                    autoComplete={
                      label === 'Full Name'
                        ? 'name'
                        : label === 'Business Email'
                        ? 'email'
                        : label === 'Company Name'
                        ? 'organization'
                        : 'country-name'
                    }
                    className={fieldClass}
                  />
                </label>
              ))}
              <label className="text-[12px] font-medium text-[#105762]">
                Product Interested In *
                <select name="Product" required defaultValue={queryProduct || ''} className={fieldClass}>
                  <option value="" disabled>
                    Select a product
                  </option>
                  {products.map(p => (
                    <option key={p.id}>{p.name}</option>
                  ))}
                  <option>Custom Sourcing</option>
                  <option>Import Assistance</option>
                </select>
              </label>
              {['Required Grade / Specifications', 'Quantity Required', 'Destination Port'].map(label => (
                <label key={label} className="text-[12px] font-medium text-[#105762]">
                  {label}
                  <input name={label} className={fieldClass} />
                </label>
              ))}
              <label className="text-[12px] font-medium text-[#105762] sm:col-span-2">
                Additional Requirements
                <textarea
                  name="Additional Requirements"
                  rows={3}
                  className="mt-2 block w-full resize-y rounded-xl border border-[#105762]/20 bg-[#faf8f2] p-3.5 text-sm text-[#105762] transition-colors focus:border-[#105762] focus:outline-none"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                <p className="max-w-[260px] text-[12px] leading-5 text-[#56615c]">
                  * Required fields. Prepares an email; no information is stored or sent automatically.
                </p>
                <button
                  type="submit"
                  className="group inline-flex min-h-12 items-center gap-5 rounded-full bg-[#b9652c] px-7 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#985022]"
                >
                  <span>Prepare Enquiry</span>
                  <Arrow />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
