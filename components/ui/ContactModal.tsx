'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CheckCircle2, Mail, Phone, MessageSquare } from 'lucide-react';
import { featuredAgent } from '@/data/agents';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyName?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  propertyName
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Prefill message based on context
  useEffect(() => {
    if (isOpen) {
      if (propertyName) {
        setMessage(`Hola Rommel, estoy interesado en obtener más información sobre "${propertyName}". Por favor, hazme saber cuándo estás disponible para una consulta.`);
      } else {
        setMessage("Hola Rommel, me gustaría programar una consulta de asesoría inmobiliaria. Por favor, contáctame con más información.");
      }
      setIsSuccess(false);
      setValidationError('');
    }
  }, [isOpen, propertyName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim()) {
      setValidationError('Por favor, ingresa tu nombre completo.');
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    if (!message.trim()) {
      setValidationError('Por favor, escribe tu mensaje.');
      return;
    }

    setIsSubmitting(true);

    // Simulate premium API call request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form states
      setName('');
      setEmail('');
      setPhone('');
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Glassmorphic Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white border border-border-gray shadow-2xl rounded-[32px] w-full max-w-md overflow-hidden font-sans z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-5 right-5 text-secondary-text hover:text-black p-1.5 rounded-full hover:bg-hover-gray transition-all cursor-pointer focus:outline-none z-20"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Dynamic Success View */}
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-8 text-center flex flex-col items-center justify-center min-h-[420px]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white mb-6"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-black mb-3">
                    Mensaje Enviado
                  </h3>
                  <p className="text-secondary-text text-xs leading-relaxed max-w-sm mb-8 font-medium">
                    ¡Gracias! Tu consulta ha sido enviada con éxito. <strong>{featuredAgent.name}</strong> se pondrá en contacto contigo a la brevedad para dar seguimiento a tu solicitud.
                  </p>
                  <button
                    onClick={onClose}
                    type="button"
                    className="bg-black text-white hover:bg-black/90 py-3 px-8 rounded-xl text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer focus:outline-none"
                  >
                    Listo
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 md:p-8"
                >
                  {/* Title Header */}
                  <div className="mb-6">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-secondary-text font-bold block mb-1">
                      Consulta Directa
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-black leading-tight">
                      Contactar a Rommel Gutiérrez
                    </h3>
                  </div>

                  {/* Quick Advisor Info Row */}
                  <div className="flex items-center gap-4 bg-hover-gray border border-border-gray/50 p-4 rounded-[20px] mb-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-border-gray">
                      <Image
                        src={featuredAgent.photo}
                        alt={featuredAgent.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left font-sans">
                      <span className="text-xs font-bold text-black block mb-0.5">{featuredAgent.name}</span>
                      <span className="text-[9px] uppercase tracking-wider text-secondary-text font-semibold block mb-1">Asesor Inmobiliario</span>
                      <div className="flex gap-3 text-[10px] text-black font-semibold mt-1">
                        <span className="flex items-center gap-1"><Phone size={10} className="text-secondary-text" /> {featuredAgent.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Form fields */}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                    <div>
                      <label htmlFor="fullname" className="text-[10px] uppercase tracking-wider text-secondary-text font-bold block mb-1.5 ml-1">
                        Nombre Completo *
                      </label>
                      <input
                        id="fullname"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Juan Pérez"
                        className="w-full bg-white border border-border-gray rounded-xl px-4 py-3 text-xs font-medium text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="text-[10px] uppercase tracking-wider text-secondary-text font-bold block mb-1.5 ml-1">
                          Correo Electrónico *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="juanperez@ejemplo.com"
                          className="w-full bg-white border border-border-gray rounded-xl px-4 py-3 text-xs font-medium text-black focus:outline-none focus:border-black transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="text-[10px] uppercase tracking-wider text-secondary-text font-bold block mb-1.5 ml-1">
                          Número de Teléfono
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+505 0000 0000"
                          className="w-full bg-white border border-border-gray rounded-xl px-4 py-3 text-xs font-medium text-black focus:outline-none focus:border-black transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="text-[10px] uppercase tracking-wider text-secondary-text font-bold block mb-1.5 ml-1">
                        Mensaje *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-border-gray rounded-xl px-4 py-3 text-xs font-medium text-black focus:outline-none focus:border-black transition-colors resize-none leading-relaxed"
                      />
                    </div>

                    {validationError && (
                      <p className="text-red-500 text-[10px] font-semibold tracking-wider uppercase ml-1">
                        {validationError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-black text-white hover:bg-black/90 disabled:bg-black/80 py-3.5 px-6 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer focus:outline-none flex items-center justify-center gap-2 mt-2 select-none"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={13} className="animate-spin shrink-0" />
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare size={13} className="shrink-0" />
                          <span>Enviar consulta</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
