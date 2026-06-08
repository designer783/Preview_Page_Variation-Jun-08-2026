import { VehicleData, RecordCheckItem } from './types';

export const VEHICLES_DATABASE: VehicleData[] = [
  {
    vin: '1GC4YME71LF142009',
    year: 2020,
    make: 'Chevrolet',
    model: 'Silverado 2500HD Custom',
    logoUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=128', // Placeholder for car visual, or we can use elegant styling
    specs: {
      trim: 'Custom',
      engineCapacity: 'V8, 6.6L',
      engine: 'L8T - SIDI, VVT, CAST IRON',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      driveType: '4WD',
      doors: '4',
      bodyType: '4 Door Cab; Crew',
      manufacturer: 'General Motors Corporation',
      standardSeating: '6'
    },
    preview: {
      seller: 'Auction',
      imagesCount: 10,
      saleRecordsCount: 3,
      lastListedPrice: '$275',
      exteriorColor: 'Grey',
      primaryDamage: 'Front End'
    },
    checks: [
      { key: 'sales', label: 'Sales History', status: 'alert', recordCount: '3 Records Found', description: 'Previous listed for sale online at multiple auto dealer network platforms.' },
      { key: 'auction', label: 'Auction Records', status: 'alert', recordCount: '2 Auction Events', description: 'Vehicle was processed through wholesale dealer salvage or clean title auctions.' },
      { key: 'odometer', label: 'Odometer Checks', status: 'warning', recordCount: '4 Readings Logged', description: 'Regular mileage reporting checks to safeguard against rollback alterations.' },
      { key: 'damage', label: 'Damage Records', status: 'alert', recordCount: '1 Collision Logged', description: 'Substantial primary grey exterior front end damage reported previously.' },
      { key: 'title', label: 'Title Brand Check', status: 'secure', recordCount: 'Clean Title Check', description: 'No salvage, junk, flood, fire, lemons or rebuilt titles reported in US registry.' },
      { key: 'theft', label: 'Theft Records', status: 'secure', recordCount: 'No Active Theft', description: 'Crosschecked with police records and national databases for active search.' },
      { key: 'lien', label: 'Lien/Loan Records', status: 'warning', recordCount: '1 active lien record', description: 'Active lien checked on file from commercial retail credit provider.' },
      { key: 'msrp', label: 'Original MSRP Specs', status: 'secure', recordCount: 'Available Specs', description: 'Original delivery sticker and specification list details logged in report.' }
    ],
    marketValues: [
      { category: 'Outstanding', privatePartyPrice: '$31,913', dealerRetailPrice: '$35,278', description: 'Excellent condition with no visual or mechanical defects and minor wear.' },
      { category: 'Clean', privatePartyPrice: '$29,450', dealerRetailPrice: '$32,600', description: 'Good visual appeal, standard tire wear, well maintained with clean records.' },
      { category: 'Average', privatePartyPrice: '$27,100', dealerRetailPrice: '$30,050', description: 'Moderate wear and tear, small dents or cosmetic scratches, solid engine.' },
      { category: 'Rough', privatePartyPrice: '$23,900', dealerRetailPrice: '$26,500', description: 'Substantial cosmetic damage, high mileage, needs mechanical service.' }
    ]
  },
  {
    vin: '1FA6P8CF8H5134982',
    year: 2021,
    make: 'Ford',
    model: 'Mustang GT Premium',
    specs: {
      trim: 'GT Premium',
      engineCapacity: 'V8, 5.0L',
      engine: 'Ti-VCT V8 Coyote Engine',
      fuelType: 'Gasoline',
      transmission: '6-Speed Manual',
      driveType: 'RWD',
      doors: '2',
      bodyType: 'Fastback Coupe',
      manufacturer: 'Ford Motor Company',
      standardSeating: '4'
    },
    preview: {
      seller: 'Private Seller',
      imagesCount: 24,
      saleRecordsCount: 1,
      lastListedPrice: '$38,900',
      exteriorColor: 'Shadow Black',
      primaryDamage: 'None Reported'
    },
    checks: [
      { key: 'sales', label: 'Sales History', status: 'secure', recordCount: '1 Record Found', description: 'Offered via high-grade online enthusiast forum. Clean private transfer.' },
      { key: 'auction', label: 'Auction Records', status: 'secure', recordCount: 'No Auction Records', description: 'Never listed through wholesale, salvage, or dealer insurance auctions.' },
      { key: 'odometer', label: 'Odometer Checks', status: 'secure', recordCount: '12 Readings Verified', description: 'Regular dealership servicing logs indicate consistent upward linear mileage.' },
      { key: 'damage', label: 'Damage Records', status: 'secure', recordCount: 'No Damage Found', description: 'No history of insurance claims, major mechanical repairs, or auto frame repairs.' },
      { key: 'title', label: 'Title Brand Check', status: 'secure', recordCount: 'Clean Title Brand', description: 'Active state records certify clean, unencumbered operating registration.' },
      { key: 'theft', label: 'Theft Records', status: 'secure', recordCount: 'No Theft Records', description: 'Never reported stolen, no current state or international police system holds.' },
      { key: 'lien', label: 'Lien/Loan Records', status: 'secure', recordCount: 'Title is Clear', description: 'No active lienholders, ready for instantaneous title transfer upon sale.' },
      { key: 'msrp', label: 'Original MSRP Specs', status: 'secure', recordCount: 'Original Window Sticker', description: 'Factory package info and full pricing build options cataloged.' }
    ],
    marketValues: [
      { category: 'Outstanding', privatePartyPrice: '$41,200', dealerRetailPrice: '$43,500', description: 'Immaculate exterior and interior, performance upgrades installed professionally.' },
      { category: 'Clean', privatePartyPrice: '$38,900', dealerRetailPrice: '$41,100', description: 'Standard high tier GT trim, pristine metallic paint, minimal wear.' },
      { category: 'Average', privatePartyPrice: '$36,400', dealerRetailPrice: '$38,500', description: 'Light bolster wear, standard rock chips on highway front bumper.' },
      { category: 'Rough', privatePartyPrice: '$32,100', dealerRetailPrice: '$34,300', description: 'Substantial track wear, modified ECU, structural components need inspection.' }
    ]
  },
  {
    vin: '5YJ3E1EB3KF546291',
    year: 2019,
    make: 'Tesla',
    model: 'Model 3 Long Range',
    specs: {
      trim: 'Long Range Dual Motor',
      engineCapacity: 'Electric (Dual)',
      engine: '346 hp Permanent Magnet AC Motor',
      fuelType: 'Electric',
      transmission: '1-Speed Automatic',
      driveType: 'AWD',
      doors: '4',
      bodyType: '4 Door Sedan',
      manufacturer: 'Tesla, Inc.',
      standardSeating: '5'
    },
    preview: {
      seller: 'Tesla Off-Lease',
      imagesCount: 15,
      saleRecordsCount: 2,
      lastListedPrice: '$24,500',
      exteriorColor: 'Pearl White Multi-Coat',
      primaryDamage: 'Rear bumper scrape'
    },
    checks: [
      { key: 'sales', label: 'Sales History', status: 'secure', recordCount: '2 Records Found', description: 'Previously returned from high-standard personal corporate lease program.' },
      { key: 'auction', label: 'Auction Records', status: 'warning', recordCount: '1 Auction Listing', description: 'Sorted and sold through digital closed-loop manufacturer dealer auction.' },
      { key: 'odometer', label: 'Odometer Checks', status: 'secure', recordCount: 'Odometer Validated', description: 'EV battery management and software logs corroborate accurate system miles.' },
      { key: 'damage', label: 'Damage Records', status: 'secure', recordCount: 'No Frame Damage', description: 'Minor low-speed rear cosmetic bumper guard contact, professionally detailed.' },
      { key: 'title', label: 'Title Brand Check', status: 'secure', recordCount: 'Clean DMV Record', description: 'Standard DMV certificate is active with zero negative registration flags.' },
      { key: 'theft', label: 'Theft Records', status: 'secure', recordCount: 'Secured/Active Check', description: 'PIN-to-Drive checked, clear safety status with nationwide law directories.' },
      { key: 'lien', label: 'Lien/Loan Records', status: 'secure', recordCount: 'No Active Liens', description: 'Lease fully bought out, clear certificate of title ready for prospective buyer.' },
      { key: 'msrp', label: 'Original MSRP Specs', status: 'secure', recordCount: 'Premium Package Logged', description: 'Original Autopilot hardware configuration details stored.' }
    ],
    marketValues: [
      { category: 'Outstanding', privatePartyPrice: '$26,800', dealerRetailPrice: '$28,950', description: 'Full self-driving computer upgraded, pristine battery health with >94% capacity retention.' },
      { category: 'Clean', privatePartyPrice: '$24,500', dealerRetailPrice: '$26,400', description: 'Clean cabin upholstery, standard cosmetic wheel rash, latest software updates.' },
      { category: 'Average', privatePartyPrice: '$22,300', dealerRetailPrice: '$24,100', description: 'Slight dual charging port flap cosmetic wear, average battery capacity index.' },
      { category: 'Rough', privatePartyPrice: '$18,900', dealerRetailPrice: '$20,500', description: 'Severely degraded battery pack or major structural damage history, salvageable.' }
    ]
  }
];

