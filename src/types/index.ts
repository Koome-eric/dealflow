export type UserRole = 'Admin' | 'Agent' | 'Staff' | 'Coordinator';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  ghlLocationId?: string;
}

export type TransactionStatus = 'active' | 'closed' | 'cancelled';
export type DealType = 'cash' | 'financing' | 'other';

export interface Transaction {
  id: string;
  propertyAddress: string;
  propertyName?: string;
  dealType: DealType;
  listingDate: string;
  bindingDate: string;
  closingDate: string;
  dueDiligenceDeadline: string;
  earnestMoneyDeadline: string;
  appraisalDeadline?: string | null;
  status: TransactionStatus;
  ghlOpportunityId?: string;
  createdBy: string;
  createdAt: string;
}

export type ParticipantRole = 
  | 'Seller' 
  | 'Buyer' 
  | 'Listing Agent' 
  | 'Buyer Agent' 
  | 'Attorney' 
  | 'Coordinator';

export interface Participant {
  id: string;
  transactionId: string;
  ghlContactId: string;
  name: string;
  email: string;
  phone: string;
  role: ParticipantRole;
}

export interface Task {
  id: string;
  transactionId: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed';
  assignedRole: ParticipantRole;
  offsetFromDate?: {
    dateReference: string;
    offsetDays: number;
  };
  createdAt: string;
}

export interface Document {
  id: string;
  transactionId: string;
  fileName: string;
  fileUrl: string;
  category: string;
  uploadedAt: string;
}

export interface Activity {
  id: string;
  transactionId: string;
  type: 'email' | 'note' | 'update' | 'system';
  description: string;
  createdBy: string;
  createdAt: string;
}

export interface GHLContact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  tags?: string[];
}
