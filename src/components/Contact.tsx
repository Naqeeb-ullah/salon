import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, Star, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { GENERAL_INFO } from '../data';

export default function Contact() {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submittedStatus, setSubmittedStatus] = useState<boolean>(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderPhone || !messageText) {
      return;
    }

    // Prefill beautiful WhatsApp dispatch text or native email
    const prefilledText = `Hi Crown Heritage Salon! My name is ${senderName}. My contact number is ${senderPhone}. Reason of contacting: ${messageText}`;
    const encText = encodeURIComponent(prefilledText);
    const whatsappLink = `https://wa.me/${GENERAL_INFO.whatsapp}?text=${encText}`;

    // Open WhatsApp in new tab securely
    window.open(whatsappLink, '_blank', 'noreferrer');

    // Show on-screen toast callback
    setSubmittedStatus(true);
    setSenderName('');
    setSenderPhone('');
    setMessageText('');

    setTimeout(() => {
      setSubmittedStatus(false);
    }, 6000);
  };

  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Service Coordinates</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-5">
            Visit Our Quetta Studio
          </h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-stone-500 font-medium text-base">
            Have questions about our treatments or want to speak with a master stylist? Call or visit us. Walk-ins are accommodated depending on specialist seat availability.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch" id="contact-coordinates-area">
          
          {/* Detailed Contact Info Column */}
          <div className="lg:col-span-4 flex flex-col justify-between text-left space-y-6" id="coordinates-left-panel">
            
            {/* Main Details block */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-7 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-zinc-900 leading-tight border-b border-zinc-100 pb-3 uppercase tracking-wider">
                Store Details
              </h3>

              {/* Address card */}
              <div className="flex gap-4 items-start" id="contact-address">
                <div className="p-2.5 bg-amber-100 text-amber-850 rounded-xl shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-zinc-900 mb-1 uppercase tracking-wide">Studio Location</h4>
                  <p className="text-zinc-600 text-sm font-semibold mb-2">{GENERAL_INFO.address}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=Airport+Road+Quetta`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 hover:text-amber-800 hover:underline"
                    id="map-link-navigation"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Phonenumber call card */}
              <div className="flex gap-4 items-start" id="contact-phones">
                <div className="p-2.5 bg-amber-100 text-amber-850 rounded-xl shrink-0 mt-0.5">
                  <Phone className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-zinc-900 mb-1 uppercase tracking-wide">Contact Details</h4>
                  <p className="text-zinc-650 text-sm font-bold mb-1.5">Phone Call: <b className="text-zinc-900 font-extrabold">{GENERAL_INFO.phone}</b></p>
                  <p className="text-zinc-650 text-sm font-bold mb-3">WhatsApp: <b className="text-zinc-900 font-extrabold">{GENERAL_INFO.phone}</b></p>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${GENERAL_INFO.phone}`}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-md transition-colors inline-block"
                      id="contact-call-btn"
                    >
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/${GENERAL_INFO.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-green-500 text-green-700 hover:bg-green-50 text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-md transition-all inline-block"
                      id="contact-whatsapp-btn"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="flex gap-4 items-start" id="contact-hours">
                <div className="p-2.5 bg-amber-100 text-amber-850 rounded-xl shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-zinc-900 mb-1.5 uppercase tracking-wide">Opening Timings</h4>
                  <div className="space-y-1.5 text-xs text-zinc-600 font-bold" id="opening-hours-list">
                    {GENERAL_INFO.hours.map((hr, idx) => (
                      <div key={idx} className="flex justify-between gap-4">
                        <span className="text-zinc-600">{hr.days}:</span>
                        <span className="text-zinc-900">{hr.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Connect & Leave feedback Message Form Column */}
          <div className="lg:col-span-4 bg-white border border-zinc-200 shadow-xs rounded-2xl p-6 sm:p-8 text-left flex flex-col justify-between" id="coordinates-form-panel">
            <div>
              <h3 className="font-serif text-xl font-bold text-zinc-900 leading-tight border-b border-zinc-100 pb-3 uppercase tracking-wider mb-6">
                Consult With Stylist
              </h3>

              {submittedStatus && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-850 text-sm rounded-xl flex items-start gap-2.5" id="contact-success-toast">
                  <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black block text-emerald-900 mb-0.5">Message Ready!</span>
                    <span className="text-xs text-emerald-700 font-medium">We've generated your custom WhatsApp payload and opened the messaging window. Hit send to submit.</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="block text-xs font-black text-zinc-650 uppercase tracking-widest mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Inaqeeb Ullah"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-stone-50 text-zinc-900 text-sm font-semibold rounded-lg border border-zinc-200 p-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                    id="contact-sender-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-zinc-650 uppercase tracking-widest mb-1.5">
                    Phone / Whatsapp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 03155689645"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    className="w-full bg-stone-50 text-zinc-900 text-sm font-semibold rounded-lg border border-zinc-200 p-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                    id="contact-sender-phone"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-zinc-650 uppercase tracking-widest mb-1.5">
                    Grooming Query
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ask about dynamic skin sensitivities, pricing, or customized package quotes..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full bg-stone-50 text-zinc-900 text-sm font-semibold rounded-lg border border-zinc-200 p-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                    id="contact-sender-message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-extrabold uppercase tracking-widest py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  id="contact-submit-btn"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Launch WhatsApp Consult</span>
                </button>
              </form>
            </div>
          </div>

          {/* High Fidelity Dynamic Visual Map Section */}
          <div className="lg:col-span-4 bg-zinc-900 text-white rounded-2xl overflow-hidden min-h-[300px] flex flex-col justify-between p-6 relative border border-zinc-800 shadow-sm" id="coordinates-map-panel">
            
            {/* Abstract visual blueprint elements to look like a map */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] z-0 opacity-40"></div>
            <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full z-0 pointer-events-none"></div>

            {/* Custom Interactive Map Card Visual Design */}
            <div className="relative z-10 text-left">
              <span className="text-[10px] tracking-wider fill-amber-400 bg-amber-500/10 text-amber-400 font-extrabold px-2.5 py-1 rounded-md uppercase">Location Map</span>
              <h4 className="font-serif text-xl font-bold leading-tight mt-3 mb-1 text-white">Airport Road Showroom</h4>
              <p className="text-zinc-400 text-xs font-medium">Main Commercial Axis, Quetta</p>
            </div>

            {/* Visual map dashboard */}
            <div className="relative z-10 my-6 bg-zinc-800/85 border border-zinc-700/60 p-4.5 rounded-xl flex items-center justify-between text-left shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center font-bold text-sm shadow-md animate-bounce">
                  📍
                </div>
                <div>
                  <span className="block text-xs font-black text-white">Crown Heritage Studio</span>
                  <span className="block text-[10px] text-zinc-400 mt-0.5">30.2084° N, 66.9749° E</span>
                </div>
              </div>
              
              <a
                href="https://www.google.com/maps/search/?api=1&query=Airport+Road+Quetta"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-700 text-amber-400 flex items-center justify-center hover:bg-zinc-650 transition-colors shadow-sm cursor-pointer"
                aria-label="Direct Map Route"
                title="Navigate Route"
              >
                <ExternalLink className="w-5 h-5 text-amber-400" />
              </a>
            </div>

            {/* Timings summary */}
            <div className="relative z-10 text-left text-zinc-405 border-t border-zinc-800 pt-4" id="map-bottom-timings">
              <div className="flex justify-between text-[11px] font-bold text-zinc-400">
                <span>Next to:</span>
                <span className="text-white">Askari Park / Main Airport Rd</span>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-zinc-400 mt-1">
                <span>Parking:</span>
                <span className="text-white">Complimentary Outdoor Valet</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