export const MOCK_PACKAGES = [
  {
    id: 'pkg-5',
    name: '5 Reports',
    pricePerReport: 12.00,
    totalPay: 59.99,
    originalPay: 99.95,
    billingText: '/ Report',
    badge: 'Most Popular',
    discountBadge: 'Save 40%',
    savePercent: 40,
    highlightColor: 'bg-blue-900/10 border-blue-600',
    features: ['5 Full Vehicle Checks', 'Valid for 1 full year', 'Instant download pdf access']
  },
  {
    id: 'pkg-2',
    name: '2 Reports',
    pricePerReport: 15.00,
    totalPay: 29.99,
    originalPay: 39.98,
    billingText: '/ Report',
    discountBadge: 'Save 25%',
    savePercent: 25,
    features: ['2 Full Vehicle Checks', 'Valid for 6 months', 'Instant download pdf access']
  },
  {
    id: 'pkg-1',
    name: '1 Report',
    pricePerReport: 19.99,
    totalPay: 19.99,
    billingText: '/ Report',
    badge: 'Standard Selection',
    discountBadge: '56% Cheaper Than Carfax',
    savePercent: 56, // cheaper comp
    features: ['1 Single Vehicle Check', 'Valid for 60 days', 'Instant download pdf access'],
    highlightColor: 'bg-[#FFEB3B]/10 border-[#FFD54F]' // visually notable on image
  },
  {
    id: 'pkg-unlimited',
    name: 'Unlimited VIN Check',
    pricePerReport: 29.99,
    totalPay: 29.99,
    billingText: '/ month',
    badge: 'Best Value',
    features: ['Unlimited Vehicle VIN lookups', 'Daily auto alerts for car lots', 'Active salvage watch list monitor'],
    extraBonusText: '+2 Sticker Credits For Free'
  }
];

