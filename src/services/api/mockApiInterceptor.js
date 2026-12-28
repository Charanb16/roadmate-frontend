import {
  INITIAL_MOCK_USERS,
  INITIAL_MOCK_VEHICLES,
  INITIAL_MOCK_SERVICES,
  INITIAL_MOCK_PROVIDERS,
  INITIAL_MOCK_REQUESTS,
  INITIAL_MOCK_NOTIFICATIONS,
  INITIAL_MOCK_ANALYTICS
} from '../../constants/mockData';

// Local storage key for persistent demo testing
const STORAGE_PREFIX = 'roadmate_mock_';

function getStore(key, initial) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    return initial;
  }
}

function setStore(key, data) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.warn('Storage set failed', e);
  }
}

export function resetMockDatabase() {
  localStorage.removeItem(STORAGE_PREFIX + 'users');
  localStorage.removeItem(STORAGE_PREFIX + 'vehicles');
  localStorage.removeItem(STORAGE_PREFIX + 'requests');
  localStorage.removeItem(STORAGE_PREFIX + 'providers');
  localStorage.removeItem(STORAGE_PREFIX + 'notifications');
  localStorage.removeItem(STORAGE_PREFIX + 'reviews');
  localStorage.removeItem(STORAGE_PREFIX + 'tokens');
  window.location.reload();
}

