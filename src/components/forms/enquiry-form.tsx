'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  BUDGET_RANGES,
  CONTACT_METHODS,
  enquirySchema,
  PROJECT_TYPES,
  type EnquiryInput,
} from '@/lib/validation/enquiry';

const INPUT_CLASS =
  'w-full min-h-11 rounded-lg border border-[#E2E6F0] bg-white px-3.5 py-2 text-sm text-[#101426] placeholder:text-[#737B91] focus:border-[#6855F5] focus:outline-2 focus:outline-[#6855F5]/20';

export function EnquiryForm({
  defaultProjectType,
  submitLabel = 'Submit Project Enquiry',
}: {
  defaultProjectType?: (typeof PROJECT_TYPES)[number];
  submitLabel?: string;
}) {
  const [serverState, setServerState] = useState<{
    type: 'idle' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      projectType: defaultProjectType ?? 'Website Development',
      budgetRange: '₹50,000 – ₹1,50,000',
      preferredContact: 'Email',
      website: '',
    },
  });

  async function onSubmit(data: EnquiryInput) {
    setServerState({ type: 'idle' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setServerState({
          type: 'error',
          message: json.error || 'Unable to submit enquiry. Please try again later.',
        });
        return;
      }

      setServerState({
        type: 'success',
        message: json.message || 'Thank you! Your project enquiry has been received.',
      });
      reset();
    } catch {
      setServerState({
        type: 'error',
        message: 'Network error while submitting. Please check your connection and try again.',
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            className={INPUT_CLASS}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            className={INPUT_CLASS}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Phone (Optional)
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={INPUT_CLASS}
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Company / Business Name *
          </label>
          <input
            id="company"
            type="text"
            placeholder="Your company or brand"
            className={INPUT_CLASS}
            {...register('company')}
          />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>}
        </div>

        <div>
          <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Project Type *
          </label>
          <select id="projectType" className={INPUT_CLASS} {...register('projectType')}>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1 text-xs text-red-600">{errors.projectType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="budgetRange" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Budget Range (INR) *
          </label>
          <select id="budgetRange" className={INPUT_CLASS} {...register('budgetRange')}>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="mt-1 text-xs text-red-600">{errors.budgetRange.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferredContact"
            className="mb-1.5 block text-sm font-medium text-[#101426]"
          >
            Preferred Contact Method *
          </label>
          <select id="preferredContact" className={INPUT_CLASS} {...register('preferredContact')}>
            {CONTACT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
          {errors.preferredContact && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredContact.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="referenceUrl" className="mb-1.5 block text-sm font-medium text-[#101426]">
            Reference URL (Optional)
          </label>
          <input
            id="referenceUrl"
            type="url"
            placeholder="https://example.com"
            className={INPUT_CLASS}
            {...register('referenceUrl')}
          />
          {errors.referenceUrl && (
            <p className="mt-1 text-xs text-red-600">{errors.referenceUrl.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-[#101426]">
          Project Description *
        </label>
        <textarea
          id="description"
          rows={5}
          placeholder="Tell us about your goals, timeline, and key features..."
          className={`${INPUT_CLASS} min-h-32 py-3`}
          {...register('description')}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
        )}
      </div>

      {serverState.type === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{serverState.message}</p>
        </div>
      )}

      {serverState.type === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{serverState.message}</p>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? 'Submitting...' : submitLabel}
      </Button>
    </form>
  );
}
