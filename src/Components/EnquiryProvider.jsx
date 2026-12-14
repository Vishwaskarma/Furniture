'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, User, Phone, Mail, MessageSquare, Send, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { SITE, waLink } from '@/lib/site';

const EnquiryContext = createContext({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

const EMPTY = { name: '', phone: '', email: '', message: '' };

// One shared enquiry modal for the whole site (previously duplicated in Navigation + Hero).
export default function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const openEnquiry = useCallback(() => setOpen(true), []);
  const close = () => { setOpen(false); setForm(EMPTY); setErrors({}); };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      // Both key styles are sent so the existing EmailJS template works either way.
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          to_name: SITE.name,
          name: form.name, phone: form.phone, email: form.email || 'Not provided', message: form.message || 'No message',
          user_name: form.name, user_phone: form.phone, user_email: form.email || 'Not provided',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      toast.success('Enquiry sent! We will contact you shortly.', { position: 'top-center' });
      close();
    } catch (err) {
      console.error('EmailJS error:', err);
      toast.error('Could not send — opening WhatsApp instead.', { position: 'top-center' });
      window.open(waLink(`Hi, I'm ${form.name} (${form.phone}). ${form.message || 'Need a carpenter quote.'}`), '_blank');
    } finally {
      setSending(false);
    }
  };

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: '' }));
  };

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      {open && (
        <div
          role="dialog" aria-modal="true" aria-label="Free enquiry"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-bark/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
          onKeyDown={(e) => e.key === 'Escape' && close()}
        >
          <div className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] bg-cream p-7 shadow-lift sm:max-w-md sm:rounded-[2rem] sm:p-9">
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-bark/60 transition hover:bg-sand hover:text-bark">
              <X className="h-5 w-5" />
            </button>
            <p className="eyebrow">Free Site Visit</p>
            <h2 className="mt-3 text-3xl font-semibold">Tell us what you need</h2>
            <p className="mt-1 text-sm text-bark/60">We reply on WhatsApp within 2 hours · 100% free quote</p>

            <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
              {[
                { k: 'name', icon: User, ph: 'Your name', type: 'text' },
                { k: 'phone', icon: Phone, ph: 'Mobile number (10 digits)', type: 'tel', max: 10 },
                { k: 'email', icon: Mail, ph: 'Email (optional)', type: 'email' },
              ].map(({ k, icon: Icon, ph, type, max }) => (
                <div key={k}>
                  <div className="relative">
                    <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brass-dark" />
                    <input
                      type={type} value={form[k]} onChange={set(k)} placeholder={ph} maxLength={max}
                      inputMode={k === 'phone' ? 'numeric' : undefined} autoComplete={k === 'phone' ? 'tel' : k}
                      className={`field pl-12 ${errors[k] ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors[k] && <p className="mt-1 pl-2 text-xs text-red-600">{errors[k]}</p>}
                </div>
              ))}
              <div className="relative">
                <MessageSquare className="pointer-events-none absolute left-4 top-5 h-5 w-5 text-brass-dark" />
                <textarea rows={3} value={form.message} onChange={set('message')} placeholder="Bedroom, kitchen, full home?" className="field resize-none pl-12" />
              </div>
              <button type="submit" disabled={sending} className="btn btn-primary w-full py-4 disabled:opacity-60">
                <Send className="h-4 w-4" /> {sending ? 'Sending…' : 'Send enquiry'}
              </button>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
                <MessageCircle className="h-4 w-4" /> Or chat on WhatsApp
              </a>
            </form>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
