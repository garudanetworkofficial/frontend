
import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { useForm } from 'react-hook-form';
import {
  Phone, Mail, MapPin, MessageCircle,
  Youtube, Linkedin, ArrowRight, CheckCircle2
} from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const PHONE = '+91 97367 67345';
const WHATSAPP = '919736767345';
const EMAIL = 'garudanetworkofficial@gmail.com';
const RED = '#CC1F2D';

const services = [
  'Video Production',
  'Live Broadcasting',
  'Channel Management',
  'Digital Communications',
  'Creative Services',
  'AI Filmmaking',
  'Media Consultancy',
  'Editing & Post-Production',
  'Government & Institutional Communications',
  'Strategic Outreach & Media Monitoring',
  'Event Media Management',
  'Content Development & Distribution',
  'Other Business Enquiries',
];

const socialLinks = [
  {
    name: 'YouTube',
    handle: '@garudanetwork',
    url: 'https://www.youtube.com/@garudanetwork',
    icon: Youtube,
  },
  {
    name: 'X',
    handle: '@garudamediagrou',
    url: 'https://x.com/garudamediagrou',
    icon: null,
  },
  {
    name: 'LinkedIn',
    handle: 'Garuda Media',
    url: 'https://www.linkedin.com/in/garuda-news-undefined-36ba34443/',
    icon: Linkedin,
  },
];

const inputClass =
  'w-full px-4 py-3 text-sm bg-[hsl(var(--surface-darkest))] text-foreground border border-border rounded-sm outline-none focus:border-red-600';

const labelClass =
  'text-xs font-semibold tracking-wider uppercase text-muted-foreground';

