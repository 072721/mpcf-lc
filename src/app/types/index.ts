export interface Office {
  id: string;
  name: string;
  code: string;
  description: string;
}

export interface InventoryItem {
  id: string;
  officeId: string;
  name: string;
  description: string;
  serialNumber: string;
  category: string;
  status: 'available' | 'in-use' | 'maintenance' | 'missing' | 'damaged';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  location: string;
  acquiredDate: string;
  lastUpdated: string;
  qrCode: string;
  quantity: number;
  assignedTo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'office-staff';
  officeId?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  itemId?: string;
  itemName?: string;
  timestamp: string;
  details: string;
}

export interface DashboardStats {
  totalItems: number;
  availableItems: number;
  inUseItems: number;
  maintenanceItems: number;
  missingItems: number;
  damagedItems: number;
}