// Helper to generate dynamic randomized high-quality mock data for any typed VIN
export function generateMockVehicle(vin: string): VehicleData {
  const cleanVin = vin.toUpperCase().trim();
  
  // Hash characters to consistently generate the same data for the same VIN
  let hash = 0;
  for (let i = 0; i < cleanVin.length; i++) {
    hash = cleanVin.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  const makes = ['Chevrolet', 'Ford', 'Toyota', 'Honda', 'Jeep', 'GMC', 'Dodge', 'BMW', 'Mercedes-Benz', 'Audi', 'Nissan'];
  const models: Record<string, string[]> = {
    'Chevrolet': ['Silverado 1500', 'Tahoe', 'Camaro', 'Malibu', 'Equinox'],
    'Ford': ['F-150', 'Explorer', 'Mustang', 'Bronco', 'Escape'],
    'Toyota': ['RAV4', 'Camry', 'Tacoma', 'Highlander', 'Tundra'],
    'Honda': ['Civic', 'Accord', 'CR-V', 'Pilot', 'Odyssey'],
    'Jeep': ['Grand Cherokee', 'Wrangler', 'Gladiator', 'Cherokee'],
    'GMC': ['Sierra 1500', 'Yukon', 'Acadia', 'Terrain'],
    'Dodge': ['Ram 1500', 'Charger', 'Challenger', 'Durango'],
    'BMW': ['3-Series', '5-Series', 'X5', 'M3', 'X3'],
    'Mercedes-Benz': ['C-Class', 'E-Class', 'GLE-Class', 'C63 AMG'],
    'Audi': ['A4', 'A6', 'Q5', 'Q7', 'S5'],
    'Nissan': ['Altima', 'Rogue', 'Titan', '370Z', 'Pathfinder']
  };

  const selectedMake = makes[hash % makes.length];
  const makeModels = models[selectedMake] || ['Sedan', 'SUV', 'Pickup'];
  const selectedModel = makeModels[hash % makeModels.length];
  const year = 2015 + (hash % 10); // 2015 to 2024
  
  const trims = ['Premium', 'Sports Trim', 'Limited Edition', 'Sport', 'Touring', 'Base', 'Pro', 'XLT', 'SE'];
  const selectedTrim = trims[hash % trims.length];

  const transmissionTypes = ['Automatic', '6-Speed Manual', 'Continuously Variable (CVT)', 'Dual-Clutch 8-Speed'];
  const fuelTypes = ['Gasoline', 'Diesel', 'Hybrid', 'Electric'];
  const driveTypes = ['AWD', 'FWD', 'RWD', '4WD'];

  const engineTypes = [
    '2.0L 4-Cylinder Turbo',
    '3.5L Dynamic V6 DOHC',
    '5.0L Ti-VCT Coyote V8',
    'Dual-Motor Permanent Magnet Electric',
    '2.5L Atkinson Cycle Hybrid'
  ];

  const bodyTypes = ['4-Door Sedan', '5-Door SUV', 'Crew Cab Pickup', '2-Door Coupe', 'Hatchback'];
  const damages = ['None Reported', 'Rear Cosmetic Contact', 'Minor Paint Scraping', 'Left Fender Crease', 'Moderate Right Door Side-Swipe'];
  const sellers = ['Auto Auction Network', 'Certified Brand Dealer', 'Pre-Owned Car Depot', 'Original Lease Buyback', 'Private Citizen Representative'];
  
  const priceBase = 15000 + (hash % 35000);
  const formattedPrice = `$${priceBase.toLocaleString()}`;

  // Custom detailed specs
  const specs = {
    trim: selectedTrim,
    engineCapacity: hash % 2 === 0 ? 'V6, 3.5L' : '2.0L Self-Turbo',
    engine: engineTypes[hash % engineTypes.length],
    fuelType: fuelTypes[hash % fuelTypes.length],
    transmission: transmissionTypes[hash % transmissionTypes.length],
    driveType: driveTypes[hash % driveTypes.length],
    doors: hash % 3 === 0 ? '2' : '4',
    bodyType: bodyTypes[hash % bodyTypes.length],
    manufacturer: `${selectedMake} Motor Assembly Industries`,
    standardSeating: hash % 3 === 0 ? '5' : '4'
  };

  const hasAlert = hash % 2 === 0;

  const checks: RecordCheckItem[] = [
    { key: 'sales', label: 'Sales History', status: 'secure', recordCount: '2 Records Found', description: 'Previously registered in state clean title databases.' },
    { key: 'auction', label: 'Auction Records', status: 'secure', recordCount: '0 Logs Found', description: 'No insurance claims actions or salvage auctions detected.' },
    { key: 'odometer', label: 'Odometer Checks', status: 'secure', recordCount: 'Verified Odometer', description: 'Linear sequential mileage reporting verified across standard registries.' },
    { key: 'damage', label: 'Damage Records', status: hasAlert ? 'alert' : 'secure', recordCount: hasAlert ? '1 Claim Registered' : 'Clean History', description: hasAlert ? 'Minor contact damage reported on file.' : 'No major accident claims reported.' },
    { key: 'title', label: 'Title Brand Check', status: 'secure', recordCount: 'Clean Status', description: 'DMV title records show no branded titles like salvage or flood.' },
    { key: 'theft', label: 'Theft Records', status: 'secure', recordCount: 'No Records Found', description: 'Not reported stolen or lost in national criminal databases.' },
    { key: 'lien', label: 'Lien/Loan Records', status: hasAlert ? 'warning' : 'secure', recordCount: hasAlert ? '1 Active Lien' : 'Title Clear', description: hasAlert ? 'Commercial financing lien active.' : 'No finance liens detected on title.' },
    { key: 'msrp', label: 'Original MSRP Specs', status: 'secure', recordCount: 'MSRP Logged', description: 'Original MSRP specs and trim parameters stored properly.' }
  ];

  return {
    vin: cleanVin,
    year,
    make: selectedMake,
    model: `${selectedModel} ${selectedTrim}`,
    specs,
    preview: {
      seller: sellers[hash % sellers.length],
      imagesCount: 6 + (hash % 20),
      saleRecordsCount: 1 + (hash % 4),
      lastListedPrice: `$${(200 + (hash % 150)).toString()}`,
      exteriorColor: ['Midnight Black', 'Metallic Silver', 'Arctic White', 'Deep Crimson', 'Steel Gray', 'Sonic Blue'][hash % 6],
      primaryDamage: damages[hash % damages.length]
    },
    checks,
    marketValues: [
      { category: 'Outstanding', privatePartyPrice: `$${Math.round(priceBase * 1.15).toLocaleString()}`, dealerRetailPrice: `$${Math.round(priceBase * 1.25).toLocaleString()}`, description: 'Flawless condition, zero scratch, pristine engine sound.' },
      { category: 'Clean', privatePartyPrice: formattedPrice, dealerRetailPrice: `$${Math.round(priceBase * 1.1).toLocaleString()}`, description: 'No issues, regular maintenance record.' },
      { category: 'Average', privatePartyPrice: `$${Math.round(priceBase * 0.9).toLocaleString()}`, dealerRetailPrice: `$${Math.round(priceBase * 0.98).toLocaleString()}`, description: 'Standard commuting cosmetic wear, perfect drive.' },
      { category: 'Rough', privatePartyPrice: `$${Math.round(priceBase * 0.75).toLocaleString()}`, dealerRetailPrice: `$${Math.round(priceBase * 0.82).toLocaleString()}`, description: 'Minor frame damage or high mileage wear.' }
    ]
  };
}
