const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. src/constants/assistanceTypes.js
write('src/constants/assistanceTypes.js', `
export const ASSISTANCE_CATEGORIES = [
  {
    id: 'tyre',
    title: 'Flat Tyre / Puncture',
    category: 'Tyre',
    icon: 'CircleDot',
    color: 'amber',
    estimatedCost: 350,
    description: 'Puncture repair, spare wheel replacement, tubeless plug or air inflation.',
    symptoms: ['Loss of pressure', 'Wheel wobble', 'Visual puncture', 'Valve stem leak'],
    safetyTips: 'Park on flat level ground, engage hazard lights and handbrake.'
  },
  {
    id: 'battery',
    title: 'Dead Battery / Jumpstart',
    category: 'Battery',
    icon: 'Zap',
    color: 'amber',
    estimatedCost: 400,
    description: 'Heavy duty jumpstart cables, battery voltage health test, terminal cleaning.',
    symptoms: ['Clicking sound on ignition', 'Dashboard lights dim', 'Zero crank', 'Corrosion on terminals'],
    safetyTips: 'Do not continuously crank engine; wait for technician with jump pack.'
  },
  {
    id: 'wont_start',
    title: "Vehicle Won't Start",
    category: "Won't Start",
    icon: 'AlertTriangle',
    color: 'emergency',
    estimatedCost: 500,
    description: 'Diagnostic check for starter motor, alternator, ignition coil or fuel pump fuse.',
    symptoms: ['Engine cranks but fails to ignite', 'Immobilizer key light blinking', 'Starter silence'],
    safetyTips: 'Switch off all AC and accessories to preserve auxiliary power.'
  },
  {
    id: 'engine',
    title: 'Engine Trouble',
    category: 'Engine',
    icon: 'Gauge',
    color: 'emergency',
    estimatedCost: 650,
    description: 'OBD-II scanner diagnosis, belt inspection, sensor fault analysis, oil pressure check.',
    symptoms: ['Check Engine Light on', 'Knocking / ticking sound', 'Sudden loss of power', 'Rough idling'],
    safetyTips: 'Pull over immediately if red oil pressure light illuminates.'
  },
  {
    id: 'overheating',
    title: 'Overheating / Coolant Leak',
    category: 'Overheating',
    icon: 'Flame',
    color: 'emergency',
    estimatedCost: 550,
    description: 'Radiator inspection, coolant top-up, fan motor check, hose clamp fastening.',
    symptoms: ['Steam from hood', 'Temperature gauge at max', 'Sweet smell in cabin', 'Puddle under engine'],
    safetyTips: 'NEVER open the radiator cap while the engine is hot. Serious scald risk.'
  },
  {
    id: 'fuel',
    title: 'Fuel Delivery / Wrong Fuel',
    category: 'Fuel',
    icon: 'Fuel',
    color: 'amber',
    estimatedCost: 450,
    description: 'Emergency 5L fuel delivery (Petrol/Diesel), fuel line bleeding, wrong fuel drain assistance.',
    symptoms: ['Engine stuttered and stalled', 'Empty fuel gauge', 'Contaminated fuel stutter'],
    safetyTips: 'Ensure vehicle is parked safely on the road shoulder away from traffic.'
  },
  {
    id: 'electrical',
    title: 'Electrical & Lighting',
    category: 'Electrical',
    icon: 'Cpu',
    color: 'telemetry',
    estimatedCost: 450,
    description: 'Fuse box diagnosis, wiring harness short check, headlight / indicator malfunction.',
    symptoms: ['Headlights dead on highway', 'Power windows stuck', 'Blown main fuse', 'Burning wire smell'],
    safetyTips: 'Disconnect battery terminal if you smell burning plastic/wires.'
  },
  {
    id: 'ev',
    title: 'EV Urgent Assistance',
    category: 'EV',
    icon: 'BatteryCharging',
    color: 'telemetry',
    estimatedCost: 600,
    description: 'Mobile EV boost charging, high-voltage interlock check, 12V auxiliary reset.',
    symptoms: ['Traction battery 0%', '12V auxiliary dead locking doors', 'Turtle mode limited power'],
    safetyTips: 'Do not attempt to touch orange high-voltage cables under any circumstance.'
  },
  {
    id: 'towing',
    title: 'Flatbed Towing',
    category: 'Towing',
    icon: 'Truck',
    color: 'amber',
    estimatedCost: 1200,
    description: 'Hydraulic flatbed or wheel-lift tow truck to nearest authorized workshop / dealership.',
    symptoms: ['Severe mechanical failure', 'Accident damage', 'Axle / suspension damage', 'Locked transmission'],
    safetyTips: 'Ensure towing hook location is accessible and stay clear of moving traffic.'
  },
  {
    id: 'unknown',
    title: "I'm not sure what's wrong",
    category: 'Other',
    icon: 'HelpCircle',
    color: 'slate',
    estimatedCost: 500,
    description: 'Multi-point on-site roadside inspection by a senior certified technician.',
    symptoms: ['Unusual noise', 'Vibration', 'Smoke or odor', 'Vehicle behaving erratically'],
    safetyTips: 'Stay inside the vehicle with seatbelt on if stopped on a high-speed expressway.'
  }
];

export const REQUEST_STATUS_LIST = [
  { key: 'REQUESTED', label: 'Requested', color: 'slate', step: 1 },
  { key: 'SEARCHING', label: 'Searching', color: 'amber', step: 2 },
  { key: 'PROVIDER_FOUND', label: 'Provider Found', color: 'amber', step: 3 },
  { key: 'ACCEPTED', label: 'Accepted', color: 'cyan', step: 4 },
  { key: 'TRAVELLING', label: 'Travelling', color: 'cyan', step: 5 },
  { key: 'ARRIVED', label: 'Arrived', color: 'emerald', step: 6 },
  { key: 'IN_SERVICE', label: 'Service Started', color: 'emerald', step: 7 },
  { key: 'COMPLETED', label: 'Completed', color: 'emerald', step: 8 },
  { key: 'CANCELLED', label: 'Cancelled', color: 'rose', step: 0 }
];
`);

