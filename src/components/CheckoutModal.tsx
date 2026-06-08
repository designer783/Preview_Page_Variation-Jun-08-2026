import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Lock, CreditCard, Shield, Sparkles, Download, ArrowRight, X } from 'lucide-react';
import { PricingPackage, VehicleData } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: PricingPackage;
  vehicle: VehicleData;
  windowStickerSelected: boolean;
  onPaymentSuccess: () => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  selectedPackage,
  vehicle,
  windowStickerSelected,
  onPaymentSuccess
}: CheckoutModalProps) {
  const [email, setEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setFeedbackMsg('Please enter a valid email.');
      return;
    }
    if (cardNumber.length < 12) {
      setFeedbackMsg('Please enter a valid card number.');
      return;
    }
    setFeedbackMsg('');
    setIsSubmitting(true);

    // Simulate payment process
    setTimeout(() => {
      setIsSubmitting(false);
      onPaymentSuccess();
    }, 1500);
  };

  const calculatedTotal = (selectedPackage.totalPay + (windowStickerSelected ? 9.99 : 0)).toFixed(2);

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="checkout-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg overflow-hidden bg-white shadow-2xl rounded-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 text-white bg-blue-900">
              <button
                onClick={onClose}
                className="absolute text-white/80 hover:text-white top-4 right-4 focus:outline-none transition-colors"
                id="close-checkout"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500 text-white mb-2">
                <Shield className="w-3.5 h-3.5 mr-1" /> Secure Checkout (TLS 1.3)
              </span>
              <h3 className="text-xl font-bold font-display">Complete Your Reservation</h3>
              <p className="text-sm opacity-90 mt-0.5">Instant activation of records for {vehicle.year} {vehicle.make} {vehicle.model}</p>
            </div>

            <div className="p-6">
              {/* Package Summary */}
              <div className="p-3 mb-5 border rounded-lg bg-gray-50 border-gray-100">
                <div className="flex justify-between text-sm font-medium text-gray-900">
                  <span>Selected Package: <strong>{selectedPackage.name}</strong></span>
                  <span>${selectedPackage.totalPay.toFixed(2)}</span>
                </div>
                {windowStickerSelected && (
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>+ High-Res Window Sticker Addon</span>
                    <span>$9.99</span>
                  </div>
                )}
                <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between font-bold text-gray-900 text-base">
                  <span>Total Due Today:</span>
                  <span className="text-blue-900">${calculatedTotal}</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handlePay} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 uppercase tracking-widest mb-1">
                    Receipt Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-950 focus:outline-none focus:border-blue-700 transition-colors"
                  />
                  <p className="text-[11px] text-gray-400 mt-1">Your detailed PDF report and receipt will be emailed instantly here.</p>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-medium text-gray-700 uppercase tracking-widest mb-0.5">
                    Payment Card
                  </label>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg divide-y divide-gray-100 overflow-hidden">
                    <div className="flex items-center px-3.5 py-2.5">
                      <CreditCard className="w-4 h-4 text-gray-400 mr-2.5" />
                      <input
                        type="text"
                        required
                        placeholder="4242 •••• •••• 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-transparent text-sm text-gray-950 focus:outline-none placeholder-gray-400"
                        maxLength={19}
                      />
                    </div>
                    <div className="flex divide-x divide-gray-100">
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-1/2 px-3.5 py-2.5 bg-transparent text-sm text-gray-950 focus:outline-none placeholder-gray-400"
                        maxLength={5}
                      />
                      <input
                        type="text"
                        required
                        placeholder="CVC"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        className="w-1/2 px-3.5 py-2.5 bg-transparent text-sm text-gray-950 focus:outline-none placeholder-gray-400"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>

                {feedbackMsg && (
                  <div className="p-3 text-xs text-red-700 bg-red-50 border border-red-100 rounded-lg">
                    {feedbackMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="pay-submit-btn"
                  className="w-full py-3 px-4 font-bold rounded-lg text-center bg-amber-500 hover:bg-amber-600 text-slate-950 hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-1">
                      <svg className="animate-spin h-4 w-4 text-slate-950" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Securing Transaction...
                    </span>
                  ) : (
                    <>
                      <span>Unlock Records Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-gray-400 border-t border-gray-100 pt-3">
                <span className="flex items-center gap-0.5"><Lock className="w-3 h-3 text-emerald-600" /> AES-256 Encrypted</span>
                <span>•</span>
                <span className="flex items-center gap-0.5"><Sparkles className="w-3 h-3 text-amber-500" /> 100% Satisfaction Guranteed</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
