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
