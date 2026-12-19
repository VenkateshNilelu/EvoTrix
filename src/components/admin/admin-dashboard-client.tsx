'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import {
  createFaqAction,
  createPortfolioAction,
  createTestimonialAction,
  deleteRowAction,
  updateEnquiryStatusAction,
  upsertSettingAction,
} from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Database, EnquiryStatus } from '@/types/database';

type Tab = 'enquiries' | 'portfolio' | 'services' | 'faqs' | 'testimonials' | 'settings';

interface Props {
  adminEmail: string;
  enquiries: Database['public']['Tables']['enquiries']['Row'][];
  projects: Database['public']['Tables']['portfolio_projects']['Row'][];
  services: Database['public']['Tables']['services']['Row'][];
  faqs: Database['public']['Tables']['faqs']['Row'][];
  testimonials: Database['public']['Tables']['testimonials']['Row'][];
  settings: Database['public']['Tables']['site_settings']['Row'][];
}

export function AdminDashboardClient({
  adminEmail,
  enquiries,
  projects,
  services,
  faqs,
  testimonials,
  settings,
}: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('enquiries');
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSignOut() {
    const supabase = createBrowserSupabaseClient();
    await supabase?.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  async function handleEnquiryStatus(id: string, status: EnquiryStatus) {
    setFeedback(null);
    const res = await updateEnquiryStatusAction({ id, status });
    setFeedback(res.ok ? 'Enquiry updated.' : res.error || 'Update failed.');
  }

  async function handleDelete(table: 'portfolio_projects' | 'faqs' | 'testimonials', id: string) {
    setFeedback(null);
    const res = await deleteRowAction(table, id);
    setFeedback(res.ok ? 'Deleted.' : res.error || 'Delete failed.');
  }

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <header className="border-b border-[#E2E6F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold text-[#101426]">EVOTRIX Admin</h1>
            <p className="text-xs text-[#525A70]">Signed in as {adminEmail}</p>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
        {/* Overview stats */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Enquiries</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{enquiries.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Portfolio</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{projects.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Services</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{services.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">FAQs</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{faqs.length}</p>
          </Card>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['enquiries', 'Enquiries'],
              ['portfolio', 'Portfolio'],
              ['services', 'Services'],
              ['faqs', 'FAQs'],
              ['testimonials', 'Testimonials'],
              ['settings', 'Settings'],
            ] as const
          ).map(([id, label]) => (
            <Button
              key={id}
              variant={tab === id ? 'primary' : 'outline'}
              onClick={() => setTab(id)}
            >
              {label}
            </Button>
          ))}
        </div>

        {feedback && (
          <p role="status" className="rounded-lg border border-[#E2E6F0] bg-white px-4 py-2 text-sm">
            {feedback}
          </p>
        )}

        {tab === 'enquiries' && (
          <div className="space-y-3">
            {enquiries.length === 0 && <Card>No enquiries recorded yet.</Card>}
            {enquiries.map((item) => (
              <Card key={item.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-[#101426]">
                      {item.full_name} &mdash; {item.company}
                    </h2>
                    <p className="text-xs text-[#525A70]">
                      {item.email} &bull; {item.project_type} &bull; {item.budget_range}
                    </p>
                  </div>
                  <Badge variant="violet">{item.status}</Badge>
                </div>
                <p className="text-sm text-[#525A70]">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {(['new', 'in_review', 'replied', 'archived'] as const).map((status) => (
                    <Button
                      key={status}
                      variant={item.status === status ? 'secondary' : 'outline'}
                      onClick={() => handleEnquiryStatus(item.id, status)}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'portfolio' && (
          <div className="space-y-4">
            <Card>
              <form
                action={async (fd) => {
                  const res = await createPortfolioAction({
                    slug: String(fd.get('slug') || ''),
                    title: String(fd.get('title') || ''),
                    category: String(fd.get('category') || ''),
                    summary: String(fd.get('summary') || ''),
                    challenge: String(fd.get('challenge') || ''),
                    solution: String(fd.get('solution') || ''),
                    stack: String(fd.get('stack') || 'Next.js')
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                    isSample: true,
                    published: true,
                  });
                  setFeedback(res.ok ? 'Project added.' : res.error || 'Failed');
                }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <input name="slug" placeholder="slug-name" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="title" placeholder="Project title" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="category" placeholder="Category" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="stack" placeholder="Next.js, TypeScript" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="summary" placeholder="Short summary (10+ chars)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm sm:col-span-2" />
                <input name="challenge" placeholder="Challenge (10+ chars)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="solution" placeholder="Solution (10+ chars)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <Button type="submit" className="sm:col-span-2 w-fit">Add Portfolio Project</Button>
              </form>
            </Card>
            {projects.map((p) => (
              <Card key={p.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[#101426]">{p.title}</p>
                  <p className="text-xs text-[#525A70]">{p.slug} &bull; {p.category}</p>
                </div>
                <Button variant="outline" onClick={() => handleDelete('portfolio_projects', p.id)}>
                  Delete
                </Button>
              </Card>
            ))}
          </div>
        )}

        {tab === 'services' && (
          <div className="space-y-3">
            {services.length === 0 && (
              <Card>No database services seeded yet (public site uses static defaults until seeded).</Card>
            )}
            {services.map((s) => (
              <Card key={s.id}>
                <p className="font-bold text-[#101426]">{s.title}</p>
                <p className="text-sm text-[#525A70]">{s.summary}</p>
              </Card>
            ))}
          </div>
        )}

        {tab === 'faqs' && (
          <div className="space-y-4">
            <Card>
              <form
                action={async (fd) => {
                  const res = await createFaqAction({
                    question: String(fd.get('question') || ''),
                    answer: String(fd.get('answer') || ''),
                    sortOrder: Number(fd.get('sortOrder') || 0),
                    published: true,
                  });
                  setFeedback(res.ok ? 'FAQ added.' : res.error || 'Failed');
                }}
                className="space-y-3"
              >
                <input name="question" placeholder="Question" required className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <textarea name="answer" placeholder="Answer" required className="w-full rounded-lg border border-[#E2E6F0] p-3 text-sm" />
                <Button type="submit">Add FAQ</Button>
              </form>
            </Card>
            {faqs.map((f) => (
              <Card key={f.id} className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold text-[#101426]">{f.question}</p>
                  <p className="text-sm text-[#525A70]">{f.answer}</p>
                </div>
                <Button variant="outline" onClick={() => handleDelete('faqs', f.id)}>Delete</Button>
              </Card>
            ))}
          </div>
        )}

        {tab === 'testimonials' && (
          <div className="space-y-4">
            <Card>
              <form
                action={async (fd) => {
                  const res = await createTestimonialAction({
                    authorName: String(fd.get('authorName') || ''),
                    authorRole: String(fd.get('authorRole') || ''),
                    quote: String(fd.get('quote') || ''),
                    isSample: true,
                    published: false,
                  });
                  setFeedback(res.ok ? 'Testimonial added (draft).' : res.error || 'Failed');
                }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <input name="authorName" placeholder="Author name" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="authorRole" placeholder="Role / Company" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <textarea name="quote" placeholder="Quote (10+ chars)" required className="sm:col-span-2 rounded-lg border border-[#E2E6F0] p-3 text-sm" />
                <Button type="submit" className="w-fit">Add Testimonial</Button>
              </form>
            </Card>
            {testimonials.map((t) => (
              <Card key={t.id} className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold text-[#101426]">{t.author_name} ({t.author_role})</p>
                  <p className="text-sm text-[#525A70]">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <Button variant="outline" onClick={() => handleDelete('testimonials', t.id)}>Delete</Button>
              </Card>
            ))}
          </div>
        )}

        {tab === 'settings' && (
          <div className="space-y-4">
            <Card>
              <form
                action={async (fd) => {
                  const res = await upsertSettingAction({
                    key: String(fd.get('key') || ''),
                    value: String(fd.get('value') || ''),
                    isPublic: true,
                  });
                  setFeedback(res.ok ? 'Setting saved.' : res.error || 'Failed');
                }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input name="key" placeholder="setting_key" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="value" placeholder="Setting value" required className="flex-1 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <Button type="submit">Save Setting</Button>
              </form>
            </Card>
            {settings.map((s) => (
              <Card key={s.key} className="flex items-center justify-between text-sm">
                <span className="font-mono font-semibold text-[#101426]">{s.key}</span>
                <span className="text-[#525A70]">{s.value}</span>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