export default function ContactPage() {
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  function onSubmit(data: FormValues) {
    const message = [
      'New Business Enquiry — Garuda Media Group',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Organisation: ${data.company || 'Not provided'}`,
      `Service Required: ${data.service || 'General enquiry'}`,
      `Message: ${data.message}`,
      '',
      'Source: garudamediagroup.in',
    ].join('\n');

    setWhatsappUrl(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
    );
  }

  return (
    <>
      <Helmet>
        <title>Contact Us — Garuda Media Group</title>
        <meta
          name="description"
          content="Contact Garuda Media Group, Hyderabad, for media production, live broadcasting, digital communications, AI filmmaking and strategic outreach."
        />
        <link
          rel="canonical"
          href="https://garudamediagroup.in/contact"
        />
      </Helmet>

      <main className="text-foreground bg-[hsl(var(--surface-darkest))]">

        <section className="max-w-7xl mx-auto px-6 pt-36 pb-16">

          <p className="text-xs uppercase tracking-widest font-semibold mb-5"
            style={{ color: RED }}>
            Contact Us
          </p>

          <h1
            className="text-4xl md:text-6xl font-bold mb-5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Let's Create Something Together
          </h1>

          <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
            Connect with Garuda Media Group for professional media,
            broadcasting, creative production and strategic
            communication solutions.
          </p>

        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            <div className="lg:col-span-3">

              <div className="bg-card border border-border rounded-sm p-6 md:p-10">

                <h2
                  className="text-3xl font-bold mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Send Us an Enquiry
                </h2>

                <p className="text-sm text-muted-foreground mb-8">
                  Tell us about your project and connect with our team.
                </p>

                <form onSubmit={handleSubmit(onSubmit, () => setWhatsappUrl(''))}
                  onChange={() => setWhatsappUrl('')}
                  noValidate>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="name"
                        className={inputClass}
                        placeholder="Your full name"
                        autoComplete="name"
                        {...register('name', {
                          required: 'Please enter your name.',
                        })}
                      />
                      {errors.name && (
                        <span className="text-xs text-red-500">
                          {errors.name.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={inputClass}
                        placeholder="Your email address"
                        autoComplete="email"
                        {...register('email', {
                          required: 'Please enter your email.',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Enter a valid email address.',
                          },
                        })}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500">
                          {errors.email.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className={inputClass}
                        placeholder="Your mobile number"
                        autoComplete="tel"
                        {...register('phone', {
                          required: 'Please enter your phone number.',
                        })}
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-500">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className={labelClass}>
                        Organisation / Company
                      </label>
                      <input
                        id="company"
                        className={inputClass}
                        placeholder="Your organisation"
                        autoComplete="organization"
                        {...register('company')}
                      />
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-2">
                      <label htmlFor="service" className={labelClass}>
                        Service Interest
                      </label>
                      <select
                        id="service"
                        className={inputClass}
                        {...register('service')}
                      >
                        <option value="">Select a service...</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-2">
                      <label htmlFor="message" className={labelClass}>
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        className={inputClass}
                        placeholder="Tell us about your project..."
                        {...register('message', {
                          required: 'Please enter your requirements.',
                          minLength: {
                            value: 10,
                            message: 'Enter at least 10 characters.',
                          },
                        })}
                      />
                      {errors.message && (
                        <span className="text-xs text-red-500">
                          {errors.message.message}
                        </span>
                      )}
                    </div>

                  </div>

                  <p className="text-xs text-muted-foreground mt-5">
                    Your enquiry details will be included in a
                    WhatsApp message for you to review and send.
                  </p>

                  <div className="flex flex-wrap gap-4 mt-6">

                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold text-white"
                      style={{ background: RED }}
                    >
                      Prepare Enquiry <ArrowRight size={16} />
                    </button>

                    <a
                      href={`https://wa.me/${WHATSAPP}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-4 border border-green-600 text-green-500 text-sm font-semibold"
                    >
                      <MessageCircle size={16} /> WhatsApp Us
                    </a>

                  </div>

                </form>

                {whatsappUrl && (
                  <div
                    className="mt-6 border border-green-600 p-5 rounded-sm"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle2 className="text-green-500" size={22} />
                      <span className="text-sm">
                        Your enquiry is ready. Open WhatsApp to review and send it.
                      </span>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-700 text-white px-6 py-3 text-sm font-semibold"
                    >
                      <MessageCircle size={16} />
                      Send via WhatsApp
                    </a>
                  </div>
                )}

              </div>

            </div>

            <div className="lg:col-span-2 flex flex-col gap-8">

              <div>

                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  General Enquiries
                </h3>

                <div className="space-y-5 text-sm">

                  <a href="tel:+919736767345"
                    className="flex items-center gap-4 hover:text-red-500">
                    <Phone size={20} style={{ color: RED }} />
                    {PHONE}
                  </a>

                  <a href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4 break-all hover:text-red-500">
                    <Mail size={20} className="flex-shrink-0"
                      style={{ color: RED }} />
                    {EMAIL}
                  </a>

                  <a href={`https://wa.me/${WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 hover:text-green-500">
                    <MessageCircle size={20} className="text-green-500" />
                    {PHONE}
                  </a>

                </div>

              </div>

              <div className="border-t border-border pt-8">

                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Our Office
                </h3>

                <div className="border border-border bg-card p-6"
                  style={{ borderTop: `3px solid ${RED}` }}>

                  <div className="flex items-start gap-4">

                    <MapPin
                      size={24}
                      className="flex-shrink-0 mt-1"
                      style={{ color: RED }}
                    />

                    <div>
                      <h4 className="font-bold text-lg mb-3">
                        Garuda Media Group
                      </h4>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Flat No. 501, RS Towers,
                        <br />
                        Opposite BIG TV, Doctor’s Colony,
                        <br />
                        Madhapur, Hyderabad,
                        <br />
                        Telangana – 500033, India.
                      </p>
                    </div>

                  </div>

                  <a href="https://www.google.com/maps/search/?api=1&query=C9PV%2BP92%2C+RS+Towers%2C+Madhapur%2C+Hyderabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 text-sm font-semibold"
                    style={{ color: RED }}>
                    Get Directions <ArrowRight size={16} />
                  </a>

                </div>

              </div>

              <div className="border-t border-border pt-8">

                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Follow Us
                </h3>

                <div className="flex flex-col gap-5">

                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 hover:text-red-500"
                      >
                        <div className="w-10 h-10 border border-border flex items-center justify-center">
                          {Icon ? <Icon size={20} /> : <span>𝕏</span>}
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {social.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {social.handle}
                          </p>
                        </div>

                      </a>
                    );
                  })}

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}
