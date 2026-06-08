import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, AlertTriangle, ShieldCheck, MapPin, 
  Download, RefreshCw, ChevronRight, CornerDownRight, 
  TrendingUp, Calendar, ArrowLeft, Fuel, Gauge, Award, 
  Hammer, FileText, Check, Settings
} from 'lucide-react';
import { VehicleData } from '../types';

interface ReportViewProps {
  vehicle: VehicleData;
  onBackToPreview: () => void;
}

export function ReportView({ vehicle, onBackToPreview }: ReportViewProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'specifications' | 'damages'>('overview');

  // Realistic generated owner timeline
  const timelineEvents = [
    { year: 2020, event: 'Vehicle Manufactured', location: 'Detroit, MI', type: 'info', details: 'Assembled by General Motors Corporation, passed primary multi-stage QA check.' },
    { year: 2020, event: 'First Title Issued', location: 'Gary, IN', type: 'check', details: 'Issued to commercial fleet dealer for leasing purposes, clear clean title registered.' },
    { year: 2021, event: 'Maintenance service recorded', location: 'Indianapolis, IN', type: 'check', details: 'Scheduled engine oil and oil filter replaced. Tire status checked and balanced.' },
    { year: 2022, event: 'Minor Accident Event Logged', location: 'Hammond, IN', type: 'alert', details: 'Front-end collision with another vehicle. Airbags did not deploy. Vehicle active and drivable.' },
    { year: 2023, event: 'Odometer Checkpoint', location: 'Chicago, IL', type: 'check', details: '34,120 miles logged during emissions compliance and annual safety renewal inspection.' },
    { year: 2024, event: 'Listed at Dealer Auto Auction', location: 'Chicago, IL', type: 'warning', details: 'Listed under wholesale dealer auto auction chain with visual exterior front end disclosures.' }
  ];

  const recallRecords = [
    { campaign: 'N202315840', date: 'Oct 23, 2021', component: 'Seat Belts Tensioner', status: 'Remedy Available', description: 'Front seatbelt pretensioners may deploy with excessive force, potentially causing plastic debris hazards.' },
    { campaign: 'N212351231', date: 'Jan 15, 2022', component: 'Tire Pressure Monitoring System (TPMS)', status: 'Completed', description: 'Incorrect electronic thresholds programmed causing early warnings in sub-zero climates.' }
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8" id="premium-unlocked-report">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-slate-900 text-white rounded-2xl gap-4 shadow-xl border border-slate-800">
        <div>
          <span className="text-emerald-400 text-xs font-semibold tracking-wider uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            ✓ Report Unlocked Successfully
          </span>
          <h2 className="text-xl font-bold font-display mt-2 sm:text-2xl">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h2>
          <p className="text-sm text-slate-400 font-mono mt-0.5">Report ID: WR-{vehicle.vin.substring(0, 8)} • Verified DMV Registry Data</p>
        </div>
        <div className="flex gap-2.5 w-full sm:w-auto">
          <button
            onClick={onBackToPreview}
            className="flex-1 sm:flex-initial py-2.5 px-4 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 hover:bg-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            id="back-to-preview-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Packages
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 sm:flex-initial py-2.5 px-4 rounded-lg bg-[#FFEB3B] text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            id="download-pdf-btn"
          >
            <Download className="w-3.5 h-3.5" /> Download PDF Report
          </button>
        </div>
      </div>

      {/* Highlights Bento-Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-sky-50 text-sky-600 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Title Integrity</span>
            <span className="text-base font-bold text-gray-900">Certified Clean</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-yellow-50 text-yellow-600 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Damage Reports</span>
            <span className="text-base font-bold text-gray-900">1 Event Logged</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-xl">
            <Gauge className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block font-medium font-sans">Odometer Check</span>
            <span className="text-base font-bold text-gray-900">Consistent</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-rose-50 text-rose-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Prior Owners</span>
            <span className="text-base font-bold text-gray-900">2 Owners Listed</span>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-gray-100 gap-1.5">
        {(['overview', 'timeline', 'specifications', 'damages'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-semibold capitalize focus:outline-none transition-all relative border-b-2 ${
              activeTab === tab 
                ? 'text-blue-900 border-blue-900 font-bold' 
                : 'text-gray-500 border-transparent hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Active Tab Panel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 sm:p-8">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-lg font-bold font-display text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-900" /> Professional Summary
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  This report summarizes the history registry updates of the **{vehicle.year} {vehicle.make} {vehicle.model}** (VIN: `{vehicle.vin}`). 
                  Based on multiple integrated state registries, dealer exchange databases, auction catalogs, and DMV frameworks, we have tracked two separate fleet/private ownership leases, 
                  one minor roadside front-bumper accident update in Indiana, and regular systematic mileage updates with zero rollback abnormalities.
                </p>

                <div className="p-4 bg-yellow-50/50 border border-yellow-100 rounded-xl space-y-2.5">
                  <h4 className="text-sm font-bold text-amber-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" /> Active Alert Flag: Bumper Contact
                  </h4>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    A minor front-end contact event was registered in 2022. The structural integrity evaluation reports zero structural frame degradation and zero deployment of airbags. 
                    The vehicle remained fully operative and was subsequently processed via a standard wholesale dealer trade-in.
                  </p>
                </div>
              </div>

              {/* Sidebar Quick-Checks */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-900 font-display">Instant Integrity Checklist</h4>
                <div className="space-y-2.5">
                  {[
                    { label: 'Airbag Deployment', ok: true },
                    { label: 'Structural/Frame Damage', ok: true },
                    { label: 'Lemon-Law/Buyback Brand', ok: true },
                    { label: 'Flood or Water Damage', ok: true },
                    { label: 'Odometer Integrity Check', ok: true },
                    { label: 'Active Liens Detected', ok: false, warning: true },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-gray-50 border border-gray-100 rounded-lg">
                      <span className="text-gray-600 font-medium">{item.label}</span>
                      {item.ok ? (
                        <span className="text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-0.5">
                          ✔ Safe
                        </span>
                      ) : (
                        <span className={`font-semibold px-2 py-0.5 rounded flex items-center gap-0.5 ${item.warning ? 'text-amber-600 bg-amber-50' : 'text-rose-600 bg-rose-50'}`}>
                          ⚠ Caution
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety Recalls Grid */}
            <div className="border-t border-gray-100 pt-8 space-y-5">
              <h3 className="text-base font-bold text-gray-900 font-display">Safety Recalls Status ({recallRecords.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recallRecords.map((rc, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-xl space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="bg-red-50 text-red-700 border border-red-100 text-[11px] font-bold px-2 py-0.5 rounded-md">
                        Campaign #{rc.campaign}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">{rc.date}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900">{rc.component}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{rc.description}</p>
                    <div className="pt-2 flex items-center gap-1.5 text-xs">
                      <div className={`w-2 h-2 rounded-full ${rc.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                      <span className="font-semibold text-gray-700">{rc.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold font-display text-gray-900">Complete Historical Log Timeline</h3>
            <p className="text-sm text-gray-500">Chronological history log generated from multiple digital vehicle system reports and registration updates.</p>
            
            <div className="relative border-l-2 border-blue-100 pl-6 ml-4 space-y-8 py-2">
              {timelineEvents.map((ev, idx) => {
                let badgeStyle = 'bg-blue-500 text-white';
                if (ev.type === 'alert') badgeStyle = 'bg-rose-500 text-white';
                if (ev.type === 'warning') badgeStyle = 'bg-amber-500 text-slate-900';
                
                return (
                  <div key={idx} className="relative">
                    {/* Circle Node */}
                    <div className={`absolute -left-[32px] top-1.5 w-4 h-4 rounded-full border-4 border-white ${badgeStyle}`}></div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-md">{ev.year}</span>
                        <h4 className="text-sm font-bold text-gray-900">{ev.event}</h4>
                        <span className="text-xs text-gray-400 font-medium flex items-center gap-0.5 ml-auto">
                          <MapPin className="w-3 h-3 text-gray-400" /> {ev.location}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed mt-1 max-w-3xl">{ev.details}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SPECIFICATIONS */}
        {activeTab === 'specifications' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold font-display text-gray-900">Full Factory Build Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(vehicle.specs).map(([key, val]) => (
                <div key={key} className="p-3.5 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-sm font-semibold text-gray-800">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DAMAGES */}
        {activeTab === 'damages' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-gray-100 pb-5">
              <div>
                <h3 className="text-lg font-bold font-display text-gray-900">Collision & Damage Assessments</h3>
                <p className="text-sm text-gray-500">Full structural frame, panel, mechanics, and cosmetic integrity reports.</p>
              </div>
              <span className="bg-rose-50 border border-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-rose-600 animate-pulse" /> 1 Minor Alert Detected
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
              {/* Damage schematic or description */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold">1</div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Front Bumper Outer Dynamic Contact</h4>
                    <p className="text-xs text-gray-400">Date recorded: May 12, 2022</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">Reporting Agency</span>
                    <span className="text-slate-500 font-mono text-[11px]">IN State Highway Patrol</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">Severeness Quotient</span>
                    <span className="text-amber-600 font-bold">1.2 / 5 (Mild)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">Drivable Status</span>
                    <span className="text-emerald-600 font-bold">Drivable, No Tow Required</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 p-3 rounded-lg">
                  **Assessment Verdict:** Contact was localized entirely to primary grille, fascia, and outer gray trim panels. Radiator mounting frame and forward motor structures remained aligned within factory specifications. 
                  Completed professional post-accident paint detailing is noted under service inventory registry files.
                </p>
                
                <p className="text-xs font-semibold text-blue-900 flex items-center gap-1 cursor-pointer hover:underline">
                  <Download className="w-3.5 h-3.5" /> View original salvage registry documentation scan (PDF)
                </p>
              </div>

              {/* Graphical simulation of car overlay */}
              <div className="p-6 bg-slate-900 rounded-3xl flex flex-col justify-center items-center text-center relative overflow-hidden text-white min-h-[260px]">
                <div className="absolute top-3 left-3 bg-slate-800 text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded uppercase tracking-wider">
                  Damage Schema View
                </div>
                
                {/* Simulated minimal drawing of vehicle with highlight block */}
                <div className="w-56 h-28 border border-dashed border-slate-700 rounded-lg relative flex items-center justify-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest font-mono">VEHICLE TOP VIEW</span>
                  
                  {/* Highlighting front red box */}
                  <div className="absolute top-0 right-0 w-8 h-full bg-rose-500/20 border-l border-rose-500 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-rose-400 text-center uppercase tracking-widest rotate-90">FRONT</span>
                  </div>
                </div>
                
                <p className="text-xs text-slate-400 max-w-sm mt-5 leading-relaxed">
                  Red highlight area represents location of the logged bumper and grille contact. 100% of all other panels have clean structural readings.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
