import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Scissors, Check, Sparkles, AlertCircle, ShoppingBag, Trash2, CalendarCheck, FileText, PhoneCall, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, BARBERS, TIME_SLOTS, GENERAL_INFO } from '../data';
import { Service, Barber, Appointment } from '../types';

interface BookingFormProps {
  preSelectedService: Service | null;
  onClearPreSelectedService: () => void;
}

export default function BookingForm({ preSelectedService, onClearPreSelectedService }: BookingFormProps) {
  // Booking state pipeline
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('');
  const [appointmentDate, setAppointmentDate] = useState<string>('');
  const [appointmentTime, setAppointmentTime] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('03155689645'); // Default helpful contact
  const [specialNotes, setSpecialNotes] = useState<string>('');

  // Active appointments list (persisted in localStorage)
  const [activeBookings, setActiveBookings] = useState<Appointment[]>([]);
  const [currentReceipt, setCurrentReceipt] = useState<Appointment | null>(null);
  
  // Validation / layout state
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(1); // Step 1: Select Services & Barber, Step 2: Time & Date, Step 3: Confirmation Form

  // Sync preSelectedService
  useEffect(() => {
    if (preSelectedService) {
      // Avoid duplicate adding
      if (!selectedServices.some(s => s.id === preSelectedService.id)) {
        setSelectedServices(prev => [...prev, preSelectedService]);
      }
      // Jump to section or open tab
      setCurrentStep(1);
    }
  }, [preSelectedService]);

  // Load bookings from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('crown_heritage_appointments');
    if (stored) {
      try {
        setActiveBookings(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing stored bookings');
      }
    }
  }, []);

  // Compute stats
  const totalDuration = selectedServices.reduce((acc, curr) => acc + curr.duration, 0);
  const totalPrice = selectedServices.reduce((acc, curr) => acc + curr.price, 0);

  // Toggle Services multi-select
  const handleServiceSelect = (service: Service) => {
    if (selectedServices.some(s => s.id === service.id)) {
      setSelectedServices(prev => prev.filter(s => s.id !== service.id));
    } else {
      setSelectedServices(prev => [...prev, service]);
    }
  };

  // Get current date string for min date (Quetta Local Time)
  const getMinDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = String(today.getMonth() + 1).padStart(2, '0');
    let dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  // Submit appointment
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field safety checks
    if (selectedServices.length === 0) {
      setErrorMsg('Please select at least one grooming treatment service.');
      setCurrentStep(1);
      return;
    }
    if (!selectedBarberId) {
      setErrorMsg('Please choose your preferred styling specialist / barber.');
      setCurrentStep(1);
      return;
    }
    if (!appointmentDate) {
      setErrorMsg('Please select a preferred styling date.');
      setCurrentStep(2);
      return;
    }
    if (!appointmentTime) {
      setErrorMsg('Please pick an available time slot.');
      setCurrentStep(2);
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name for reservation check.');
      setCurrentStep(3);
      return;
    }
    if (!customerPhone.trim() || customerPhone.length < 10) {
      setErrorMsg('Please enter styling-ready phone number (e.g. 03155689645) so we can update you.');
      setCurrentStep(3);
      return;
    }

    const selectedBarber = BARBERS.find(b => b.id === selectedBarberId);

    // Create Booking
    const newBooking: Appointment = {
      id: `CH-${Date.now().toString().slice(-4)}-${Math.floor(Math.random() * 90 + 10)}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceIds: selectedServices.map(s => s.id),
      barberId: selectedBarberId,
      date: appointmentDate,
      timeSlot: appointmentTime,
      totalPrice: totalPrice,
      status: 'confirmed', // Immediate system confirmation!
      createdAt: new Date().toISOString(),
      notes: specialNotes.trim() || undefined
    };

    const updatedBookings = [newBooking, ...activeBookings];
    setActiveBookings(updatedBookings);
    localStorage.setItem('crown_heritage_appointments', JSON.stringify(updatedBookings));

    // Open receipt modal
    setCurrentReceipt(newBooking);
    setShowSuccessModal(true);

    // Clear state
    setSelectedServices([]);
    setSelectedBarberId('');
    setAppointmentDate('');
    setAppointmentTime('');
    setCustomerName('');
    setSpecialNotes('');
    onClearPreSelectedService();
    setCurrentStep(1);
  };

  // Cancel dynamic booking
  const handleCancelBooking = (bookingId: string) => {
    const updated = activeBookings.filter(b => b.id !== bookingId);
    setActiveBookings(updated);
    localStorage.setItem('crown_heritage_appointments', JSON.stringify(updated));
  };

  const selectedBarber = BARBERS.find(b => b.id === selectedBarberId);

  return (
    <section id="booking" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-amber-700 tracking-widest uppercase block mb-3">Live Booking Portal</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 mb-5">
            Secure Your Session
          </h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-stone-500 font-medium text-base">
            Select your favorite services, pair with our master hair stylists, and reserve your styling seat instantly. Changes and cancellations are always free.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Wizard Form Column */}
          <div className="lg:col-span-8 bg-white border border-zinc-200 shadow-md rounded-2xl overflow-hidden p-6 sm:p-8" id="booking-wizard-box">
            
            {/* Step navigation strip */}
            <div className="flex items-center justify-between border-b border-zinc-200 pb-6 mb-8" id="wizard-step-header">
              <div className="flex items-center gap-1.5 sm:gap-4 w-full">
                <button
                  onClick={() => setCurrentStep(1)}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide transition-colors ${
                    currentStep === 1 ? 'text-amber-700' : 'text-zinc-400'
                  }`}
                  id="step-tab-1"
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep === 1 ? 'bg-amber-100 text-amber-950 font-black' : 'bg-zinc-100 text-zinc-500'
                  }`}>1</span>
                  <span>Treatments</span>
                </button>
                <div className="flex-1 h-[1px] bg-zinc-250"></div>
                <button
                  disabled={selectedServices.length === 0 || !selectedBarberId}
                  onClick={() => setCurrentStep(2)}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide transition-colors disabled:opacity-50 ${
                    currentStep === 2 ? 'text-amber-700' : 'text-zinc-400'
                  }`}
                  id="step-tab-2"
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep === 2 ? 'bg-amber-100 text-amber-950 font-black' : 'bg-zinc-100 text-zinc-500'
                  }`}>2</span>
                  <span>Date & Time</span>
                </button>
                <div className="flex-1 h-[1px] bg-zinc-250"></div>
                <button
                  disabled={selectedServices.length === 0 || !selectedBarberId || !appointmentDate || !appointmentTime}
                  onClick={() => setCurrentStep(3)}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide transition-colors disabled:opacity-50 ${
                    currentStep === 3 ? 'text-amber-700' : 'text-zinc-400'
                  }`}
                  id="step-tab-3"
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep === 3 ? 'bg-amber-100 text-amber-950 font-black' : 'bg-zinc-100 text-zinc-500'
                  }`}>3</span>
                  <span>Contact Pin</span>
                </button>
              </div>
            </div>

            {/* Error messaging bar */}
            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center gap-2" id="booking-error-banner">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="font-semibold">{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit}>
              
              {/* STEP 1: SERVICES & BARBERS */}
              {currentStep === 1 && (
                <div className="space-y-8" id="step-panel-1">
                  
                  {/* Service selection checklist */}
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 tracking-tight flex items-center gap-2 mb-4">
                      <Scissors className="w-5 h-5 text-amber-700" />
                      <span>Select Treatments (Multi-Select Allowed)</span>
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4 max-h-72 overflow-y-auto pr-2 border border-zinc-150 rounded-xl p-3" id="wizard-services-grid">
                      {SERVICES.map((serv) => {
                        const isSelected = selectedServices.some(s => s.id === serv.id);
                        return (
                          <div
                            key={serv.id}
                            onClick={() => handleServiceSelect(serv)}
                            className={`flex justify-between items-center p-4 rounded-xl border transition-all cursor-pointer select-none ${
                              isSelected
                                ? 'bg-amber-50/50 border-amber-600 shadow-sm'
                                : 'bg-stone-50 border-zinc-200 hover:bg-stone-100/60'
                            }`}
                            id={`wizard-service-${serv.id}`}
                          >
                            <div className="flex-1 text-left pr-4">
                              <span className="block text-sm font-bold text-zinc-900 leading-tight">{serv.name}</span>
                              <span className="block text-[11px] text-zinc-500 font-medium mt-1 uppercase tracking-wide">{serv.category} • {serv.duration} mins</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-sm font-extrabold text-zinc-900">PKR {serv.price}</span>
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                isSelected ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-zinc-300 bg-white'
                              }`}>
                                {isSelected && <Check className="w-3.5 h-3.5" />}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Barber selection specialist block */}
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 tracking-tight flex items-center gap-2 mb-4">
                      <User className="w-5 h-5 text-amber-700" />
                      <span>Choose Your Grooming Specialist</span>
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4" id="wizard-barbers-grid">
                      {BARBERS.map((barb) => {
                        const isSelected = selectedBarberId === barb.id;
                        return (
                          <div
                            key={barb.id}
                            onClick={() => setSelectedBarberId(barb.id)}
                            className={`p-4 rounded-xl border text-center transition-all cursor-pointer select-none ${
                              isSelected
                                ? 'bg-amber-50/50 border-amber-600 shadow-sm'
                                : 'bg-stone-50 border-zinc-200 hover:bg-stone-100/60'
                            }`}
                            id={`wizard-barber-${barb.id}`}
                          >
                            <img
                              src={barb.avatar}
                              alt={barb.name}
                              className="w-12 h-12 rounded-full mx-auto object-cover border-2 border-white shadow-xs mb-3"
                              referrerPolicy="no-referrer"
                            />
                            <h4 className="text-sm font-black text-zinc-900 leading-none mb-1">{barb.name}</h4>
                            <p className="text-[11px] text-zinc-500 font-semibold mb-2">{barb.role}</p>
                            <span className="inline-block bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                              ⭐ {barb.rating} Skill
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Next Step Controls */}
                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      disabled={selectedServices.length === 0 || !selectedBarberId}
                      onClick={() => setCurrentStep(2)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wide px-6 py-3 rounded-xl disabled:opacity-40 transition-colors shadow-sm select-none cursor-pointer"
                      id="next-step-btn-1"
                    >
                      Process Session Timing →
                    </button>
                  </div>

                </div>
              )}

              {/* STEP 2: DATE & TIME */}
              {currentStep === 2 && (
                <div className="space-y-8" id="step-panel-2">
                  
                  <div className="grid sm:grid-cols-2 gap-8">
                    {/* Date select wrapper */}
                    <div className="text-left">
                      <label className="block text-base font-bold text-zinc-900 mb-3 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-amber-700" />
                        <span>Styling Date Selection</span>
                      </label>
                      <input
                        type="date"
                        min={getMinDateString()}
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full bg-stone-50 text-zinc-900 text-sm font-semibold rounded-xl border border-zinc-200 p-3 px-4 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all cursor-text"
                        id="date-native-input"
                      />
                      <p className="text-xs text-zinc-400 mt-2 font-medium">Opening rates are static. Select within standard operation range (Mon - Sun).</p>
                    </div>

                    {/* Time select wrapper */}
                    <div className="text-left">
                      <label className="block text-base font-bold text-zinc-900 mb-3 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-amber-700" />
                        <span>Select Available Slot</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1 border border-zinc-150 rounded-xl p-2.5 bg-stone-50/50" id="wizard-time-grid">
                        {TIME_SLOTS.map((slot) => {
                          const isSelected = appointmentTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setAppointmentTime(slot)}
                              className={`py-2 px-1.5 text-xs font-bold leading-none rounded-lg border tracking-wide transition-all ${
                                isSelected
                                  ? 'bg-zinc-900 text-white border-zinc-900'
                                  : 'bg-white text-zinc-800 border-zinc-250 hover:bg-zinc-50'
                              }`}
                              id={`time-slot-${slot.replace(' ', '-').replace(':', '')}`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step Action Controls */}
                  <div className="flex justify-between pt-6 border-t border-zinc-200">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 font-bold text-xs uppercase px-5 py-3 rounded-xl transition-colors cursor-pointer"
                      id="back-step-btn-1"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      disabled={!appointmentDate || !appointmentTime}
                      onClick={() => setCurrentStep(3)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wide px-6 py-3 rounded-xl disabled:opacity-40 transition-colors shadow-sm cursor-pointer"
                      id="next-step-btn-2"
                    >
                      Provide Customer Info →
                    </button>
                  </div>

                </div>
              )}

              {/* STEP 3: CUSTOMER CONTACT DETAILS */}
              {currentStep === 3 && (
                <div className="space-y-6" id="step-panel-3">
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="text-left">
                      <label className="block text-sm font-bold text-zinc-750 mb-2">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder="e.g. Najeeb Ullah"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-stone-50 text-zinc-900 text-sm font-medium rounded-xl border border-zinc-200 pl-10 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                          id="customer-name-input"
                        />
                        <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                      </div>
                    </div>

                    <div className="text-left">
                      <label className="block text-sm font-bold text-zinc-750 mb-2">
                        WhatsApp / Mobile Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 03155689645"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full bg-stone-50 text-zinc-900 text-sm font-medium rounded-xl border border-zinc-200 pl-10 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                          id="customer-phone-input"
                        />
                        <PhoneCall className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-1.5 font-semibold">Will be used for instant check-in at Airport Road counter.</p>
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-sm font-bold text-zinc-750 mb-2">
                      Special Styling Instructions or Allergies (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. request low razor fade, beard shampoo or skin sensitivity concerns..."
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      className="w-full bg-stone-50 text-zinc-900 text-sm font-medium rounded-xl border border-zinc-200 p-4 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                      id="customer-notes-input"
                    ></textarea>
                  </div>

                  {/* Summary of what's being booked */}
                  <div className="p-4.5 bg-amber-50 bg-opacity-[0.35] border border-amber-550/15 rounded-xl text-left">
                    <span className="text-[10px] font-black uppercase text-amber-850 tracking-wider block mb-2">Selected Treatment Package</span>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {selectedServices.map(s => (
                        <span key={s.id} className="bg-white text-zinc-800 text-xs px-2.5 py-1 rounded-md border border-zinc-200 font-semibold">{s.name}</span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center text-xs text-zinc-600 font-bold border-t border-zinc-150 pt-2.5">
                      <span>Barber Assistant: <b className="text-zinc-900 font-black">{selectedBarber?.name || 'Any Expert'}</b></span>
                      <span>Total Time: <b className="text-zinc-900 font-black">{totalDuration} mins</b></span>
                    </div>
                  </div>

                  {/* Step Action Controls */}
                  <div className="flex justify-between pt-6 border-t border-zinc-200">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 font-bold text-xs uppercase px-5 py-3 rounded-xl transition-colors cursor-pointer"
                      id="back-step-btn-2"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl transition-all shadow-md transform hover:scale-[1.01] cursor-pointer"
                      id="submit-booking-action"
                    >
                      Confirm Booking & Gain Pass
                    </button>
                  </div>

                </div>
              )}

            </form>
          </div>

          {/* Current Booking Cart / Live Active Reservation States */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live Pricing Summary Block */}
            <div className="bg-white border border-zinc-200 shadow-sm rounded-2xl p-6 text-left" id="booking-planner-cart">
              <h3 className="text-sm font-extrabold text-zinc-900 mb-4 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-100 pb-3">
                <ShoppingBag className="w-4 h-4 text-amber-700" />
                <span>Session Planner Summary</span>
              </h3>

              {selectedServices.length > 0 ? (
                <div className="space-y-4">
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                    {selectedServices.map((serv) => (
                      <div key={serv.id} className="flex justify-between text-xs font-semibold py-1 border-b border-dashed border-zinc-100" id={`cart-item-${serv.id}`}>
                        <span className="text-zinc-650 pr-2">{serv.name}</span>
                        <span className="text-zinc-900 shrink-0">PKR {serv.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-zinc-200 pt-3">
                    <div className="flex justify-between text-xs text-zinc-500 font-bold">
                      <span>Full Grooming Duration</span>
                      <span>approx. {totalDuration} min</span>
                    </div>
                    {selectedBarberId && (
                      <div className="flex justify-between text-xs text-zinc-500 font-bold">
                        <span>Assigned Barber</span>
                        <span>{selectedBarber?.name.split(' ')[0]}</span>
                      </div>
                    )}
                    {appointmentDate && (
                      <div className="flex justify-between text-xs text-zinc-500 font-bold">
                        <span>Selected Session Date</span>
                        <span>{appointmentDate}</span>
                      </div>
                    )}
                    {appointmentTime && (
                      <div className="flex justify-between text-xs text-zinc-500 font-bold">
                        <span>Styling Slot</span>
                        <span>{appointmentTime}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between text-base pt-3 border-t border-zinc-200 font-black text-zinc-900">
                      <span>Total Invoice</span>
                      <span className="text-amber-800">PKR {totalPrice}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center" id="planner-empty-state">
                  <span className="block text-2xl mb-2">💈</span>
                  <p className="text-zinc-400 text-xs font-extrabold uppercase">Planner is empty</p>
                  <p className="text-zinc-400 text-[11px] mt-1 font-medium">Add some services below to start customizing your session invoice.</p>
                </div>
              )}
            </div>

            {/* Active Bookings Drawer from LocalStorage */}
            <div className="bg-zinc-900 text-white rounded-2xl p-6 text-left border border-zinc-800 shadow-sm" id="active-schedules-card">
              <h3 className="text-xs font-extrabold text-amber-400 mb-4 uppercase tracking-widest flex items-center gap-1.5 border-b border-zinc-800 pb-3">
                <CalendarCheck className="w-4 h-4" />
                <span>Your Active Bookings</span>
              </h3>

              {activeBookings.length > 0 ? (
                <div className="space-y-4 max-h-60 overflow-y-auto pr-1" id="active-bookings-list">
                  {activeBookings.map((b) => {
                    const servicesList = SERVICES.filter(s => b.serviceIds.includes(s.id));
                    const barb = BARBERS.find(ba => ba.id === b.barberId);
                    return (
                      <div key={b.id} className="p-3 bg-zinc-800/40 border border-zinc-800 rounded-lg text-xs" id={`active-booking-item-${b.id}`}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-extrabold text-amber-300">{b.id}</span>
                          <span className="bg-amber-700/20 text-amber-300 text-[9px] px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider">Confirmed</span>
                        </div>
                        <div className="space-y-1 text-zinc-300">
                          <p className="font-bold text-zinc-100">{b.customerName}</p>
                          <p className="text-[10px] text-zinc-400">{servicesList.map(s => s.name).join(', ')}</p>
                          <p className="text-[11px] font-bold text-amber-404 flex items-center gap-1 mt-1">
                            <Clock className="w-3.5 h-3.5 text-amber-500" />
                            <span>{b.date} • {b.timeSlot} ({barb?.name.split(' ')[0]})</span>
                          </p>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-800 text-[10px]">
                          <span className="font-bold text-zinc-400">Total: PKR {b.totalPrice}</span>
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-red-400 hover:text-red-300 font-extrabold flex items-center gap-0.5 cursor-pointer focus:outline-none"
                            id={`cancel-booking-${b.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Cancel</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-6 text-center text-zinc-500 text-xs" id="active-bookings-empty-state">
                  <p className="font-medium">No previous reservations found in your local browser history.</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Appointment Confirmation Success Receipt Modal */}
      <AnimatePresence>
        {showSuccessModal && currentReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" id="booking-success-modal">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white max-w-md w-full rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 text-left"
            >
              {/* Header card state */}
              <div className="bg-zinc-900 p-6 text-white text-center relative">
                <div className="w-12 h-12 bg-amber-500 text-zinc-950 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                  <Star className="w-6 h-6 fill-zinc-950 text-zinc-950" />
                </div>
                <h3 className="text-xl font-bold font-serif mb-1 leading-none">Appointment Confirmed!</h3>
                <p className="text-zinc-400 text-xs">We look forward to styling you at Airport Road, Quetta</p>
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-black tracking-widest text-amber-400 bg-amber-450/10 px-2 py-0.5 rounded-md uppercase">Live Pass</span>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="p-6 space-y-4 bg-stone-50/50" id="receipt-body">
                
                <div className="flex justify-between border-b border-zinc-200 pb-3 text-xs">
                  <div>
                    <span className="block text-zinc-400">Pass Number</span>
                    <span className="block font-black text-zinc-900 text-base mt-0.5">{currentReceipt.id}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-zinc-400">Styling Date & Time</span>
                    <span className="block font-bold text-zinc-900 mt-1">{currentReceipt.date} • {currentReceipt.timeSlot}</span>
                  </div>
                </div>

                <div className="space-y-2" id="receipt-details">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500 font-semibold">Customer Name:</span>
                    <span className="font-extrabold text-zinc-900">{currentReceipt.customerName}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500 font-semibold">Contact Mobile:</span>
                    <span className="font-extrabold text-zinc-900">{currentReceipt.customerPhone}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500 font-semibold">Specialist Stylist:</span>
                    <span className="font-extrabold text-zinc-900">
                      {BARBERS.find(b => b.id === currentReceipt.barberId)?.name || 'Heritage Expert'}
                    </span>
                  </div>
                  
                  <div className="border-t border-zinc-200 pt-3">
                    <span className="block text-[10px] uppercase font-black tracking-wider text-zinc-400 mb-1">Booked Treatments</span>
                    <div className="space-y-1">
                      {SERVICES.filter(s => currentReceipt.serviceIds.includes(s.id)).map(s => (
                        <div key={s.id} className="flex justify-between text-xs font-semibold">
                          <span className="text-zinc-650">• {s.name}</span>
                          <span className="text-zinc-900">PKR {s.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between border-t border-zinc-200 pt-4 text-base font-black text-zinc-900">
                    <span>Total Due (At Counter):</span>
                    <span className="text-amber-800 font-extrabold">PKR {currentReceipt.totalPrice}</span>
                  </div>
                </div>

                {/* Friendly tips */}
                <div className="p-3 bg-amber-50/50 border border-amber-500/10 rounded-lg text-[11px] text-stone-500 font-medium">
                  💡 Please arrive <b>10 minutes early</b>. Show this dynamic on-screen confirmation receipt code <b>{currentReceipt.id}</b> to your styling barber at full check-in.
                </div>
              </div>

              {/* Receipt Footer controls */}
              <div className="p-4 bg-zinc-900 flex justify-between gap-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black text-center text-xs uppercase py-3 rounded-lg shadow-sm transition-colors cursor-pointer"
                  id="receipt-done-btn"
                >
                  Done, Go Back
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
