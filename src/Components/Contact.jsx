'use client';
import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Send, Clock } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { SITE, waLink } from '@/lib/site';

const schema = yup.object({
  name: yup.string().trim().required('Name is required').min(2, 'Name must be at least 2 characters').max(50),
  phone: yup.string().required('Phone number is required').matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: yup.string().email('Enter a valid email address').optional().nullable().transform((v) => (v === '' ? null : v)),
  message: yup.string().trim().optional().max(500, 'Max 500 characters'),
});

export default function Contact() {
  const [sending, setSending] = useState(false);
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: '', phone: '', email: '', message: '' },
  });

  const openWhatsApp = (d) =>
    window.open(waLink(`Hi ${SITE.name}! I'm ${d.name} (${d.phone}). ${d.message || 'I need a carpenter — please share a free quote.'}`), '_blank');

  const onSubmit = async (d) => {
    setSending(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          to_name: SITE.name,
          name: d.name, phone: d.phone, email: d.email || 'Not provided', message: d.message || 'No message',
          user_name: d.name, user_phone: d.phone, user_email: d.email || 'Not provided',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      toast.success('Enquiry sent! Opening WhatsApp…');
      openWhatsApp(d);
      reset();
    } catch (err) {
      console.error('EmailJS failed:', err);
      toast.error('Could not send — opening WhatsApp directly.');
      openWhatsApp(getValues());
    } finally {
      setSending(false);
    }
  };

  const info = [
    { icon: Phone, label: 'Call us', text: `${SITE.phoneDisplay}  ·  ${SITE.phone2Display}`, href: `tel:${SITE.phone}` },
    { icon: Mail, label: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: 'Workshop', text: `${SITE.address.street}, ${SITE.address.locality} – ${SITE.address.postalCode}` },
    { icon: Clock, label: 'Hours', text: 'Mon – Sat, 9:00 AM – 7:00 PM' },
  ];

  return (
    <section id="contact" className="section grain bg-forest-dark text-cream">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow eyebrow-light">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">One call, dream home ready</h2>
          <p className="mt-5 max-w-md text-lg text-cream/70">Book a free site visit. We measure, suggest designs and give you a clear quote — no obligation.</p>

          <ul className="mt-10 space-y-5">
            {info.map(({ icon: Icon, label, text, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brass text-bark"><Icon className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/50">{label}</p>
                  {href ? <a href={href} className="text-lg font-semibold transition hover:text-brass-light">{text}</a> : <p className="text-lg font-semibold">{text}</p>}
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-10 space-y-3 text-cream/80">
            {['Site visit + measurement', 'Quotation in 10 minutes', '3D design preview'].map((t) => (
              <li key={t} className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-brass-light" /> {t} — free</li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-[2rem] bg-cream p-8 text-bark shadow-lift sm:p-10">
          <h3 className="text-2xl font-semibold">Request a free quote</h3>
          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="c-name" className="sr-only">Your name</label>
              <input id="c-name" type="text" placeholder="Your name *" autoComplete="name" {...register('name')} className={`field ${errors.name ? 'border-red-500' : ''}`} />
              {errors.name && <p className="mt-1 pl-2 text-sm text-red-600">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="c-phone" className="sr-only">Mobile number</label>
              <input id="c-phone" type="tel" inputMode="numeric" maxLength={10} placeholder="Mobile number * (10 digits)" autoComplete="tel" {...register('phone')} className={`field ${errors.phone ? 'border-red-500' : ''}`} />
              {errors.phone && <p className="mt-1 pl-2 text-sm text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="sr-only">Email</label>
              <input id="c-email" type="email" placeholder="Email (optional)" autoComplete="email" {...register('email')} className="field" />
              {errors.email && <p className="mt-1 pl-2 text-sm text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="c-msg" className="sr-only">Message</label>
              <textarea id="c-msg" rows={3} placeholder="Bedroom, kitchen, full home?" {...register('message')} className="field resize-none" />
            </div>
            <button type="submit" disabled={sending} className="btn btn-primary w-full py-4 text-base disabled:opacity-60">
              <Send className="h-5 w-5" /> {sending ? 'Sending…' : 'Send enquiry'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