export async function handleMockRequest(config) {
  const method = (config.method || 'get').toLowerCase();
  const url = (config.url || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/?api\/?/, '/');
  
  // Simulate network latency (200ms - 450ms)
  await new Promise(r => setTimeout(r, Math.floor(Math.random() * 250) + 200));

  let users = getStore('users', INITIAL_MOCK_USERS);
  let vehicles = getStore('vehicles', INITIAL_MOCK_VEHICLES);
  let services = getStore('services_v2', INITIAL_MOCK_SERVICES);
  let providers = getStore('providers', INITIAL_MOCK_PROVIDERS);
  let requests = getStore('requests', INITIAL_MOCK_REQUESTS);
  let notifications = getStore('notifications', INITIAL_MOCK_NOTIFICATIONS);
  let analytics = getStore('analytics', INITIAL_MOCK_ANALYTICS);

  let body = {};
  if (config.data) {
    try {
      body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
    } catch (e) {
      body = config.data;
    }
  }

  // --- AUTH ENDPOINTS ---
  if (url === '/auth/login/' && method === 'post') {
    const { email, username, password } = body;
    const user = users.find(u => 
      (email && u.email.toLowerCase() === email.toLowerCase()) ||
      (username && u.username.toLowerCase() === (username || '').toLowerCase())
    );
    if (!user) {
      const err = new Error('Invalid credentials');
      err.response = { status: 400, data: { detail: 'No active account found with the given credentials.' } };
      throw err;
    }
    const token = 'mock_jwt_access_token_' + user.id + '_' + Date.now();
    const refreshToken = 'mock_jwt_refresh_token_' + user.id;
    return {
      status: 200,
      data: {
        access: token,
        refresh: refreshToken,
        user
      }
    };
  }

  if (url === '/auth/register/' && method === 'post') {
    const { email, password, full_name, phone, role } = body;
    if (users.some(u => u.email.toLowerCase() === (email || '').toLowerCase())) {
      const err = new Error('Email exists');
      err.response = { status: 400, data: { email: ['A user with this email already exists.'] } };
      throw err;
    }
    const newUser = {
      id: users.length + 1,
      username: (email || '').split('@')[0],
      email,
      full_name: full_name || 'Roadmate User',
      phone: phone || '+91 99999 00000',
      role: role || 'COMMUTER',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      joined_at: new Date().toISOString(),
      city: 'Visakhapatnam'
    };
    users.push(newUser);
    setStore('users', users);

    if (newUser.role === 'PROVIDER') {
      const newProvider = {
        id: providers.length + 1,
        user_id: newUser.id,
        name: newUser.full_name,
        phone: newUser.phone,
        avatar: newUser.avatar_url,
        provider_type: 'FIELD_TESTED',
        experience_years: 2,
        rating: 5.0,
        reviews_count: 0,
        completed_jobs: 0,
        is_verified: false,
        verification_status: 'PENDING',
        availability_status: 'AVAILABLE',
        distance_km: 5.0,
        eta_mins: 15,
        skills: ['General Diagnostics'],
        service_vehicle: 'Mobile Unit',
        latitude: 17.72,
        longitude: 83.30,
        callout_fee: 400
      };
      providers.push(newProvider);
      setStore('providers', providers);
    }

    const token = 'mock_jwt_access_token_' + newUser.id + '_' + Date.now();
    return {
      status: 201,
      data: {
        access: token,
        refresh: 'mock_jwt_refresh_token_' + newUser.id,
        user: newUser
      }
    };
  }

  if (url === '/auth/me/' && method === 'get') {
    const authHeader = config.headers?.Authorization || '';
    const userIdMatch = authHeader.match(/mock_jwt_access_token_(\d+)_/);
    const userId = userIdMatch ? parseInt(userIdMatch[1]) : 1;
    const user = users.find(u => u.id === userId) || users[0];
    return { status: 200, data: user };
  }

  if (url === '/auth/refresh/' && method === 'post') {
    return { status: 200, data: { access: 'mock_jwt_access_token_refreshed_' + Date.now() } };
  }

  if (url === '/auth/logout/' && method === 'post') {
    return { status: 200, data: { detail: 'Successfully logged out.' } };
  }

  // --- VEHICLES ENDPOINTS ---
  if (url === '/vehicles/' && method === 'get') {
    return { status: 200, data: vehicles };
  }

  if (url === '/vehicles/' && method === 'post') {
    const newVehicle = {
      id: Date.now(),
      user: 1,
      make: body.make || 'Custom Make',
      model: body.model || 'Custom Model',
      year: body.year || 2023,
      registration_number: (body.registration_number || 'AP 31 XX 0000').toUpperCase(),
      vehicle_type: body.vehicle_type || 'hatchback',
      fuel_type: body.fuel_type || 'PETROL',
      color: body.color || 'Silver',
      is_primary: !!body.is_primary
    };
    if (newVehicle.is_primary) {
      vehicles.forEach(v => { v.is_primary = false; });
    }
    vehicles.push(newVehicle);
    setStore('vehicles', vehicles);
    return { status: 201, data: newVehicle };
  }

  const vehicleIdMatch = url.match(/^\/vehicles\/(\d+)\/?$/);
  if (vehicleIdMatch) {
    const vid = parseInt(vehicleIdMatch[1]);
    const vIndex = vehicles.findIndex(v => v.id === vid);

    if (method === 'get') {
      if (vIndex === -1) {
        const err = new Error('Not found');
        err.response = { status: 404, data: { detail: 'Vehicle not found.' } };
        throw err;
      }
      return { status: 200, data: vehicles[vIndex] };
    }

    if (method === 'patch' || method === 'put') {
      if (vIndex === -1) {
        const err = new Error('Not found');
        err.response = { status: 404, data: { detail: 'Vehicle not found.' } };
        throw err;
      }
      if (body.is_primary) {
        vehicles.forEach(v => { v.is_primary = false; });
      }
      vehicles[vIndex] = { ...vehicles[vIndex], ...body };
      setStore('vehicles', vehicles);
      return { status: 200, data: vehicles[vIndex] };
    }

    if (method === 'delete') {
      vehicles = vehicles.filter(v => v.id !== vid);
      setStore('vehicles', vehicles);
      return { status: 204, data: null };
    }
  }

  // --- SERVICES ENDPOINTS ---
  if (url === '/services/' && method === 'get') {
    return { status: 200, data: services };
  }

  // --- ASSISTANCE REQUESTS ENDPOINTS ---
  if (url === '/assistance/' && method === 'get') {
    return { status: 200, data: requests };
  }

  if (url === '/assistance/' && method === 'post') {
    const matchedService = services.find(s => s.id === body.service) || services[0];
    const matchedVehicle = vehicles.find(v => v.id === body.vehicle) || {
      make: body.vehicle_make || 'Standard',
      model: body.vehicle_model || 'Vehicle',
      registration_number: body.registration_number || 'AP 31 TEMP',
      fuel_type: 'PETROL',
      vehicle_type: 'hatchback'
    };
    const matchedProvider = providers.find(p => p.id === body.provider_id) || providers[0];

    const newRequest = {
      parts_offered: matchedService.parts || [],
      id: Date.now(),
      request_number: 'RM-2026-' + Math.floor(1000 + Math.random() * 9000),
      user: 1,
      user_name: 'Charan Reddy',
      user_phone: '+91 98480 22338',
      vehicle: body.vehicle,
      vehicle_details: matchedVehicle,
      service: body.service,
      service_name: matchedService.name,
      category: matchedService.category,
      description: body.description || 'Roadside assistance requested.',
      latitude: body.latitude || 17.6868,
      longitude: body.longitude || 83.2185,
      address: body.address || 'NH-16 Highway, Anandapuram Toll Corridor, Visakhapatnam',
      status: 'ACCEPTED', // Progresses to TRAVELLING -> ARRIVED -> IN_SERVICE -> COMPLETED
      amount: matchedProvider.callout_fee || matchedService.base_price || 450,
      provider: matchedProvider.id,
      provider_name: matchedProvider.name,
      provider_phone: matchedProvider.phone,
      provider_rating: matchedProvider.rating,
      provider_vehicle: matchedProvider.service_vehicle,
      created_at: new Date().toISOString(),
      accepted_at: new Date().toISOString(),
      has_review: false
    };

    requests.unshift(newRequest);
    setStore('requests', requests);

    // Also push notification
    notifications.unshift({
      id: Date.now(),
      user: 1,
      title: 'Provider Assigned',
      message: `${matchedProvider.name} has accepted your request ${newRequest.request_number}.`,
      type: 'INFO',
      is_read: false,
      created_at: new Date().toISOString(),
      link: '/commuter/active'
    });
    setStore('notifications', notifications);

    return { status: 201, data: newRequest };
  }

  const reqIdMatch = url.match(/^\/assistance\/(\d+)\/?$/);
  if (reqIdMatch) {
    const reqId = parseInt(reqIdMatch[1]);
    const req = requests.find(r => r.id === reqId);
    if (!req) {
      const err = new Error('Not found');
      err.response = { status: 404, data: { detail: 'Assistance request not found.' } };
      throw err;
    }
    if (method === 'get') return { status: 200, data: req };
    if (method === 'patch') {
      Object.assign(req, body);
      setStore('requests', requests);
      return { status: 200, data: req };
    }
  }

  const cancelMatch = url.match(/^\/assistance\/(\d+)\/cancel\/?$/);
  if (cancelMatch && method === 'post') {
    const reqId = parseInt(cancelMatch[1]);
    const req = requests.find(r => r.id === reqId);
    if (req) {
      req.status = 'CANCELLED';
      req.cancel_reason = body.reason || 'Cancelled by user';
      req.cancelled_at = new Date().toISOString();
      setStore('requests', requests);
      return { status: 200, data: req };
    }
  }

  const completeMatch = url.match(/^\/assistance\/(\d+)\/complete\/?$/);
  if (completeMatch && method === 'post') {
    const reqId = parseInt(completeMatch[1]);
    const req = requests.find(r => r.id === reqId);
    if (req) {
      req.status = 'COMPLETED';
      req.completed_at = new Date().toISOString();
      req.parts_used = (req.parts_offered || []).filter(p => (body.parts || []).includes(p.id));
      req.amount = req.parts_used.reduce((sum, p) => sum + Number(p.price), Number(req.amount));
      setStore('requests', requests);
      return { status: 200, data: req };
    }
  }

  // --- PROVIDERS ENDPOINTS ---
  if (url === '/providers/' && method === 'get') {
    return { status: 200, data: providers };
  }

  const providerIdMatch = url.match(/^\/providers\/(\d+)\/?$/);
  if (providerIdMatch && method === 'get') {
    const pid = parseInt(providerIdMatch[1]);
    const p = providers.find(item => item.id === pid);
    if (!p) {
      const err = new Error('Not found');
      err.response = { status: 404, data: { detail: 'Provider not found.' } };
      throw err;
    }
    return { status: 200, data: p };
  }

  if (url === '/providers/availability/' && method === 'patch') {
    const { status } = body;
    const provider = providers.find(p => p.id === 2) || providers[0];
    provider.availability_status = status || 'AVAILABLE';
    setStore('providers', providers);
    return { status: 200, data: { status: provider.availability_status } };
  }

  // --- REVIEWS ENDPOINTS ---
  if (url === '/reviews/' && method === 'get') {
    const reviews = requests.filter(r => r.has_review);
    return { status: 200, data: reviews };
  }

  if (url === '/reviews/' && method === 'post') {
    const { request_id, rating, tags, comment } = body;
    const req = requests.find(r => r.id === request_id);
    if (req) {
      req.has_review = true;
      req.rating = rating || 5;
      req.review_tags = tags || ['Fast Arrival', 'Professional'];
      req.review_comment = comment || '';
      setStore('requests', requests);
    }
    return {
      status: 201,
      data: {
        id: Date.now(),
        request: request_id,
        rating,
        tags,
        comment,
        created_at: new Date().toISOString()
      }
    };
  }

  // --- NOTIFICATIONS ENDPOINTS ---
  if (url === '/notifications/' && method === 'get') {
    return { status: 200, data: notifications };
  }

  const notifReadMatch = url.match(/^\/notifications\/(\d+)\/read\/?$/);
  if (notifReadMatch && method === 'patch') {
    const nid = parseInt(notifReadMatch[1]);
    const notif = notifications.find(n => n.id === nid);
    if (notif) notif.is_read = true;
    setStore('notifications', notifications);
    return { status: 200, data: { is_read: true } };
  }

  // --- ADMIN ENDPOINTS ---
  if (url === '/admin/users/' && method === 'get') {
    return { status: 200, data: users };
  }
  if (url === '/admin/providers/' && method === 'get') {
    return { status: 200, data: providers };
  }
  if (url === '/admin/requests/' && method === 'get') {
    return { status: 200, data: requests };
  }
  if (url === '/admin/analytics/' && method === 'get') {
    return { status: 200, data: analytics };
  }

  const approveMatch = url.match(/^\/admin\/providers\/(\d+)\/approve\/?$/);
  if (approveMatch && method === 'post') {
    const pid = parseInt(approveMatch[1]);
    const p = providers.find(item => item.id === pid);
    if (p) {
      p.is_verified = true;
      p.verification_status = 'APPROVED';
      setStore('providers', providers);
      return { status: 200, data: p };
    }
  }

  const rejectMatch = url.match(/^\/admin\/providers\/(\d+)\/reject\/?$/);
  if (rejectMatch && method === 'post') {
    const pid = parseInt(rejectMatch[1]);
    const p = providers.find(item => item.id === pid);
    if (p) {
      p.is_verified = false;
      p.verification_status = 'REJECTED';
      setStore('providers', providers);
      return { status: 200, data: p };
    }
  }

  // Fallback 404
  const err = new Error('Endpoint not found in mock store');
  err.response = { status: 404, data: { detail: 'Not found: ' + url } };
  throw err;
}
