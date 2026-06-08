import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, 
  MapPin, Check, Plus, Star, StarHalf, MessageSquare, 
  Search, ShieldAlert, BadgeInfo, FileText, ChevronDown, 
  Info, ExternalLink, RefreshCw, Car
} from 'lucide-react';

import { VEHICLES_DATABASE, MOCK_PACKAGES, generateMockVehicle } from './vehiclesData';
import { PricingPackage, VehicleData } from './types';
import { CheckoutModal } from './components/CheckoutModal';
import { ReportView } from './components/ReportView';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  const [vinQuery, setVinQuery] = useState('');
  const [currentVehicle, setCurrentVehicle] = useState<VehicleData>(VEHICLES_DATABASE[0]);
  const [selectedPackage, setSelectedPackage] = useState<PricingPackage>(MOCK_PACKAGES[2]); // Default 1 Report card
  const [windowStickerSelected, setWindowStickerSelected] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [reportUnlocked, setReportUnlocked] = useState(false);
  const [customVinError, setCustomVinError] = useState('');
  const [showFloatingCta, setShowFloatingCta] = useState(true);

  // 10-second simulated streaming loading state for Sale Snapshot
  const [salesLoading, setSalesLoading] = useState(true);
  const [salesCountdown, setSalesCountdown] = useState(10);

  // 10-second simulated streaming loading state for Market Value
  const [marketValueLoading, setMarketValueLoading] = useState(true);
  const [marketValueCountdown, setMarketValueCountdown] = useState(10);

  useEffect(() => {
    setSalesLoading(true);
    setSalesCountdown(10);
    setMarketValueLoading(true);
    setMarketValueCountdown(10);

    const interval = setInterval(() => {
      setSalesCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setSalesLoading(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const mvInterval = setInterval(() => {
      setMarketValueCountdown(prev => {
        if (prev <= 1) {
          clearInterval(mvInterval);
          setMarketValueLoading(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(mvInterval);
    };
  }, [currentVehicle.vin]);

  // Track intersection of pricing section to hide floating CTA on mobile
  useEffect(() => {
    const target = document.getElementById('pricing-packages-container');
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the packages container is intersecting inside the viewport, hide the floating bottom bar
        setShowFloatingCta(!entry.isIntersecting);
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [currentVehicle]);

  // Handle VIN search
  const handleVinSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vinQuery.trim()) return;

    const trimmed = vinQuery.trim().toUpperCase();
    
    // Simple 17-char requirement check
    if (trimmed.length < 5) {
      setCustomVinError('Please enter a longer test phrase or full 17-char VIN.');
      return;
    }

    setCustomVinError('');
    // Look up in database or dynamically generate one
    const found = VEHICLES_DATABASE.find(v => v.vin.toUpperCase() === trimmed);
    if (found) {
      setCurrentVehicle(found);
    } else {
      const generated = generateMockVehicle(trimmed);
      setCurrentVehicle(generated);
    }
  };

  const handleQuickSelect = (v: VehicleData) => {
    setCurrentVehicle(v);
    setVinQuery(v.vin);
    setCustomVinError('');
  };

  const handlePaymentSuccess = () => {
    setCheckoutOpen(false);
    setReportUnlocked(true);
  };

  // If reports are unlocked after payment checkout, show the comprehensive premium report!
  if (reportUnlocked) {
    return (
      <div className="min-h-screen bg-gray-50 text-slate-900 font-sans antialiased">
        <ReportView 
          vehicle={currentVehicle} 
          onBackToPreview={() => {
            setReportUnlocked(false);
            setWindowStickerSelected(false);
          }} 
        />
        <ChatWidget currentVehicle={currentVehicle} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 text-slate-950 font-sans antialiased flex flex-col uppercase-none pb-24 xl:pb-0">
      {/* Main Split Layout */}
      <div className="flex-1 max-w-[1550px] mx-auto w-full grid grid-cols-1 xl:grid-cols-12 overflow-hidden shadow-sm">
        
        {/* LEFT COLUMN: Vehicle Specifications & History Logs (8 cols) */}
        <main className="xl:col-span-8 bg-white p-4 sm:p-7 md:p-9 space-y-7 overflow-y-auto">
          
          {/* 1. Green Success Banner */}
          <div className="flex items-center gap-2 bg-[#E8F5E9] text-[#2E7D32] px-4 py-3 rounded-lg border border-[#C8E6C9] font-sans text-sm font-semibold shadow-2xs">
            <span className="w-5 h-5 rounded-full bg-[#2E7D32] text-white flex items-center justify-center text-[10px] shrink-0 font-extrabold font-mono">
              ✓
            </span>
            <span>Success! We found detailed information for VIN#</span>
            <span className="font-mono bg-white/65 px-1.5 py-0.5 rounded text-xs select-all text-[#1B5E20] font-bold">
              {currentVehicle.vin}
            </span>
          </div>

          {/* 2. Brand & Title Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 pb-5 gap-4">
            <div className="flex items-center gap-3">
              {/* Custom SVG Chevy Bow-tie placeholder or generic car layout */}
              <div className="p-3 bg-slate-50 border border-gray-150 rounded-xl">
                {currentVehicle.make === 'Chevrolet' ? (
                  <div className="w-9 h-9 flex items-center justify-center relative">
                    {/* Minimal Chevy Bowtie Icon */}
                    <div className="w-8 h-2.5 bg-[#d4af37] absolute transform -skew-x-12"></div>
                    <div className="w-4 h-6 bg-[#d4af37] absolute transform rotate-12 -translate-y-0.5"></div>
                  </div>
                ) : (
                  <Car className="w-8 h-8 text-neutral-600" />
                )}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight font-display">
                  {currentVehicle.year} {currentVehicle.make} {currentVehicle.model}
                </h1>
              </div>
            </div>
            

          </div>

          {/* 3. Specifications Tech Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 font-sans text-sm">
            {[
              { label: 'Trim', val: currentVehicle.specs.trim, isAccent: true },
              { label: 'Engine', val: currentVehicle.specs.engine, isAccent: true },
              { label: 'Fuel Type', val: currentVehicle.specs.fuelType, isAccent: true },
              { label: 'Transmission', val: currentVehicle.specs.transmission, isAccent: true },
              { label: 'Drive Type', val: currentVehicle.specs.driveType, isAccent: true },
              { label: 'Body Type', val: currentVehicle.specs.bodyType }
            ].map((sp, idx) => (
              <div key={idx} className="border-b border-gray-50 pb-3 flex flex-col justify-between">
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest font-sans">
                  {sp.label}
                </span>
                <span className={`text-xs md:text-sm font-bold mt-0.5 leading-snug whitespace-nowrap overflow-hidden text-ellipsis ${sp.isAccent ? 'text-blue-900' : 'text-neutral-700'}`}>
                  {sp.val}
                </span>
              </div>
            ))}
          </div>

          {/* 4. Side-by-Side Content Container: Sale Snapshot & Estimated Market Value */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-2">
            
            {/* Left Box: Sale Snapshot (Simulated Loading State transitioning to fully loaded details) */}
            {salesLoading ? (
              <div className="bg-[#EBF3FC] border border-[#D0E3F9] rounded-xl overflow-hidden shadow-2xs flex flex-col justify-center items-center p-8 min-h-[240px] text-center space-y-4">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-ping"></div>
                  <div className="p-3.5 bg-blue-600 rounded-full text-white shadow-md relative z-10">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  </div>
                </div>
                <div className="space-y-1.5 max-w-xs">
                  <p className="text-xs font-bold text-blue-950 font-sans flex items-center justify-center gap-1.5">
                    <span className="text-[#2E7D32] font-extrabold text-sm font-sans">✔</span> Searching for Sales/ Auction records...
                  </p>
                  <p className="text-[10px] text-blue-600 font-semibold font-mono tracking-wider animate-pulse uppercase">
                    Streaming secure database logs... ({salesCountdown}s)
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-[#EBF3FC] border border-[#D0E3F9] rounded-xl overflow-hidden shadow-2xs flex flex-col justify-between">
                <div className="flex flex-col">
                  {/* Mock photo of black car with elegant look */}
                  <div className="w-full h-48 bg-slate-900 overflow-hidden relative border-b border-[#D0E3F9] shadow-inner shrink-0 flex items-center justify-center">
                    <img 
                      src="/src/assets/images/chevrolet_silverado_1780916223951.png" 
                      alt="Vehicle View"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent text-[9px] flex items-end p-2.5 justify-center font-bold text-slate-100 tracking-wider">
                      RECON SCAN • HISTORIC AUCTION FILE PHOTO
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-[11px] sm:text-xs font-semibold text-blue-950 leading-relaxed font-sans">
                      Previously listed for sale online. Unlock full report for historic files and photos.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[9px] text-emerald-700 font-mono font-bold">
                      <span>✔ Scans Verified</span>
                      <span>•</span>
                      <span>✔ Dealer Logs</span>
                    </div>
                  </div>
                </div>

                {/* Sub-specs values inside the warning block */}
                <div className="grid grid-cols-2 border-t border-[#D0E3F9] bg-[#F2F7FD] text-xs">
                  {[
                    { label: 'Seller:', val: currentVehicle.preview.seller },
                    { label: 'Images Count:', val: currentVehicle.preview.imagesCount },
                    { label: 'Sale Records:', val: currentVehicle.preview.saleRecordsCount },
                    { label: 'Last Listed:', val: currentVehicle.preview.lastListedPrice },
                    { label: 'Exterior Color:', val: currentVehicle.preview.exteriorColor },
                    { label: 'Primary Damage:', val: currentVehicle.preview.primaryDamage, color: 'text-amber-700 font-extrabold' }
                  ].map((sub, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2.5 flex flex-row justify-between items-center px-3 border-[#D0E3F9] ${
                        idx % 2 === 0 ? 'border-r' : ''
                      } ${
                        idx < 4 ? 'border-b' : ''
                      }`}
                    >
                      <span className="text-[10px] font-bold text-blue-900/70 font-sans">{sub.label}</span>
                      <span className={`text-[11px] font-extrabold font-mono ${sub.color || 'text-slate-800'} truncate max-w-[110px]`}>
                        {sub.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Right Box: Estimated Pre-Owned Market Value (Simulated 20s Loading State transitioning to values table) */}
            <div className="space-y-3 flex flex-col h-full">
              <div>
                <h3 className="text-base font-bold font-display text-neutral-950 tracking-tight">
                  Estimated Pre-Owned Market Value
                </h3>
                <p className="text-xs text-neutral-450 font-medium leading-relaxed">
                  Calculated indices based on current state-level vehicle exchanges.
                </p>
              </div>

              {marketValueLoading ? (
                <div className="bg-[#FAF9F6] border border-gray-250 rounded-xl overflow-hidden shadow-2xs flex flex-col justify-center items-center p-8 text-center space-y-4 bg-white/50 flex-1 min-h-[300px]">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-12 h-12 bg-neutral-300/30 rounded-full animate-ping"></div>
                    <div className="p-3 bg-neutral-600 rounded-full text-white shadow-md relative z-10">
                      <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                    </div>
                  </div>
                  <div className="space-y-1.5 max-w-xs">
                    <p className="text-xs font-bold text-neutral-800 font-sans flex items-center justify-center gap-1.5">
                      <span className="text-[#2E7D32] font-extrabold text-sm font-sans">✔</span> Searching records for market values...
                    </p>
                    <p className="text-[10px] text-neutral-500 font-semibold font-mono tracking-wider animate-pulse uppercase">
                      Computing state retail aggregates... ({marketValueCountdown}s)
                    </p>
                  </div>
                </div>
              ) : (
                /* List Table of Market Values */
                <div className="border border-gray-250 rounded-xl overflow-hidden divide-y divide-gray-150 bg-white flex-1 flex flex-col justify-stretch shadow-2xs">
                  {currentVehicle.marketValues.map((mv) => (
                    <div key={mv.category} className="px-4 py-3 sm:py-4 flex-1 flex justify-between items-center gap-2 hover:bg-neutral-50/30 transition-colors">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${
                            mv.category === 'Outstanding' ? 'bg-emerald-500' :
                            mv.category === 'Clean' ? 'bg-sky-500' :
                            mv.category === 'Average' ? 'bg-amber-500' : 'bg-rose-500'
                          }`} />
                          <h4 className="text-xs sm:text-sm font-bold text-neutral-900">{mv.category} Class</h4>
                        </div>
                        <p className="text-[10px] sm:text-xs text-neutral-400 font-medium leading-normal max-w-[180px] lg:max-w-[220px] truncate">{mv.description}</p>
                      </div>

                      <div className="flex gap-4 sm:gap-6 font-mono text-right shrink-0">
                        <div className="px-1">
                          <span className="text-[8px] sm:text-[9px] uppercase font-bold text-neutral-400 block tracking-wider font-sans">Private</span>
                          <strong className="text-xs sm:text-sm text-neutral-850 font-bold">{mv.privatePartyPrice}</strong>
                        </div>
                        <div className="px-2 border-l border-gray-150 font-semibold">
                          <span className="text-[8px] sm:text-[9px] uppercase font-bold text-neutral-400 block tracking-wider font-sans">Dealer</span>
                          <strong className="text-xs sm:text-sm text-blue-950 font-extrabold">{mv.dealerRetailPrice}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* 5. Historical Database Health Checks separate below in 3x3 formation */}
          <div className="border-t border-gray-150 pt-7 space-y-5">
            <div>
              <h3 className="text-base font-bold font-display text-neutral-900 tracking-tight">
                Historical Database Health Checks
              </h3>
              <p className="text-xs text-neutral-400 font-medium">
                Verified security check records scanned across US master and county registers.
              </p>
            </div>

            {/* 3x3 formation: grid-cols-1 on mobile, sm:grid-cols-2, md:grid-cols-3 on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {currentVehicle.checks.map((item) => (
                <div 
                  key={item.key} 
                  className="p-3 border border-dashed border-gray-250 rounded-xl flex items-center justify-between hover:bg-neutral-50/50 transition-colors bg-white/50"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    {item.status === 'alert' || item.status === 'warning' ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    )}
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-neutral-800 truncate" title={item.label}>{item.label}</span>
                      <span className="text-[10px] text-neutral-400 font-semibold font-mono truncate">
                        🔒 {item.recordCount}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="text-[10px] font-bold text-blue-900 bg-blue-50/80 hover:bg-blue-900 hover:text-white border border-blue-900/20 hover:border-blue-900 transition-all px-2.5 py-1 rounded uppercase font-mono shrink-0 cursor-pointer shadow-3xs"
                  >
                    Reveal
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Bottom Review & Trust signals moved to right side for balance */}
        </main>

        {/* RIGHT COLUMN: Royal Blue Checkout Package Selector (4 cols) */}
        <aside className="xl:col-span-4 bg-blue-900 text-white p-5 sm:p-7 md:p-8 flex flex-col justify-between space-y-7 shadow-2xl relative border-l border-blue-800">
          
          <div className="space-y-5">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-extrabold tracking-tight font-display text-white">
                Unlock the History
              </h2>
              <p className="text-xs text-blue-200 font-medium mt-1">
                Choose the pricing package that fits your vehicle analysis schedule.
              </p>
            </div>

            {/* Pricing Options Stack - Opened Up & Clean Row Layout */}
            <div className="space-y-3.5" id="pricing-packages-container">
              {MOCK_PACKAGES.map((pkg) => {
                const isSelected = selectedPackage.id === pkg.id;
                
                let cardStyle = "bg-white/5 border-white/10 hover:bg-white/12";
                if (isSelected) {
                  cardStyle = "bg-[#FFEB3B]/10 border-[#FFEB3B] ring-1 ring-[#FFEB3B]";
                }
                
                if (pkg.id === 'pkg-1') {
                  if (isSelected) {
                    cardStyle = "bg-[#FFEB3B] border-[#FFEB3B] text-slate-950 p-4";
                  } else {
                    cardStyle = "bg-transparent border-[#FFEB3B]/40 text-white hover:bg-white/5 p-4";
                  }
                }

                const fontColorClass = (pkg.id === 'pkg-1' && isSelected) ? 'text-slate-950' : 'text-white';
                const textColorSub = (pkg.id === 'pkg-1' && isSelected) ? 'text-slate-800' : 'text-blue-200';

                return (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-4 border rounded-xl transition-all cursor-pointer relative overflow-hidden flex items-center justify-between gap-3 ${cardStyle} shadow-xs select-none group`}
                  >
                    {/* Left Column: Radio details & info badges */}
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected 
                          ? (pkg.id === 'pkg-1' ? 'border-slate-950 text-slate-950' : 'border-amber-400 text-amber-400')
                          : 'border-white/30'
                      }`}>
                        {isSelected && <div className={`w-2.5 h-2.5 rounded-full ${pkg.id === 'pkg-1' ? 'bg-slate-950' : 'bg-amber-400'}`} />}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className={`text-xs sm:text-sm font-bold tracking-tight font-display uppercase ${fontColorClass}`}>
                            {pkg.name}
                          </h4>
                          {pkg.badge && (
                            <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 ${
                              pkg.badge === 'Most Popular' ? 'bg-amber-400 text-slate-950' : 
                              pkg.badge === 'Best Value' ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-white'
                            }`}>
                              {pkg.badge}
                            </span>
                          )}
                        </div>

                        {pkg.extraBonusText && (
                          <div>
                            <span className="inline-block text-[8px] font-extrabold uppercase bg-red-600 text-white px-1.5 py-0.5 rounded-xs tracking-wider">
                              {pkg.extraBonusText}
                            </span>
                          </div>
                        )}
                        
                        <div className={`text-[10px] font-semibold ${textColorSub}`}>
                          Pay total: <strong className="font-mono font-extrabold">${pkg.totalPay}</strong>
                          {pkg.originalPay && (
                            <span className="line-through ml-2 opacity-75 font-mono text-[9px]">${pkg.originalPay}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Pricing terms */}
                    <div className="text-right shrink-0 space-y-1">
                      <div className="flex items-baseline justify-end gap-0.5">
                        <strong className={`text-base font-extrabold font-mono tracking-tight ${fontColorClass}`}>
                          ${pkg.pricePerReport.toFixed(2)}
                        </strong>
                        <span className={`text-[9px] font-semibold uppercase ${textColorSub}`}>
                          {pkg.billingText.replace('/', '')}
                        </span>
                      </div>
                      {pkg.discountBadge && (
                        <div className="flex justify-end">
                          <span className="font-extrabold uppercase bg-red-600 text-white text-[8px] px-1.5 py-0.5 rounded-xs tracking-wide">
                            {pkg.discountBadge}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Window Sticker Upsell check option directly under 2x2 grid */}
            <div 
              onClick={() => setWindowStickerSelected(!windowStickerSelected)}
              className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex items-center justify-between font-sans ${
                windowStickerSelected 
                  ? 'bg-emerald-500/10 border-emerald-500 ring-1 ring-emerald-500' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                  windowStickerSelected ? 'border-emerald-400 bg-emerald-500 text-white' : 'border-white/30'
                }`}>
                  {windowStickerSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-white flex items-center gap-1">
                    Save 50%! Factory Window Sticker
                  </h4>
                  <p className="text-[9px] text-blue-200 font-semibold mt-0.5 font-mono">
                    Original Specs • <span className="line-through text-blue-300">$19.99</span> <strong className="text-white font-mono">$9.99</strong>
                  </p>
                </div>
              </div>
              <span className="text-[7.5px] font-extrabold bg-red-500 text-white px-1.5 py-0.5 rounded uppercase tracking-wide shrink-0">
                -50%
              </span>
            </div>

            {/* Access Record Action Button directly under Window Sticker */}
            <div className="space-y-3 pt-1">
              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3.5 text-center block rounded-xl text-slate-950 font-extrabold text-xs tracking-wider uppercase bg-amber-400 hover:bg-amber-300 transition-all font-display shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                id="cta-access-records-btn"
              >
                Access Records Now
              </button>

              <p className="text-[9px] text-blue-200/70 leading-relaxed text-center font-medium max-w-sm mx-auto">
                By selecting "Access Records Now", you confirm you read and agree to our 
                <span className="underline hover:text-white cursor-pointer ml-1">Terms</span> and 
                <span className="underline hover:text-white cursor-pointer ml-1">Privacy</span>.
              </p>
            </div>
          </div>

          {/* Bottom Trust badges & Reviews for perfect column balance */}
          <div className="space-y-4 pt-5 border-t border-blue-800">
            {/* Trust Badges as Modern Streamlined Badges of uniform size */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '1.2M+ Served', icon: '✔' },
                { label: 'Instant PDF', icon: '⚡' },
                { label: 'SSL Secured', icon: '🔒' },
                { label: '50 States Hub', icon: '🏛' }
              ].map((tr, idx) => (
                <span 
                  key={idx} 
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-full text-[9px] font-bold text-blue-100 tracking-wide uppercase font-sans transition-colors cursor-default shadow-3xs select-none w-full"
                >
                  <span className="text-emerald-400 font-extrabold text-[10px] leading-none shrink-0">{tr.icon}</span>
                  <span className="truncate">{tr.label}</span>
                </span>
              ))}
            </div>

            {/* Testimonial Block */}
            <div className="p-3.5 bg-white/5 border border-white/15 rounded-xl relative">
              <span className="absolute -top-3 left-4 text-3xl text-white/10 font-serif font-bold">“</span>
              <p className="text-[11px] text-blue-100 italic leading-relaxed font-semibold">
                "They did a fabulous job. Once I entered the VIN number my report was in my inbox. The next day I had a follow-up call. Very customer-oriented. A pristine service!"
              </p>
              <div className="mt-2 text-[10px] pt-1.5 border-t border-white/5 text-blue-200 flex items-center justify-between">
                <span className="font-bold">— Brian Striemer, Buyer</span>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="bg-[#4CAF50] text-white px-1 py-0.5 rounded-[3px] text-[8px] font-extrabold">★★★★★</span>
                  <span className="text-[9px] text-green-400 font-bold">5.0 / 5</span>
                </div>
              </div>
            </div>

            {/* Star Rating Trustpilot summary */}
            <div className="flex items-center gap-2 justify-center pt-1" id="trustscore-summary">
              <span className="text-[10px] font-semibold text-blue-200">Trustscore <strong>4.8 / 5</strong></span>
              <div className="flex text-emerald-400 shrink-0">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-emerald-400 text-emerald-400 shrink-0" />)}
              </div>
              <span className="text-[10px] font-bold text-white font-display">Trustpilot Verified</span>
            </div>
          </div>

        </aside>

      </div>

      {/* 8. Chat widget representative */}
      <ChatWidget currentVehicle={currentVehicle} />

      {/* Floating Bottom CTA Navigation for Mobile Version only */}
      <div className={`xl:hidden fixed bottom-5 left-4 right-4 z-40 max-w-sm mx-auto transition-all duration-350 ease-in-out transform ${showFloatingCta && !reportUnlocked ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 translate-y-10 scale-90 pointer-events-none'}`}>
        <button
          onClick={() => {
            const el = document.getElementById('pricing-packages-container');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }}
          className="w-full py-3.5 px-6 rounded-full text-slate-950 font-extrabold text-sm tracking-wider uppercase bg-amber-400 hover:bg-amber-300 transition-all font-display shadow-[0_8px_30px_rgb(0,0,0,0.35)] cursor-pointer active:scale-95 flex items-center justify-center gap-2 border-2 border-slate-900"
        >
          Access Records Now <span className="text-base font-sans leading-none shrink-0 font-extrabold">↓</span>
        </button>
      </div>

      {/* 9. Checkout secure payment dialog modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        selectedPackage={selectedPackage}
        vehicle={currentVehicle}
        windowStickerSelected={windowStickerSelected}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
