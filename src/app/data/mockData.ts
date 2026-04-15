import { Office, InventoryItem, User, AuditLog } from '../types';

// Mock offices data
export const offices: Office[] = [
  {
    id: 'RO',
    name: 'Registrar Office',
    code: 'RO',
    description: 'Student records and academic documentation'
  },
  {
    id: 'DO',
    name: 'Discipline Office',
    code: 'DO',
    description: 'Student conduct and discipline management'
  },
  {
    id: 'OFA',
    name: 'Office for the Financial Affairs',
    code: 'OFA',
    description: 'Financial management and accounting'
  },
  {
    id: 'ORES',
    name: 'Office for Research and Extension Services',
    code: 'ORES',
    description: 'Research programs and community extension'
  },
  {
    id: 'MO',
    name: 'Macao Office',
    code: 'MO',
    description: 'Macao branch operations'
  },
  {
    id: 'CMO',
    name: 'Corps of Midshipmen Office',
    code: 'CMO',
    description: 'Midshipmen training and development'
  },
  {
    id: 'GAO',
    name: 'Guidance and Admission Office',
    code: 'GAO',
    description: 'Student guidance and admissions'
  },
  {
    id: 'MRO',
    name: 'Media Relations Office',
    code: 'MRO',
    description: 'Public relations and media communications'
  },
  {
    id: 'CPAO',
    name: 'Corporate Public Affairs Office',
    code: 'CPAO',
    description: 'Corporate communications and public affairs'
  },
  {
    id: 'OP',
    name: 'Office of the President',
    code: 'OP',
    description: 'Executive administration'
  },
  {
    id: 'AO',
    name: 'Academics Office',
    code: 'AO',
    description: 'Academic programs and curriculum'
  },
  {
    id: 'HMO',
    name: 'HM Office',
    code: 'HMO',
    description: 'Hotel management operations'
  },
  {
    id: 'MDO',
    name: 'Medical and Dental Office',
    code: 'MDO',
    description: 'Healthcare services'
  },
  {
    id: 'PFO',
    name: 'Physical Facility Office',
    code: 'PFO',
    description: 'Facilities maintenance and management'
  },
  {
    id: 'MASO',
    name: "Mariners' Auxiliary Services Office",
    code: 'MASO',
    description: 'Support services for mariners'
  }
];

// Mock inventory items
export const inventoryItems: InventoryItem[] = [
  // Registrar Office items
  {
    id: 'INV-RO-001',
    officeId: 'RO',
    name: 'HP LaserJet Printer',
    description: 'High-speed laser printer for document printing',
    serialNumber: 'HP-2024-001',
    category: 'Office Equipment',
    status: 'available',
    condition: 'excellent',
    location: 'Registrar Office - Main Counter',
    acquiredDate: '2024-01-15',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-RO-001',
    quantity: 2,
  },
  {
    id: 'INV-RO-002',
    officeId: 'RO',
    name: 'Filing Cabinet',
    description: '4-drawer steel filing cabinet',
    serialNumber: 'FC-2024-002',
    category: 'Furniture',
    status: 'in-use',
    condition: 'good',
    location: 'Registrar Office - Storage Room',
    acquiredDate: '2023-06-10',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-RO-002',
    quantity: 5,
    assignedTo: 'Records Section'
  },
  {
    id: 'INV-RO-003',
    officeId: 'RO',
    name: 'Desktop Computer',
    description: 'Dell Optiplex 7090',
    serialNumber: 'DELL-2024-RO-003',
    category: 'IT Equipment',
    status: 'in-use',
    condition: 'excellent',
    location: 'Registrar Office - Workstation 1',
    acquiredDate: '2024-02-20',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-RO-003',
    quantity: 1,
    assignedTo: 'Jane Santos'
  },
  // Discipline Office items
  {
    id: 'INV-DO-001',
    officeId: 'DO',
    name: 'CCTV Camera',
    description: 'Surveillance camera system',
    serialNumber: 'CCTV-2024-001',
    category: 'Security Equipment',
    status: 'available',
    condition: 'excellent',
    location: 'Discipline Office - Main Entrance',
    acquiredDate: '2024-03-01',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-DO-001',
    quantity: 4,
  },
  {
    id: 'INV-DO-002',
    officeId: 'DO',
    name: 'Incident Report Forms',
    description: 'Pre-printed incident documentation forms',
    serialNumber: 'FORM-DO-002',
    category: 'Office Supplies',
    status: 'available',
    condition: 'excellent',
    location: 'Discipline Office - Supply Cabinet',
    acquiredDate: '2025-01-10',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-DO-002',
    quantity: 500,
  },
  // Financial Affairs items
  {
    id: 'INV-OFA-001',
    officeId: 'OFA',
    name: 'Safe Vault',
    description: 'Fire-resistant security safe',
    serialNumber: 'SAFE-2023-001',
    category: 'Security Equipment',
    status: 'in-use',
    condition: 'excellent',
    location: 'Finance Office - Secure Room',
    acquiredDate: '2023-08-15',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-OFA-001',
    quantity: 1,
    assignedTo: 'Cashier Section'
  },
  {
    id: 'INV-OFA-002',
    officeId: 'OFA',
    name: 'Accounting Software License',
    description: 'QuickBooks Enterprise License',
    serialNumber: 'QB-ENT-2024-OFA',
    category: 'Software',
    status: 'available',
    condition: 'excellent',
    location: 'Finance Office - Digital Assets',
    acquiredDate: '2024-01-01',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-OFA-002',
    quantity: 5,
  },
  // Medical Office items
  {
    id: 'INV-MDO-001',
    officeId: 'MDO',
    name: 'Blood Pressure Monitor',
    description: 'Digital BP monitoring device',
    serialNumber: 'BP-2024-001',
    category: 'Medical Equipment',
    status: 'available',
    condition: 'good',
    location: 'Medical Office - Examination Room',
    acquiredDate: '2024-05-10',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-MDO-001',
    quantity: 3,
  },
  {
    id: 'INV-MDO-002',
    officeId: 'MDO',
    name: 'First Aid Kit',
    description: 'Comprehensive emergency first aid kit',
    serialNumber: 'FAK-2025-002',
    category: 'Medical Supplies',
    status: 'available',
    condition: 'excellent',
    location: 'Medical Office - Supply Room',
    acquiredDate: '2025-01-15',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-MDO-002',
    quantity: 10,
  },
  {
    id: 'INV-MDO-003',
    officeId: 'MDO',
    name: 'Examination Table',
    description: 'Medical examination table with adjustable height',
    serialNumber: 'MED-TABLE-003',
    category: 'Medical Equipment',
    status: 'maintenance',
    condition: 'fair',
    location: 'Medical Office - Room 2',
    acquiredDate: '2022-03-20',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-MDO-003',
    quantity: 1,
  },
  // Physical Facility Office
  {
    id: 'INV-PFO-001',
    officeId: 'PFO',
    name: 'Toolbox Set',
    description: 'Professional maintenance toolbox with assorted tools',
    serialNumber: 'TOOL-2024-001',
    category: 'Maintenance Equipment',
    status: 'in-use',
    condition: 'good',
    location: 'Physical Facility - Workshop',
    acquiredDate: '2024-02-01',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-PFO-001',
    quantity: 3,
    assignedTo: 'Maintenance Team'
  },
  {
    id: 'INV-PFO-002',
    officeId: 'PFO',
    name: 'Ladder (12ft)',
    description: 'Aluminum extension ladder',
    serialNumber: 'LAD-2023-002',
    category: 'Maintenance Equipment',
    status: 'available',
    condition: 'good',
    location: 'Physical Facility - Storage',
    acquiredDate: '2023-11-20',
    lastUpdated: '2026-03-28',
    qrCode: 'MPCF-PFO-002',
    quantity: 2,
  },
];

