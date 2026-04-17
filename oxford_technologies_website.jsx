import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowLeft, ExternalLink } from "lucide-react";

export default function OxfordTechnologiesWebsite() {
  const brands = [
    {
      name: "realme",
      short: "R",
      details: "realme device service support including diagnosis, repair assistance, warranty support, and customer update handling.",
    },
    {
      name: "Noise",
      short: "N",
      details: "Noise smartwatch, earbuds, and audio product support with inspection, service guidance, and complaint handling.",
    },
    {
      name: "Karbonn",
      short: "K",
      details: "Karbonn mobile service assistance with technical checking, repair coordination, and customer support.",
    },
    {
      name: "Pebble",
      short: "P",
      details: "Pebble product service support for watches and accessories with proper issue verification and service updates.",
    },
    {
      name: "Truke",
      short: "T",
      details: "Truke TWS and audio device support including complaint inspection, service processing, and assistance.",
    },
    {
      name: "Alcatel",
      short: "A",
      details: "Alcatel device support with repair guidance, issue diagnosis, and after-sales service assistance.",
    },
    {
      name: "Philips",
      short: "PH",
      details: "Philips product service assistance based on supported device category, issue checking, and customer support.",
    },
    {
      name: "IRA",
      short: "I",
      details: "IRA product support with service coordination, product inspection, and customer assistance.",
    },
  ];

  const services = [
    "Mobile phone service and repair",
    "Smartwatch and TWS support",
    "Warranty and out-of-warranty assistance",
    "Spare parts support",
    "Software check and diagnostics",
    "Customer complaint handling",
  ];

  const phone = "7907606190";
  const whatsappLink = "https://wa.me/917907606190";
  const fullAddress = "33/884-F, Gulf Tower, Court Road, Near TreeG Eye Care Hospital, Manjeri, Malappuram, Kerala - 676121";
  const [selectedBrand, setSelectedBrand] = useState(null);

  if (selectedBrand) {
    return (
      <div className="min-h-screen bg-white text-slate-800">
        <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight">OXFORD TECHNOLOGIES</h1>
              <p className="text-sm text-slate-500">Authorized Multi-Brand Service Center</p>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-4xl px-6 py-16">
          <button
            onClick={() => setSelectedBrand(null)}
            className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back to Brands
          </button>

          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900 text-lg font-bold text-white">
                  {selectedBrand.short}
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Brand Details</p>
                  <h2 className="text-3xl font-bold capitalize">{selectedBrand.name}</h2>
                </div>
              </div>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              >
                <Phone size={16} />
                Contact Now
              </a>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-6">
                <h3 className="text-lg font-semibold">Service Information</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {selectedBrand.details}
                </p>
              </div>

              <div className="rounded-3xl bg-slate-50 p-6">
                <h3 className="text-lg font-semibold">Need more details?</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  For more information about {selectedBrand.name} service support, please contact <span className="font-semibold text-slate-900">7907606190</span>.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Phone size={16} />
                    Call 7907606190
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
                  >
                    <MessageCircle size={16} />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">OXFORD TECHNOLOGIES</h1>
            <p className="text-sm text-slate-500">Authorized Multi-Brand Service Center</p>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#brands" className="hover:text-black">Brands</a>
            <a href="#about" className="hover:text-black">About</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col justify-center">
          <p className="mb-3 inline-block w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
            Trusted Service Support in Manjeri
          </p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Fast and reliable device service for leading brands
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            We provide professional repair and service support for mobiles, smartwatches, TWS devices, and other electronics.
            Warranty and paid service options are handled with proper diagnosis and customer updates.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02]"
            >
              Contact Us
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Why customers choose us</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Experienced technicians",
                "Multi-brand support",
                "Transparent service updates",
                "Quick diagnosis",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-sm">
            <p className="text-sm text-slate-300">Business Contact</p>
            <div className="mt-3 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={16} />
                <span>service.oxfordtechnologies@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} />
                <span>{phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5" />
                <span>Manjeri, Malappuram</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-300">Working hours</p>
            <div className="mt-1 flex items-center gap-2 text-base">
              <Clock size={16} />
              <span>10:00 AM – 6:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Services</p>
            <h3 className="mt-2 text-3xl font-bold">What we do</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h4 className="text-lg font-semibold">{service}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Professional support with proper inspection, status updates, and service handling.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Supported Brands</p>
            <h3 className="mt-2 text-3xl font-bold">Brands we handle</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <button
                key={brand.name}
                onClick={() => setSelectedBrand(brand)}
                className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white">
                    {brand.short}
                  </div>
                  <span className="text-base font-semibold text-slate-700">{brand.name}</span>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  View <ExternalLink size={14} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">About Us</p>
              <h3 className="mt-2 text-3xl font-bold">Professional service center support</h3>
            </div>
            <p className="text-base leading-7 text-slate-600">
              Oxford Technologies is an authorized multi-brand service center focused on dependable device support,
              proper diagnosis, customer communication, and smooth after-sales service experience in Manjeri, Malappuram.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Contact</p>
                <h3 className="mt-2 text-3xl font-bold">Get in touch</h3>
                <p className="mt-4 text-slate-600">
                  Contact us for service support, warranty assistance, or product inspection updates.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Phone size={16} />
                    Call Now
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
                  >
                    <MessageCircle size={16} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="space-y-4 text-sm text-slate-700">
                <div>
                  <p className="font-semibold">Email</p>
                  <p>service.oxfordtechnologies@gmail.com</p>
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p>{phone}</p>
                </div>
                <div>
                  <p className="font-semibold">Business Name</p>
                  <p>OXFORD TECHNOLOGIES</p>
                </div>
                <div>
                  <p className="font-semibold">Working Hours</p>
                  <p>10:00 AM – 6:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p>Manjeri, Malappuram</p>
                </div>
                <div>
                  <p className="font-semibold">Full Address</p>
                  <p>{fullAddress}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-6 text-sm text-slate-500">
          © 2026 OXFORD TECHNOLOGIES. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
