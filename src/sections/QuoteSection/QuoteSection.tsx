import { useRef, useState, type FormEvent } from 'react';
import { Arrow } from '@/components/Arrow';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { useProducts } from '@/lib/productsStore';
import { supabase } from '@/lib/supabase';
import { companyInfo } from '@/data/site';

type FormErrors = Partial<Record<string, string>>;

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
  const { products } = useProducts();
  const productParam = new URLSearchParams(search).get('product');
  const queryProduct = products.find(p => p.id === productParam)?.name || product;
  const mountedAtRef = useRef<number>(Date.now());

  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dispatchedViaApi, setDispatchedViaApi] = useState(false);
  const [emailBody, setEmailBody] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [refCode, setRefCode] = useState('');

  const fieldClass =
    'mt-2 block min-h-12 w-full rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/70 px-3.5 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot & timing spam protection
    const honeypot = String(data.get('_company_website') || '').trim();
    if (honeypot) return;
    if (Date.now() - mountedAtRef.current < 1500) {
      setErrors({ form: 'Please review your enquiry details before submitting.' });
      return;
    }

    const fullName = String(data.get('Full Name') || '').trim();
    const companyName = String(data.get('Company Name') || '').trim();
    const businessEmail = String(data.get('Business Email') || '').trim();
    const contactNumber = String(data.get('Contact Number with Country Code') || '').trim();
    const destinationCountry = String(data.get('Destination Country') || '').trim();
    const interestedProduct = String(data.get('Interested Product') || '').trim();
    const requiredQuantity = String(data.get('Required Quantity') || '').trim();
    const quantityUnit = String(data.get('Quantity Unit') || 'MT').trim();
    const requiredGrade = String(data.get('Required Grade') || '').trim();
    const packagingReq = String(data.get('Packaging Requirements') || '').trim();
    const additionalReq = String(data.get('Additional Requirements') || '').trim();
    const humanConfirmed = data.get('humanConfirmed') === 'on';

    const nextErrors: FormErrors = {};
    if (fullName.length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (companyName.length < 2) nextErrors.companyName = 'Please enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) nextErrors.businessEmail = 'Please enter a valid business email address.';
    if (!/^\+?[0-9\s\-()]{7,20}$/.test(contactNumber)) {
      nextErrors.contactNumber = 'Include country code (e.g. +49 170 1234567).';
    }
    if (destinationCountry.length < 2) nextErrors.destinationCountry = 'Please specify the destination country.';
    if (!interestedProduct) nextErrors.interestedProduct = 'Please select an interested product.';
    if (!requiredQuantity) nextErrors.requiredQuantity = 'Please specify the required quantity.';
    if (!humanConfirmed) nextErrors.humanConfirmed = 'Please confirm this is a genuine B2B enquiry.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const reference = `CI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setRefCode(reference);

    const formatted = [
      `Reference: ${reference}`,
      `Full Name: ${fullName}`,
      `Company Name: ${companyName}`,
      `Business Email: ${businessEmail}`,
      `Contact Number: ${contactNumber}`,
      `Destination Country: ${destinationCountry}`,
      `Interested Product: ${interestedProduct}`,
      `Required Quantity: ${requiredQuantity} ${quantityUnit}`,
      `Required Grade: ${requiredGrade || 'To be discussed'}`,
      `Packaging Requirements: ${packagingReq || 'Standard export packaging'}`,
      `Additional Requirements: ${additionalReq || 'None'}`,
    ].join('\n');

    setEmailBody(formatted);

    try {
      setSubmitting(true);

      const emailPromise = supabase.functions.invoke('send-rfq-email', {
        body: {
          reference,
          fullName,
          companyName,
          businessEmail,
          contactNumber,
          destinationCountry,
          interestedProduct,
          requiredQuantity,
          quantityUnit,
          requiredGrade,
          packagingRequirements: packagingReq,
          additionalRequirements: additionalReq,
          b2bConsent: humanConfirmed ? 'Yes' : 'No',
          _company_website: honeypot,
        },
      });

      const rfqEndpointPromise = companyInfo.rfqEndpoint
        ? (() => {
            const isAppsScript = companyInfo.rfqEndpoint.includes('script.google.com');
            return fetch(companyInfo.rfqEndpoint, {
              method: 'POST',
              ...(isAppsScript ? { mode: 'no-cors' as RequestMode } : {}),
              headers: {
                'Content-Type': isAppsScript ? 'text/plain;charset=utf-8' : 'application/json',
              },
              body: JSON.stringify({
                reference,
                timestamp: new Date().toISOString(),
                fullName,
                companyName,
                businessEmail,
                contactNumber,
                destinationCountry,
                interestedProduct,
                requiredQuantity,
                quantityUnit,
                requiredGrade,
                packagingRequirements: packagingReq,
                additionalRequirements: additionalReq,
                b2bConsent: humanConfirmed ? 'Yes' : 'No',
                to: companyInfo.email,
              }),
            }).then(res => isAppsScript || res.ok);
          })()
        : Promise.resolve(false);

      const [emailResult, endpointResult] = await Promise.allSettled([emailPromise, rfqEndpointPromise]);

      const emailOk =
        emailResult.status === 'fulfilled' &&
        !emailResult.value.error &&
        Boolean(emailResult.value.data?.ok);
      const endpointOk = endpointResult.status === 'fulfilled' && Boolean(endpointResult.value);

      setDispatchedViaApi(emailOk || endpointOk);
    } catch {
      setDispatchedViaApi(false);
    } finally {
      setSubmitting(false);
    }

    setDone(true);
  };

  return (
    <section className={`${light ? 'bg-[#F5F0E6]' : 'bg-[#EAE2D3]'} py-20`}>
      <div className="mx-auto grid max-w-[1360px] gap-12 px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-14">
        <Reveal variant="up">
          <Eyebrow>Request for Quotation (RFQ)</Eyebrow>
          <h2 className="text-[#173D32]">
            Let’s Take Your
            <br />
            Requirements
            <br />
            <em>Global</em>
          </h2>
          <p className="mb-8 mt-6 max-w-sm text-[15px] leading-7 text-[#38271F]">
            Share your product, grade, quantity (KG/MT), and destination country. Our export desk responds with tailored specifications, samples, and commercial terms.
          </p>

          <div className="space-y-2 text-sm font-medium text-[#173D32]">
            <a href={`mailto:${companyInfo.email}`} className="group inline-flex min-h-9 items-center gap-2 transition-colors hover:text-[#A88442]">
              <span className="underline underline-offset-4">{companyInfo.email}</span>
              <Arrow className="h-3.5 w-3.5" />
            </a>
            <a href={companyInfo.phoneHref} className="flex min-h-9 items-center transition-colors hover:text-[#A88442]">
              {companyInfo.phoneDisplay}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              ['WhatsApp Business', companyInfo.whatsappHref],
              ['Telegram', companyInfo.telegramHref],
              ['LinkedIn', companyInfo.linkedinHref],
              ['Facebook', companyInfo.facebookHref],
              ...(full ? [['Instagram', companyInfo.instagramHref] as [string, string]] : []),
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#173D32]/25 bg-white/80 px-4 py-2 text-xs font-medium text-[#173D32] transition-colors hover:border-[#C6A15B] hover:bg-[#173D32] hover:text-[#F5F0E6]"
              >
                <span>{label}</span>
                <Arrow className="h-3 w-3" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal variant="up" delay={140}>
          {done ? (
            <div
              role="status"
              className="rounded-2xl border border-[#173D32]/15 bg-white p-8 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.14)]"
            >
              <Eyebrow>Quotation Request Prepared</Eyebrow>
              <h3 className="font-serif text-3xl text-[#173D32] sm:text-4xl">
                Thank you. Reference {refCode}
              </h3>
              <p className="my-5 text-[15px] leading-7 text-[#5C4940]">
                {dispatchedViaApi
                  ? `Thank you for reaching us. A confirmation email has been sent to your inbox from ${companyInfo.infoEmail}, and our export desk will contact you within 24 hours.`
                  : `Your RFQ is validated and ready. Click below to send it directly to ${companyInfo.email} from your email client, or copy the formatted enquiry details below.`}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#173D32] px-7 py-3 text-sm font-medium text-[#F5F0E6] transition-colors hover:bg-[#0F2B23]"
                  href={`mailto:${companyInfo.email}?subject=${encodeURIComponent(
                    `RFQ ${refCode}, Cholan Impex Export Enquiry`,
                  )}&body=${encodeURIComponent(emailBody)}`}
                >
                  <span>Send to {companyInfo.email}</span>
                  <Arrow />
                </a>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="min-h-11 rounded-full border border-[#173D32]/25 px-6 text-sm font-medium text-[#173D32] transition-colors hover:border-[#173D32] hover:bg-[#173D32]/5"
                >
                  Submit Another RFQ
                </button>
              </div>
              <details className="mt-6">
                <summary className="cursor-pointer py-2 text-sm font-medium text-[#173D32]">View / copy RFQ summary</summary>
                <textarea
                  readOnly
                  aria-label="RFQ details to copy"
                  className="mt-3 h-64 w-full rounded-xl border border-[#173D32]/20 bg-[#F5F0E6] p-4 font-mono text-xs text-[#173D32]"
                  value={emailBody}
                />
              </details>
            </div>
          ) : (
            <form
              key={queryProduct}
              noValidate
              onSubmit={handleSubmit}
              className="grid gap-x-5 gap-y-5 rounded-2xl border border-[#173D32]/12 bg-white p-6 shadow-[0_10px_28px_-14px_rgba(23,61,50,0.12)] sm:grid-cols-2 sm:p-8"
            >
              {/* Spam protection honeypot field */}
              <div aria-hidden="true" className="hidden">
                <label>
                  Company Website
                  <input type="text" name="_company_website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Full Name *
                  <input name="Full Name" type="text" required autoComplete="name" placeholder="e.g. Henrik Lindqvist" className={fieldClass} />
                </label>
                {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Company Name *
                  <input name="Company Name" type="text" required autoComplete="organization" placeholder="e.g. Nordic Roasters GmbH" className={fieldClass} />
                </label>
                {errors.companyName && <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Business Email *
                  <input name="Business Email" type="email" required autoComplete="email" placeholder="procurement@company.eu" className={fieldClass} />
                </label>
                {errors.businessEmail && <p className="mt-1 text-xs text-red-700">{errors.businessEmail}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Contact Number with Country Code *
                  <input name="Contact Number with Country Code" type="tel" required autoComplete="tel" placeholder="+49 170 1234567" className={fieldClass} />
                </label>
                {errors.contactNumber && <p className="mt-1 text-xs text-red-700">{errors.contactNumber}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Destination Country *
                  <input name="Destination Country" type="text" required autoComplete="country-name" placeholder="e.g. Germany, Netherlands, UK" className={fieldClass} />
                </label>
                {errors.destinationCountry && <p className="mt-1 text-xs text-red-700">{errors.destinationCountry}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Interested Product *
                  <select name="Interested Product" required defaultValue={queryProduct || ''} className={fieldClass}>
                    <option value="" disabled>
                      Select a product
                    </option>
                    {products.map(p => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Custom Spices">Custom Spices</option>
                  </select>
                </label>
                {errors.interestedProduct && <p className="mt-1 text-xs text-red-700">{errors.interestedProduct}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Required Quantity *
                  <div className="mt-2 flex gap-2">
                    <input
                      name="Required Quantity"
                      type="text"
                      required
                      placeholder="e.g. 5 or 500"
                      className="block min-h-12 w-full rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/70 px-3.5 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none"
                    />
                    <select
                      name="Quantity Unit"
                      aria-label="Quantity Unit"
                      defaultValue="MT"
                      className="block min-h-12 w-28 shrink-0 rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/70 px-2.5 text-sm font-medium text-[#173D32] transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none"
                    >
                      <option value="MT">MT</option>
                      <option value="KG">KG</option>
                      <option value="20 ft FCL">20 ft FCL</option>
                      <option value="40 ft FCL">40 ft FCL</option>
                    </select>
                  </div>
                </label>
                {errors.requiredQuantity && <p className="mt-1 text-xs text-red-700">{errors.requiredQuantity}</p>}
              </div>

              <div>
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Required Grade
                  <input name="Required Grade" type="text" placeholder="e.g. Plantation AA / AGEB 8 mm" className={fieldClass} />
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Packaging Requirements
                  <input
                    name="Packaging Requirements"
                    type="text"
                    placeholder="e.g. 60 kg jute bags with GrainPro lining / 10 kg vacuum cartons"
                    className={fieldClass}
                  />
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="text-[12px] font-semibold text-[#173D32]">
                  Additional Requirements
                  <textarea
                    name="Additional Requirements"
                    rows={3}
                    placeholder="Preferred Incoterms (FOB/CIF/CFR), destination port, sample request, or target shipment window…"
                    className="mt-2 block w-full resize-y rounded-xl border border-[#173D32]/20 bg-[#F5F0E6]/70 p-3.5 text-sm text-[#173D32] placeholder:text-[#5C4940]/60 transition-colors focus:border-[#173D32] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-xs leading-5 text-[#38271F]">
                  <input type="checkbox" name="humanConfirmed" className="mt-0.5 h-4 w-4 rounded border-[#173D32]/40 accent-[#173D32]" />
                  <span>I confirm this is a genuine B2B export quotation enquiry and consent to Cholan Impex responding via business email.</span>
                </label>
                {errors.humanConfirmed && <p className="mt-1 text-xs text-red-700">{errors.humanConfirmed}</p>}
                {errors.form && <p className="mt-1 text-xs text-red-700">{errors.form}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#173D32]/10 pt-4 sm:col-span-2">
                <p className="max-w-[280px] text-[12px] leading-5 text-[#5C4940]">
                  * Required fields. Enquiries are routed to <span className="font-medium text-[#173D32]">{companyInfo.email}</span>.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#C6A15B] px-7 py-3 text-sm font-semibold text-[#173D32] shadow-xs transition-colors hover:bg-[#d6b472] disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending…' : 'Request a Quotation'}</span>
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