// Mock users
export const users: User[] = [
  {
    id: 'USR-001',
    name: 'Admin User',
    email: 'admin@mpcf-lc.edu',
    role: 'admin',
    createdAt: '2024-01-01'
  },
  {
    id: 'USR-002',
    name: 'Jane Santos',
    email: 'jane.santos@mpcf-lc.edu',
    role: 'office-staff',
    officeId: 'RO',
    createdAt: '2024-02-15'
  },
  {
    id: 'USR-003',
    name: 'Michael Cruz',
    email: 'michael.cruz@mpcf-lc.edu',
    role: 'office-staff',
    officeId: 'OFA',
    createdAt: '2024-03-01'
  }
];

// Mock audit logs
export const auditLogs: AuditLog[] = [
  {
    id: 'LOG-001',
    userId: 'USR-002',
    userName: 'Jane Santos',
    action: 'Item Scanned',
    itemId: 'INV-RO-001',
    itemName: 'HP LaserJet Printer',
    timestamp: '2026-03-28T09:30:00',
    details: 'QR code scanned for inventory verification'
  },
  {
    id: 'LOG-002',
    userId: 'USR-001',
    userName: 'Admin User',
    action: 'Item Added',
    itemId: 'INV-MDO-003',
    itemName: 'Examination Table',
    timestamp: '2026-03-28T08:15:00',
    details: 'New item added to inventory'
  },
  {
    id: 'LOG-003',
    userId: 'USR-003',
    userName: 'Michael Cruz',
    action: 'Status Updated',
    itemId: 'INV-OFA-001',
    itemName: 'Safe Vault',
    timestamp: '2026-03-27T14:20:00',
    details: 'Status changed to "in-use"'
  }
];

// Helper functions
export const getOfficeById = (id: string): Office | undefined => {
  return offices.find(office => office.id === id);
};

export const getInventoryByOffice = (officeId: string): InventoryItem[] => {
  return inventoryItems.filter(item => item.officeId === officeId);
};

export const getInventoryByQR = (qrCode: string): InventoryItem | undefined => {
  return inventoryItems.find(item => item.qrCode === qrCode);
};

export const getOfficeByQR = (qrCode: string): Office | undefined => {
  const item = getInventoryByQR(qrCode);
  if (item) {
    return getOfficeById(item.officeId);
  }
  return undefined;
};
