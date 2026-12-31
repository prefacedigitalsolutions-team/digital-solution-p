"use client";

import { useState } from "react";
import ContactGlobe from "./ContactGlobe";
import "./Contact.css";

// apni asli details daalo (number: country code ke sath, bina + aur space)

const WHATSAPP = "+91-9654525663";
const EMAIL = "hello@yourdomain.com";

const services = ["Business Website", "Online Store", "Website Redesign", "Landing Page"];
const titles = ["What do you need?", "About you", "How do we reach you?"];

export default function Contact() {
  const [step, setStep] = useState(0); 
  const [data, setData] = useState({ service: "", name: "", business: "", reach: "", message: "" });

  const set = (key: keyof typeof data, value: string) => setData((d) => ({ ...d, [key]: value }));

  const message = `Hi Preface Digital Solutions,
Name: ${data.name}
Business: ${data.business || "-"}
Need: ${data.service}
Contact: ${data.reach}
${data.message}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) return setStep(step + 1);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  // hover colour wahin se failta hai jahan se mouse andar aaya
  const origin = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <main className="ct">
      <section className="ct-visual">
        <ContactGlobe />
        <header>
          <p>Contact Us</p>
          <h1>Let&apos;s build something great.</h1>
        </header>
        <ul>
          <li><small>Based in</small>Delhi, India</li>
          <li><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li>
            <small>WhatsApp</small>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">Chat with us ↗</a>
          </li>
        </ul>
      </section>

      <section className="ct-panel">
        <form onSubmit={submit}>
          <div className="ct-steps" aria-hidden="true">
            {titles.map((t, i) => (
              <span key={t} className={i <= step ? "on" : ""} />
            ))}
          </div>
          <p className="ct-count">Step {step + 1} of 3</p>

          <div className="ct-slide" key={step}>
            <h2>{titles[step]}</h2>

            {step === 0 && (
              <div className="ct-options">
                {services.map((s, i) => (
                  <label key={s}>
                    <input type="radio" name="service" required checked={data.service === s} onChange={() => set("service", s)} />
                    <span><small>0{i + 1}</small>{s}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 1 && (
              <>
                <label className="ct-field">
                  <input required placeholder=" " value={data.name} onChange={(e) => set("name", e.target.value)} />
                  <span>Your name</span>
                </label>
                <label className="ct-field">
                  <input placeholder=" " value={data.business} onChange={(e) => set("business", e.target.value)} />
                  <span>Business name (optional)</span>
                </label>
              </>
            )}

            {step === 2 && (
              <>
                <label className="ct-field">
                  <input required placeholder=" " value={data.reach} onChange={(e) => set("reach", e.target.value)} />
                  <span>Phone number or email</span>
                </label>
                <label className="ct-field">
                  <textarea rows={3} placeholder=" " value={data.message} onChange={(e) => set("message", e.target.value)} />
                  <span>About your project (optional)</span>
                </label>
              </>
            )} 

          </div>

          <div className="ct-actions">
            {step > 0 && (
              <button type="button" className="ct-back" onClick={() => setStep(step - 1)}>← Back</button>
            )}
            <button type="submit" className="ct-next" onMouseEnter={origin}>
              <span>{step < 2 ? "Continue" : "Send on WhatsApp"}</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}




