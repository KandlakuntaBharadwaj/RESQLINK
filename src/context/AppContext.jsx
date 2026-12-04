import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const INITIAL_SHELTERS = [
  {
    id: 'SHEL-001',
    name: 'Government Relief Camp (Kukatpally)',
    type: 'Relief Camp',
    distance: '1.2 km',
    capacity: 200,
    available: 74,
    water: 'Available',
    food: 'Available',
    lat: 38,
    lng: 42,
    phone: '+91 91001 22334'
  },
  {
    id: 'SHEL-002',
    name: 'Begumpet Community Hall',
    type: 'Relief Camp',
    distance: '3.5 km',
    capacity: 150,
    available: 110,
    water: 'Available',
    food: 'Limited',
    lat: 55,
    lng: 32,
    phone: '+91 91001 22335'
  },
  {
    id: 'SHEL-003',
    name: 'Secunderabad Area Hospital',
    type: 'Hospital',
    distance: '5.8 km',
    capacity: 300,
    available: 50,
    water: 'Available',
    food: 'Available',
    lat: 72,
    lng: 58,
    phone: '+91 91001 22336'
  },
  {
    id: 'SHEL-004',
    name: 'Hitech City Relief Hub',
    type: 'Relief Camp',
    distance: '6.2 km',
    capacity: 250,
    available: 220,
    water: 'Available',
    food: 'Available',
    lat: 25,
    lng: 22,
    phone: '+91 91001 22337'
  }
];

const INITIAL_INVENTORY = [
  { resource: 'Drinking Water', available: 120, required: 80, status: 'Available', unit: 'cases' },
  { resource: 'Food Packets', available: 60, required: 100, status: 'Low', unit: 'meals' },
  { resource: 'Blankets', available: 45, required: 50, status: 'Low', unit: 'pcs' },
  { resource: 'Medicines', available: 90, required: 70, status: 'Available', unit: 'kits' },
  { resource: 'Baby Products', available: 30, required: 40, status: 'Low', unit: 'packs' }
];

const INITIAL_VOLUNTEERS = [
  { name: 'Arjun', distance: '2.4 km', status: 'Available', phone: '+91 98765 43210', lat: 34, lng: 39 },
  { name: 'Kiran', distance: '4.1 km', status: 'Available', phone: '+91 98765 43211', lat: 60, lng: 48 },
  { name: 'Sania', distance: '1.8 km', status: 'Busy', phone: '+91 98765 43212', lat: 48, lng: 28 },
  { name: 'Vikram', distance: '3.5 km', status: 'Available', phone: '+91 98765 43213', lat: 20, lng: 55 }
];

const INITIAL_ALERTS = [
  {
    id: 'ALERT-001',
    type: 'HEAVY RAIN ALERT',
    location: 'Telangana State',
    severity: 'Medium',
    status: 'Active',
    message: 'Heavy rain expected over next 24 hours. Keep emergency kits ready.',
    timestamp: '2026-08-24T12:00:00Z'
  },
  {
    id: 'ALERT-002',
    type: 'HEATWAVE ALERT',
    location: 'Hyderabad Urban',
    severity: 'Medium',
    status: 'Active',
    message: 'Temperatures rising. Citizens are advised to stay hydrated.',
    timestamp: '2026-08-23T10:00:00Z'
  }
];

const INITIAL_REQUESTS = [
  {
    id: 'REQ-997',
    name: 'Lakshmi',
    location: 'Begumpet',
    helpType: 'Medicines',
    quantity: 2,
    priority: 'Medium',
    description: 'Insulin doses required for senior citizen.',
    status: 'Delivered',
    volunteer: 'Sania',
    rating: 5,
    feedback: 'Medicines delivered on time, thank you so much!',
    timestamp: '2026-08-24T08:30:00Z'
  },
  {
    id: 'REQ-998',
    name: 'Srinivas',
    location: 'Secunderabad',
    helpType: 'Food Packets',
    quantity: 10,
    priority: 'High',
    description: 'Waterlogged area, family stuck without food.',
    status: 'Pending',
    timestamp: '2026-08-24T14:15:00Z'
  },
  {
    id: 'REQ-999',
    name: 'Anitha',
    location: 'Madhapur',
    helpType: 'Blankets',
    quantity: 4,
    priority: 'Medium',
    description: 'Temporary shelter lacks blankets. Cold nights.',
    status: 'In Progress',
    volunteer: 'Vikram',
    timestamp: '2026-08-24T15:20:00Z'
  }
];

const INITIAL_DONATIONS = [
  {
    id: 'DON-901',
    donor: 'Mahesh Babu',
    type: 'Clothes',
    quantity: 50,
    location: 'Jubilee Hills',
    contact: '+91 99999 88888',
    description: 'Warm clothes and shirts of various sizes.',
    status: 'Completed',
    timestamp: '2026-08-24T09:00:00Z'
  }
];

