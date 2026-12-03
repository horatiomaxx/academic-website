import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { academicProfile } from '../data/profile';

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'preview';

export const Footer: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setGotcha('');
    setErrorMsg('');
    setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (gotcha || !name.trim() || !email.trim() || !message.trim()) return;

    const endpoint = academicProfile.contactFormEndpoint.trim();
    if (!endpoint) {
      setStatus('preview');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Academic website inquiry',
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error('Failed to send message');
      }
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus('sent');
    } catch {
      setStatus('idle');
      setErrorMsg('Unable to send message right now. Please try again shortly.');
    }
  };

  return (
    <footer id="contact" className="bg-paper-deep/60 py-14 dark:bg-night-deep">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:gap-12 dark:border-night-line">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl font-semibold text-ink dark:text-night-ink">
              Get In Touch
            </h2>
          </div>

          <div className="lg:col-span-8">
            {status === 'sent' || status === 'preview' ? (
              <div className="rounded-sm border border-line bg-paper-card p-6 sm:p-8 dark:border-night-line dark:bg-night-card">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cobalt/15 text-cobalt dark:bg-brass/20 dark:text-brass">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-ink dark:text-night-ink">
                  {status === 'sent' ? 'Message sent' : 'Preview mode'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                  {status === 'sent'
                    ? 'Thank you for reaching out. Your message has been delivered.'
                    : 'Your form looks ready. Add your Formspree URL to contactFormEndpoint in src/data/profile.ts to deliver submissions to your inbox.'}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-5 rounded-sm border border-line bg-paper px-4 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
                >
                  {status === 'sent' ? 'Send another message' : 'Reset form'}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-sm border border-line bg-paper-card p-6 sm:p-7 dark:border-night-line dark:bg-night-card"
              >
                <input
                  type="text"
                  name="_gotcha"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted dark:text-night-muted"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cobalt focus:outline-none dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/60 dark:focus:border-brass"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted dark:text-night-muted"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@institution.edu"
                      className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cobalt focus:outline-none dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/60 dark:focus:border-brass"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted dark:text-night-muted"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Research collaboration, invitation, or inquiry"
                    className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cobalt focus:outline-none dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/60 dark:focus:border-brass"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted dark:text-night-muted"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="mt-1.5 w-full rounded-sm border border-line bg-paper p-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cobalt focus:outline-none dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted/60 dark:focus:border-brass"
                  />
                </div>

                {errorMsg && (
                  <p className="font-mono text-xs text-oxblood dark:text-brass">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-sm border border-ink bg-ink px-5 py-2.5 font-mono text-xs font-medium text-paper transition-colors hover:border-cobalt hover:bg-cobalt disabled:opacity-60 dark:border-paper dark:bg-paper dark:text-night dark:hover:border-brass dark:hover:bg-brass"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-xs text-ink-muted sm:flex-row dark:text-night-muted">
          <span>© {new Date().getFullYear()} {academicProfile.name}. All rights reserved.</span>
          <span>Built with React, Vite & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};
