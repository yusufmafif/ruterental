export const FLEET = [
  {
    id: 'brio-rs',
    name: 'Honda Brio RS',
    year: 2025,
    category: 'City Car',
    tagline: 'Lincah di jalan kota Tasikmalaya, parkir mudah di area sempit.',
    image: '/assets/brio-rs.jpg',
    seats: 5,
    transmission: 'CVT Matic',
    fuel: 'Bensin · 1:19 km/L',
    fuelShort: 'Bensin',
    luggage: '258 L',
    engine: '1.2L i-VTEC 90 PS',
    plateType: 'Ganjil / Genap (Tersedia Keduanya)',
    dailyRate: 420000,
    driverRate: 250000,
    statusText: '3 Unit Siap',
    statusTone: 'available',
    highlights: [
      'Apple CarPlay & Android Auto (kabel)',
      'Kamera mundur + sensor parkir',
      'Kabin bebas asap rokok & wangi netral',
      'Saldo awal E-Toll Rp 50.000 tersedia'
    ]
  },
  {
    id: 'innova-zenix',
    name: 'Toyota Innova Zenix Hybrid',
    year: 2025,
    category: 'MPV',
    tagline: 'Kabin lega untuk tim kerja atau keluarga ke Bandung & Garut.',
    image: '/assets/innova-zenix.jpg',
    seats: 7,
    transmission: 'e-CVT Hybrid',
    fuel: 'Hybrid · 1:21 km/L',
    fuelShort: 'Hybrid',
    luggage: '380 L',
    engine: '2.0L TNGA Hybrid 186 PS',
    plateType: 'Bebas Pilih Tanggal (2 Unit)',
    dailyRate: 850000,
    driverRate: 250000,
    statusText: '2 Unit Siap',
    statusTone: 'available',
    highlights: [
      'Captain seat baris kedua + legroom lega',
      'Toyota Safety Sense & adaptive cruise control',
      'Konsumsi BBM sangat irit untuk tol luar kota',
      'USB-C charging di tiap baris kursi'
    ]
  },
  {
    id: 'civic-rs',
    name: 'Honda Civic RS Turbo',
    year: 2024,
    category: 'Sedan',
    tagline: 'Handling presisi dan tampilan rapi untuk pertemuan klien.',
    image: '/assets/civic-rs.jpg',
    seats: 5,
    transmission: 'CVT Paddle Shift',
    fuel: 'Bensin Turbo · 1:14 km/L',
    fuelShort: 'Turbo',
    luggage: '497 L',
    engine: '1.5L VTEC Turbo 178 PS',
    plateType: 'Pelat Genap · Siap Rute Bandung',
    dailyRate: 950000,
    driverRate: 250000,
    statusText: 'Sisa 1 Unit',
    statusTone: 'limited',
    highlights: [
      'Honda Sensing lengkap + LaneWatch',
      'Bagasi sedan luas untuk 3 koper besar',
      'Audio BOSE 12-speaker bawaan pabrik',
      'Smart Keyless Entry + Remote Engine Start'
    ]
  },
  {
    id: 'jimny-5door',
    name: 'Suzuki Jimny 5-Door',
    year: 2025,
    category: 'SUV',
    tagline: 'Karakter ikonik 4x4 dengan akses pintu belakang praktis.',
    image: '/assets/jimny-5door.jpg',
    seats: 4,
    transmission: '4-Speed AT 4x4',
    fuel: 'Bensin · 1:12 km/L',
    fuelShort: '4x4 Bensin',
    luggage: '211 L',
    engine: '1.5L K15B AllGrip Pro',
    plateType: 'Pelat Ganjil · Tasikmalaya',
    dailyRate: 1100000,
    driverRate: 250000,
    statusText: 'Sisa 1 Unit',
    statusTone: 'limited',
    highlights: [
      'Penggerak AllGrip Pro 4WD asli',
      'Head unit 9-inch Wireless CarPlay',
      'Ground clearance 210 mm siap jalur semi-offroad',
      'Roof rack opsional gratis atas permintaan'
    ]
  },
  {
    id: 'pajero-dakar',
    name: 'Mitsubishi Pajero Sport Dakar',
    year: 2024,
    category: 'SUV',
    tagline: 'Torsi diesel bertenaga untuk perjalanan antar kota & medan berat.',
    image: '/assets/pajero-dakar.jpg',
    seats: 7,
    transmission: '8-Speed AT',
    fuel: 'Diesel · 1:13 km/L',
    fuelShort: 'Diesel',
    luggage: '502 L',
    engine: '2.4L MIVEC Turbo Diesel 181 PS',
    plateType: 'Pelat Genap · Tasikmalaya',
    dailyRate: 1150000,
    driverRate: 250000,
    statusText: '2 Unit Siap',
    statusTone: 'available',
    highlights: [
      'Sunroof elektrik + dual-zone climate control',
      'Kamera 360° & blind spot warning',
      'Suspensi nyaman untuk jalan tol & perbukitan',
      'Wajib Pertadex / Shell V-Power Diesel'
    ]
  },
  {
    id: 'ioniq-5',
    name: 'Hyundai Ioniq 5 Signature',
    year: 2025,
    category: 'EV',
    tagline: 'Hening, akselerasi instan, dan irit untuk rute Bandung.',
    image: '/assets/ioniq-5.jpg',
    seats: 5,
    transmission: 'Single-Speed EV',
    fuel: 'Listrik · Jarak 481 km',
    fuelShort: 'Listrik 481km',
    luggage: '527 L',
    engine: '72.6 kWh Long Range · 217 PS',
    plateType: 'Pelat Biru · Bebas Gage',
    dailyRate: 1350000,
    driverRate: 250000,
    statusText: '2 Unit Siap',
    statusTone: 'available',
    highlights: [
      'Pelat biru resmi, bebas ganjil-genap Bandung',
      'Diserahkan baterai min. 90% + kabel portable charger',
      'Fitur V2L (colokan listrik 220V di kabin)',
      'Kabin datar super senyap dengan Relaxation Seat'
    ]
  }
];

export const LOCATION_FEES = {
  'Garasi Tasikmalaya (Gratis)': 0,
  'Antar Kota Tasikmalaya (+Rp 50rb)': 50000,
  'Antar Garut (+Rp 75rb)': 75000,
  'Antar Bandung (+Rp 150rb)': 150000
};

export const ALL_RISK_PER_DAY = 75000;

export const CATEGORIES = [
  { key: 'all', label: 'Semua' },
  { key: 'City Car', label: 'City Car' },
  { key: 'MPV', label: 'MPV' },
  { key: 'Sedan', label: 'Sedan' },
  { key: 'SUV', label: 'SUV' },
  { key: 'EV', label: 'Listrik (EV)' }
];

export const ICONS = {
  seat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/></svg>',
  fuel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3 10h12M19 7l2 2v9a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-6h-2"/></svg>'
};