export const AppProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(() => localStorage.getItem('resqlink_role') || 'admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem('resqlink_alerts');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem('resqlink_requests');
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });
  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem('resqlink_donations');
    return saved ? JSON.parse(saved) : INITIAL_DONATIONS;
  });
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('resqlink_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });
  const [volunteers, setVolunteers] = useState(() => {
    const saved = localStorage.getItem('resqlink_volunteers');
    return saved ? JSON.parse(saved) : INITIAL_VOLUNTEERS;
  });
  const [shelters, setShelters] = useState(() => {
    const saved = localStorage.getItem('resqlink_shelters');
    return saved ? JSON.parse(saved) : INITIAL_SHELTERS;
  });
  const [declaredDisasters, setDeclaredDisasters] = useState(() => {
    const saved = localStorage.getItem('resqlink_declared_disasters');
    return saved ? JSON.parse(saved) : [];
  });
  const [demoStep, setDemoStep] = useState(() => {
    const saved = localStorage.getItem('resqlink_demo_step');
    return saved ? parseInt(saved, 10) : 1;
  });
  const [verifiedNgos, setVerifiedNgos] = useState([
    { name: 'Red Cross Hyderabad', status: 'Verified', activeRequests: 12 },
    { name: 'Hope Foundation', status: 'Verified', activeRequests: 5 },
    { name: 'Relief Now Trust', status: 'Pending Verification', activeRequests: 0 }
  ]);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('resqlink_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('resqlink_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('resqlink_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('resqlink_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('resqlink_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('resqlink_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('resqlink_shelters', JSON.stringify(shelters));
  }, [shelters]);

  useEffect(() => {
    localStorage.setItem('resqlink_declared_disasters', JSON.stringify(declaredDisasters));
  }, [declaredDisasters]);

  useEffect(() => {
    localStorage.setItem('resqlink_demo_step', demoStep.toString());
  }, [demoStep]);

  // Actions
  const declareDisaster = (disasterName, location, severity, alertText) => {
    const newDisaster = {
      id: `DIS-${Date.now()}`,
      name: disasterName,
      location,
      severity,
      alertText,
      timestamp: new Date().toISOString()
    };
    setDeclaredDisasters(prev => [newDisaster, ...prev]);

    const newAlert = {
      id: `ALERT-${Date.now()}`,
      type: `${disasterName.toUpperCase()} ALERT`,
      location,
      severity,
      status: 'Active',
      message: alertText,
      timestamp: new Date().toISOString()
    };
    setAlerts(prev => [newAlert, ...prev]);
    
    // Auto-advance step if on step 1 of demo
    if (demoStep === 1) {
      setDemoStep(2);
    }
  };

  const createRequest = (name, location, helpType, quantity, priority, description) => {
    const newReq = {
      id: `REQ-${1000 + requests.length + 1}`,
      name,
      location,
      helpType,
      quantity: Number(quantity),
      priority,
      description,
      status: 'Pending',
      timestamp: new Date().toISOString()
    };
    setRequests(prev => [newReq, ...prev]);
    
    // Auto-advance step if on step 2 of demo
    if (demoStep === 2) {
      setDemoStep(3);
    }
    return newReq.id;
  };

  const createDonation = (type, quantity, location, contact, description) => {
    const newDonation = {
      id: `DON-${1000 + donations.length + 1}`,
      donor: 'Citizen Donor',
      type,
      quantity: Number(quantity),
      location,
      contact,
      description,
      status: 'Pending Pickup',
      timestamp: new Date().toISOString()
    };
    setDonations(prev => [newDonation, ...prev]);
  };

  const approveRequest = (requestId) => {
    setRequests(prev =>
      prev.map(req => (req.id === requestId ? { ...req, status: 'Approved' } : req))
    );
  };

  const assignVolunteerToRequest = (requestId, volunteerName) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === requestId
          ? { ...req, status: 'In Progress', volunteer: volunteerName }
          : req
      )
    );
    setVolunteers(prev =>
      prev.map(v => (v.name === volunteerName ? { ...v, status: 'Busy' } : v))
    );
    
    // Auto-advance step if on step 3 of demo
    if (demoStep === 3) {
      setDemoStep(4);
    }
  };

  const updateTaskStatus = (requestId, newStatus, proofUrl = '') => {
    setRequests(prev =>
      prev.map(req => {
        if (req.id === requestId) {
          const updatedReq = { ...req, status: newStatus };
          if (newStatus === 'Delivered') {
            updatedReq.proof = proofUrl || 'Uploaded Proof';
            updatedReq.deliveredAt = new Date().toISOString();
          }
          return updatedReq;
        }
        return req;
      })
    );

    // If marked delivered, release the volunteer
    if (newStatus === 'Delivered') {
      const request = requests.find(r => r.id === requestId);
      if (request && request.volunteer) {
        setVolunteers(prev =>
          prev.map(v => (v.name === request.volunteer ? { ...v, status: 'Available' } : v))
        );
        
        // Deduct from inventory
        setInventory(prev =>
          prev.map(item => {
            if (item.resource.toLowerCase().includes(request.helpType.toLowerCase()) || 
                request.helpType.toLowerCase().includes(item.resource.toLowerCase())) {
              return { ...item, available: Math.max(0, item.available - request.quantity) };
            }
            return item;
          })
        );
      }

      // Auto-advance step if on step 4 of demo
      if (demoStep === 4) {
        setDemoStep(5);
      }
    }
  };

  const submitFeedback = (requestId, rating, feedbackText) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === requestId ? { ...req, rating, feedback: feedbackText } : req
      )
    );
    
    // Auto-advance step if on step 5 of demo
    if (demoStep === 5) {
      setDemoStep(6); // Completed!
    }
  };

  const updateStock = (resource, available, required) => {
    setInventory(prev =>
      prev.map(item =>
        item.resource === resource
          ? {
              ...item,
              available: Number(available),
              required: Number(required),
              status: Number(available) >= Number(required) ? 'Available' : 'Low'
            }
          : item
      )
    );
  };

  const addInventoryItem = (resource, available, required, unit) => {
    const newItem = {
      resource,
      available: Number(available),
      required: Number(required),
      status: Number(available) >= Number(required) ? 'Available' : 'Low',
      unit
    };
    setInventory(prev => [...prev, newItem]);
  };

  const verifyNgo = (ngoName) => {
    setVerifiedNgos(prev =>
      prev.map(n => (n.name === ngoName ? { ...n, status: 'Verified' } : n))
    );
  };

  const resetDemo = () => {
    setAlerts(INITIAL_ALERTS);
    setRequests(INITIAL_REQUESTS);
    setDonations(INITIAL_DONATIONS);
    setInventory(INITIAL_INVENTORY);
    setVolunteers(INITIAL_VOLUNTEERS);
    setShelters(INITIAL_SHELTERS);
    setDeclaredDisasters([]);
    setDemoStep(1);
    localStorage.clear();
  };

  const autoExecuteStep = (stepNum) => {
    if (stepNum === 1) {
      declareDisaster('Flood', 'Hyderabad', 'High', 'Heavy flooding reported in selected areas. Citizens are advised to move to safe shelters.');
      setUserRole('citizen');
    } else if (stepNum === 2) {
      createRequest('Ravi', 'Kukatpally', 'Drinking Water', 5, 'High', 'Family needs drinking water.');
      setUserRole('ngo');
    } else if (stepNum === 3) {
      // Find the latest pending request by Ravi
      const targetReq = requests.find(r => r.name === 'Ravi' && r.status === 'Pending');
      if (targetReq) {
        approveRequest(targetReq.id);
        assignVolunteerToRequest(targetReq.id, 'Arjun');
        setUserRole('volunteer');
      } else {
        // Fallback if not found, just assign the first pending one or create it first
        const anyPending = requests.find(r => r.status === 'Pending');
        if (anyPending) {
          approveRequest(anyPending.id);
          assignVolunteerToRequest(anyPending.id, 'Arjun');
          setUserRole('volunteer');
        } else {
          // If no pending, create one first, then approve/assign
          const newId = createRequest('Ravi', 'Kukatpally', 'Drinking Water', 5, 'High', 'Family needs drinking water.');
          approveRequest(newId);
          assignVolunteerToRequest(newId, 'Arjun');
          setUserRole('volunteer');
        }
      }
    } else if (stepNum === 4) {
      // Find Arjun's busy request
      const targetReq = requests.find(r => r.volunteer === 'Arjun' && r.status !== 'Delivered');
      if (targetReq) {
        updateTaskStatus(targetReq.id, 'Delivered', 'IMG_8829_DELIVERED.JPG (Hyderabad Water Drop Confirmation)');
        setUserRole('citizen');
      } else {
        // Fallback: search for any non-delivered request with a volunteer
        const anyTransit = requests.find(r => r.volunteer && r.status !== 'Delivered');
        if (anyTransit) {
          updateTaskStatus(anyTransit.id, 'Delivered', 'IMG_8829_DELIVERED.JPG (Hyderabad Water Drop Confirmation)');
          setUserRole('citizen');
        } else {
          // Force advance
          setDemoStep(5);
          setUserRole('citizen');
        }
      }
    } else if (stepNum === 5) {
      // Find Ravi's delivered request
      const targetReq = requests.find(r => r.name === 'Ravi' && r.status === 'Delivered' && !r.feedback);
      if (targetReq) {
        submitFeedback(targetReq.id, 5, 'Water received successfully.');
        setUserRole('admin');
      } else {
        const anyDelivered = requests.find(r => r.status === 'Delivered' && !r.feedback);
        if (anyDelivered) {
          submitFeedback(anyDelivered.id, 5, 'Water received successfully.');
          setUserRole('admin');
        } else {
          setDemoStep(6);
          setUserRole('admin');
        }
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        activeTab,
        setActiveTab,
        alerts,
        requests,
        donations,
        inventory,
        volunteers,
        shelters,
        declaredDisasters,
        demoStep,
        setDemoStep,
        verifiedNgos,
        declareDisaster,
        createRequest,
        createDonation,
        approveRequest,
        assignVolunteerToRequest,
        updateTaskStatus,
        submitFeedback,
        updateStock,
        addInventoryItem,
        verifyNgo,
        resetDemo,
        autoExecuteStep
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