// 2. src/constants/vehicleTypes.js
write('src/constants/vehicleTypes.js', `
export const VEHICLE_TYPES = [
  { id: 'hatchback', label: 'Hatchback', icon: 'Car' },
  { id: 'sedan', label: 'Sedan', icon: 'Car' },
  { id: 'suv', label: 'SUV / Crossover', icon: 'ShieldAlert' },
  { id: 'motorcycle', label: 'Motorcycle / Scooter', icon: 'Bike' },
  { id: 'ev', label: 'Electric Vehicle (EV)', icon: 'Zap' },
  { id: 'commercial', label: 'Commercial Van / Pickup', icon: 'Truck' }
];

export const FUEL_TYPES = [
  { id: 'PETROL', label: 'Petrol' },
  { id: 'DIESEL', label: 'Diesel' },
  { id: 'CNG', label: 'CNG / Hybrid' },
  { id: 'ELECTRIC', label: 'Electric (EV)' },
  { id: 'HYBRID', label: 'Strong Hybrid' }
];
`);

// 3. src/utils/formatters.js
write('src/utils/formatters.js', `
export function formatINR(amount) {
  if (amount === undefined || amount === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDistance(km) {
  if (!km && km !== 0) return '0.0 km';
  if (km < 1) {
    return \`\${Math.round(km * 1000)} m\`;
  }
  return \`\${Number(km).toFixed(1)} km\`;
}

export function formatETA(minutes) {
  if (!minutes && minutes !== 0) return 'Arriving soon';
  if (minutes < 1) return 'Arriving now';
  if (minutes > 60) {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return \`\${hrs} hr \${mins > 0 ? mins + ' min' : ''}\`;
  }
  return \`\${Math.round(minutes)} mins\`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function formatDateTime(dateString) {
  if (!dateString) return 'N/A';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function formatRegNumber(reg) {
  if (!reg) return '';
  return reg.toUpperCase().replace(/[^A-Z0-9]/g, ' ').trim();
}
`);

// 4. src/utils/validators.js
write('src/utils/validators.js', `
export function isValidEmail(email) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(email).toLowerCase());
}

export function isValidPhone(phone) {
  return /^[6-9]\\d{9}$/.test(String(phone).replace(/[^0-9]/g, ''));
}

export function isValidRegNumber(reg) {
  // Indian Vehicle Reg format: AP31AB1234 or DL01A1234 etc.
  const clean = String(reg).replace(/\\s+/g, '').toUpperCase();
  return clean.length >= 6 && clean.length <= 12;
}

export function parseApiErrors(error) {
  if (!error) return { general: 'An unexpected error occurred.' };
  if (error.response?.data) {
    const data = error.response.data;
    if (typeof data === 'string') return { general: data };
    if (data.detail) return { general: data.detail };
    if (data.error) return { general: data.error };
    // DRF field errors dictionary { email: ['Invalid'], password: [...] }
    const fieldErrors = {};
    for (const [key, val] of Object.entries(data)) {
      fieldErrors[key] = Array.isArray(val) ? val.join(' ') : String(val);
    }
    return fieldErrors;
  }
  if (error.message) {
    if (error.message.includes('Network Error')) {
      return { general: 'Unable to connect to Roadmate API. Check your network or verify the backend server is running.' };
    }
    return { general: error.message };
  }
  return { general: 'Request failed. Please try again.' };
}
`);

