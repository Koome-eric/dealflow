import { GHLContact } from "@/types";

const GHL_API_KEY = process.env.GHL_API_KEY;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;

// Mock data for initial development
const MOCK_CONTACTS: GHLContact[] = [
  { id: '1', firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '555-0101' },
  { id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '555-0102' },
  { id: '3', firstName: 'Robert', lastName: 'Johnson', email: 'robert@example.com', phone: '555-0103' },
  { id: '4', firstName: 'Michael', lastName: 'Brown', email: 'michael@brown.com', phone: '555-0104' },
];

export async function getContacts(): Promise<GHLContact[]> {
  // In a real implementation:
  // const res = await fetch(`https://services.leadconnectorhq.com/contacts/?locationId=${GHL_LOCATION_ID}`, {
  //   headers: { 'Authorization': `Bearer ${GHL_API_KEY}` }
  // });
  // return res.json();
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_CONTACTS), 500));
}

export async function searchContacts(query: string): Promise<GHLContact[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = MOCK_CONTACTS.filter(c => 
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
        c.email.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 300);
  });
}

export async function sendEmailViaGHL(contactId: string, subject: string, body: string): Promise<boolean> {
  console.log(`Sending email to ${contactId} via GHL API:`, { subject, body });
  return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
}