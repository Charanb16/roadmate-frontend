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
  {"id": 1, "name": "Puncture Repair", "category": "Tyre", "base_price": 150, "estimated_duration_mins": 25, "parts": [{"id": 1, "name": "New tube", "price": 300}, {"id": 2, "name": "Valve replacement", "price": 50}]},
  {"id": 2, "name": "Battery Jumpstart", "category": "Battery", "base_price": 200, "estimated_duration_mins": 20, "parts": [{"id": 3, "name": "New two-wheeler battery", "price": 1400}]},
  {"id": 3, "name": "Won't Start Check", "category": "Won't Start", "base_price": 250, "estimated_duration_mins": 40, "parts": [{"id": 4, "name": "Spark plug", "price": 150}, {"id": 5, "name": "Fuse", "price": 50}]},
  {"id": 4, "name": "Engine Check", "category": "Engine", "base_price": 350, "estimated_duration_mins": 45, "parts": [{"id": 6, "name": "Spark plug", "price": 150}, {"id": 7, "name": "Engine oil 1L", "price": 450}]},
  {"id": 5, "name": "Overheating Check", "category": "Overheating", "base_price": 300, "estimated_duration_mins": 35, "parts": [{"id": 8, "name": "Engine oil 1L", "price": 450}]},
  {"id": 6, "name": "Fuel Delivery", "category": "Fuel", "base_price": 150, "estimated_duration_mins": 30, "parts": [{"id": 9, "name": "Petrol 1L", "price": 120}]},
  {"id": 7, "name": "Electrical Fault", "category": "Electrical", "base_price": 250, "estimated_duration_mins": 30, "parts": [{"id": 10, "name": "Fuse", "price": 50}, {"id": 11, "name": "Bulb", "price": 100}]},
  {"id": 8, "name": "EV Scooter Check", "category": "EV", "base_price": 300, "estimated_duration_mins": 35, "parts": []},
  {"id": 9, "name": "Towing up to 8 km", "category": "Towing", "base_price": 500, "estimated_duration_mins": 60, "parts": []},
  {"id": 10, "name": "General Inspection", "category": "Other", "base_price": 200, "estimated_duration_mins": 45, "parts": []}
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