// 5. src/constants/mockData.js
write('src/constants/mockData.js', `
export const INITIAL_MOCK_USERS = [
  {
    id: 1,
    username: 'charan_commuter',
    email: 'charan@example.com',
    full_name: 'Charan Reddy',
    phone: '+91 98480 22338',
    role: 'COMMUTER',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    joined_at: '2025-09-12T10:00:00Z',
    emergency_contact: '+91 94401 55667',
    city: 'Visakhapatnam'
  },
  {
    id: 2,
    username: 'rajesh_mechanic',
    email: 'rajesh.mech@roadmate.in',
    full_name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    role: 'PROVIDER',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    joined_at: '2024-03-15T08:30:00Z',
    provider_type: 'ITI_GRADUATE', // or 'FIELD_TESTED'
    specialization: 'Automobile Mechanic & Electricals',
    experience_years: 7,
    rating: 4.9,
    total_reviews: 142,
    completed_jobs_count: 348,
    is_verified: true,
    verification_status: 'APPROVED',
    availability_status: 'AVAILABLE', // AVAILABLE, BUSY, OFFLINE
    coverage_radius_km: 35,
    skills: ['Battery Jumpstart', 'OBD-II Diagnosis', 'Tyre & Wheel', 'Engine Overhaul', 'Fuel Bleeding'],
    service_vehicle: 'Mahindra Bolero Mobile Workshop (AP 31 TV 4410)',
    current_lat: 17.7215,
    current_lng: 83.2985,
    city: 'Visakhapatnam - NH16 Corridor'
  },
  {
    id: 3,
    username: 'admin_elena',
    email: 'admin@roadmate.in',
    full_name: 'Elena Vance',
    phone: '+91 99000 11223',
    role: 'ADMIN',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    joined_at: '2023-01-01T00:00:00Z',
    department: 'Platform Operations & Fleet Safety'
  }
];

export const INITIAL_MOCK_VEHICLES = [
  {
    id: 1,
    user: 1,
    make: 'Hyundai',
    model: 'i20 Asta 1.2',
    year: 2022,
    registration_number: 'AP 31 CD 8421',
    vehicle_type: 'hatchback',
    fuel_type: 'PETROL',
    color: 'Titan Grey',
    is_primary: true
  },
  {
    id: 2,
    user: 1,
    make: 'Tata',
    model: 'Nexon EV Empowered',
    year: 2024,
    registration_number: 'AP 31 EL 5590',
    vehicle_type: 'ev',
    fuel_type: 'ELECTRIC',
    color: 'Intense Teal',
    is_primary: false
  },
  {
    id: 3,
    user: 1,
    make: 'Royal Enfield',
    model: 'Classic 350 Stealth',
    year: 2021,
    registration_number: 'AP 31 BM 9912',
    vehicle_type: 'motorcycle',
    fuel_type: 'PETROL',
    color: 'Stealth Black',
    is_primary: false
  }
];

export const INITIAL_MOCK_SERVICES = [
  { id: 1, name: 'Flat Tyre / Puncture Repair', category: 'Tyre', base_price: 350, estimated_duration_mins: 25 },
  { id: 2, name: 'Battery Jumpstart & Health Test', category: 'Battery', base_price: 400, estimated_duration_mins: 20 },
  { id: 3, name: "Vehicle Won't Start Diagnostic", category: "Won't Start", base_price: 500, estimated_duration_mins: 40 },
  { id: 4, name: 'Engine Trouble OBD Diagnostic', category: 'Engine', base_price: 650, estimated_duration_mins: 45 },
  { id: 5, name: 'Overheating & Coolant Top-up', category: 'Overheating', base_price: 550, estimated_duration_mins: 35 },
  { id: 6, name: 'Emergency Fuel Delivery (5L)', category: 'Fuel', base_price: 450, estimated_duration_mins: 30 },
  { id: 7, name: 'Electrical & Fuse Diagnostics', category: 'Electrical', base_price: 450, estimated_duration_mins: 30 },
  { id: 8, name: 'EV Urgent Mobile Boost & Reset', category: 'EV', base_price: 600, estimated_duration_mins: 35 },
  { id: 9, name: 'Hydraulic Flatbed Towing (0-15 km)', category: 'Towing', base_price: 1200, estimated_duration_mins: 60 },
  { id: 10, name: 'General Roadside Breakdown Inspection', category: 'Other', base_price: 500, estimated_duration_mins: 45 }
];

export const INITIAL_MOCK_PROVIDERS = [
  {
    id: 2,
    user_id: 2,
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    provider_type: 'ITI_GRADUATE',
    provider_type_display: 'ITI Certified Automobile Technician',
    experience_years: 7,
    rating: 4.9,
    reviews_count: 142,
    completed_jobs: 348,
    is_verified: true,
    verification_status: 'APPROVED',
    availability_status: 'AVAILABLE',
    distance_km: 4.2,
    eta_mins: 14,
    skills: ['Battery Jumpstart', 'OBD-II Scan', 'Tyre Service', 'Fuel Delivery', 'Engine Diagnostics'],
    service_vehicle: 'Mahindra Bolero Mobile Van (AP 31 TV 4410)',
    latitude: 17.7215,
    longitude: 83.2985,
    callout_fee: 400
  },
  {
    id: 4,
    user_id: 104,
    name: 'Vikram Singh',
    phone: '+91 98111 22334',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    provider_type: 'FIELD_TESTED',
    provider_type_display: 'Field-Tested Heavy Recovery Specialist',
    experience_years: 12,
    rating: 4.8,
    reviews_count: 98,
    completed_jobs: 215,
    is_verified: true,
    verification_status: 'APPROVED',
    availability_status: 'AVAILABLE',
    distance_km: 8.7,
    eta_mins: 22,
    skills: ['Flatbed Towing', 'Engine Recovery', 'Winch Pulling', 'Transmission Unlock'],
    service_vehicle: 'Tata 407 Hydraulic Flatbed (AP 31 TX 9021)',
    latitude: 17.7450,
    longitude: 83.2500,
    callout_fee: 650
  },
  {
    id: 5,
    user_id: 105,
    name: 'Anita Sharma',
    phone: '+91 97222 33445',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    provider_type: 'ITI_GRADUATE',
    provider_type_display: 'ITI Electrical & EV Diagnostics Specialist',
    experience_years: 5,
    rating: 4.95,
    reviews_count: 67,
    completed_jobs: 180,
    is_verified: true,
    verification_status: 'APPROVED',
    availability_status: 'BUSY',
    distance_km: 6.1,
    eta_mins: 18,
    skills: ['EV High Voltage Safety', '12V Auxiliary Systems', 'Alternator Diagnostics', 'OBD-II Telemetry'],
    service_vehicle: 'Tata Ace EV Mobile Van (AP 31 EV 1029)',
    latitude: 17.6950,
    longitude: 83.2200,
    callout_fee: 500
  },
  {
    id: 6,
    user_id: 106,
    name: 'Suresh Naidu',
    phone: '+91 96333 44556',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    provider_type: 'FIELD_TESTED',
    provider_type_display: 'Field Technician - Tyre & Battery',
    experience_years: 4,
    rating: 4.6,
    reviews_count: 32,
    completed_jobs: 89,
    is_verified: false,
    verification_status: 'PENDING',
    availability_status: 'AVAILABLE',
    distance_km: 11.4,
    eta_mins: 28,
    skills: ['Tyre Replacement', 'Puncture Repair', 'Jumpstart'],
    service_vehicle: 'Bajaj Maxima Mobile Unit (AP 31 TR 6672)',
    latitude: 17.7600,
    longitude: 83.3100,
    callout_fee: 350
  }
];

export const INITIAL_MOCK_REQUESTS = [
  {
    id: 101,
    request_number: 'RM-2026-8902',
    user: 1,
    user_name: 'Charan Reddy',
    user_phone: '+91 98480 22338',
    vehicle: 1,
    vehicle_details: {
      make: 'Hyundai',
      model: 'i20 Asta 1.2',
      registration_number: 'AP 31 CD 8421',
      fuel_type: 'PETROL',
      vehicle_type: 'hatchback'
    },
    service: 2,
    service_name: 'Battery Jumpstart & Health Test',
    category: 'Battery',
    description: 'Vehicle parked overnight near highway motel, clicking noise on ignition, completely dead battery.',
    latitude: 17.6868,
    longitude: 83.2185,
    address: 'NH-16 Highway, Near Anandapuram Toll Plaza, Visakhapatnam',
    status: 'COMPLETED',
    amount: 450,
    provider: 2,
    provider_name: 'Rajesh Kumar',
    provider_phone: '+91 98765 43210',
    provider_rating: 4.9,
    provider_vehicle: 'Mahindra Bolero Mobile Van (AP 31 TV 4410)',
    created_at: '2026-08-20T14:30:00Z',
    accepted_at: '2026-08-20T14:33:00Z',
    arrived_at: '2026-08-20T14:48:00Z',
    completed_at: '2026-08-20T15:10:00Z',
    has_review: true,
    rating: 5,
    review_tags: ['Fast Arrival', 'Professional', 'Helpful'],
    review_comment: 'Rajesh reached within 15 minutes on the highway. Tested alternator voltage and jumpstarted in 5 mins!'
  },
  {
    id: 102,
    request_number: 'RM-2026-9144',
    user: 1,
    user_name: 'Charan Reddy',
    user_phone: '+91 98480 22338',
    vehicle: 2,
    vehicle_details: {
      make: 'Tata',
      model: 'Nexon EV Empowered',
      registration_number: 'AP 31 EL 5590',
      fuel_type: 'ELECTRIC',
      vehicle_type: 'ev'
    },
    service: 1,
    service_name: 'Flat Tyre / Puncture Repair',
    category: 'Tyre',
    description: 'Left rear tyre lost pressure suddenly while descending Bheemili coastal road.',
    latitude: 17.7912,
    longitude: 83.3541,
    address: 'Beach Road, 2km before INS Kalinga, Bheemunipatnam',
    status: 'COMPLETED',
    amount: 350,
    provider: 2,
    provider_name: 'Rajesh Kumar',
    provider_phone: '+91 98765 43210',
    provider_rating: 4.9,
    provider_vehicle: 'Mahindra Bolero Mobile Van (AP 31 TV 4410)',
    created_at: '2026-08-12T09:15:00Z',
    completed_at: '2026-08-12T09:50:00Z',
    has_review: true,
    rating: 5,
    review_tags: ['Fast Arrival', 'Accurate Diagnostics'],
    review_comment: 'Replaced spare wheel quickly on an isolated road.'
  }
];

export const INITIAL_MOCK_NOTIFICATIONS = [
  {
    id: 1,
    user: 1,
    title: 'Service Completed',
    message: 'Rajesh Kumar has completed your Battery Jumpstart request RM-2026-8902.',
    type: 'SUCCESS',
    is_read: false,
    created_at: '2026-08-20T15:10:00Z',
    link: '/commuter/history'
  },
  {
    id: 2,
    user: 1,
    title: 'Specialist En Route',
    message: 'Rajesh Kumar is travelling towards your NH-16 highway location. ETA: 14 mins.',
    type: 'INFO',
    is_read: true,
    created_at: '2026-08-20T14:34:00Z',
    link: '/commuter/active'
  },
  {
    id: 3,
    user: 2,
    title: 'New Roadside Job Nearby',
    message: 'New Battery Assistance request 4.2 km away on NH-16 corridor.',
    type: 'ALERT',
    is_read: false,
    created_at: '2026-08-25T11:00:00Z',
    link: '/provider/requests'
  }
];

export const INITIAL_MOCK_ANALYTICS = {
  active_requests_count: 8,
  available_providers_count: 24,
  pending_verifications_count: 5,
  completed_services_count: 1420,
  platform_revenue: 684200,
  avg_response_time_mins: 14.8,
  satisfaction_rating: 4.88,
  breakdown_by_category: [
    { name: 'Dead Battery', value: 38 },
    { name: 'Flat Tyre', value: 28 },
    { name: "Won't Start", value: 14 },
    { name: 'Engine / Overheating', value: 10 },
    { name: 'EV / Electrical', value: 6 },
    { name: 'Towing', value: 4 }
  ],
  requests_trend: [
    { day: 'Mon', count: 42, completed: 39 },
    { day: 'Tue', count: 55, completed: 52 },
    { day: 'Wed', count: 48, completed: 45 },
    { day: 'Thu', count: 62, completed: 59 },
    { day: 'Fri', count: 78, completed: 74 },
    { day: 'Sat', count: 95, completed: 90 },
    { day: 'Sun', count: 84, completed: 81 }
  ]
};
`);

console.log('Constants and utilities generated successfully!');
