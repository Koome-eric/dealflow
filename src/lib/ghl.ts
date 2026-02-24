'use server';

import { GHLContact } from "@/types";

/**
 * @fileOverview Server-side utility for GoHighLevel API interactions.
 * In a real production environment, these functions would call the GHL REST API
 * using the GHL_API_KEY and GHL_LOCATION_ID environment variables.
 */

const GHL_API_KEY = process.env.GHL_API_KEY;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;

// Mock data for initial development
const MOCK_CONTACTS: GHLContact[] = [
  { id: 'ghl_1', firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '555-0101' },
  { id: 'ghl_2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '555-0102' },
  { id: 'ghl_3', firstName: 'Robert', lastName: 'Johnson', email: 'robert@example.com', phone: '555-0103' },
  { id: 'ghl_4', firstName: 'Michael', lastName: 'Brown', email: 'michael@brown.com', phone: '555-0104' },
];

export async function getContacts(): Promise<GHLContact[]> {
  console.log(`Fetching contacts for location: ${GHL_LOCATION_ID}`);
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_CONTACTS), 500));
}

export async function getContactById(id: string): Promise<GHLContact | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const contact = MOCK_CONTACTS.find(c => c.id === id) || null;
      resolve(contact);
    }, 300);
  });
}

export async function searchContacts(query: string): Promise<GHLContact[]> {
  if (!query || query.length < 2) return [];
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

export async function getOpportunities(): Promise<any[]> {
  console.log(`Fetching opportunities for location: ${GHL_LOCATION_ID}`);
  return new Promise((resolve) => setTimeout(() => resolve([]), 500));
}

export async function sendEmailViaGHL(contactId: string, subject: string, body: string): Promise<boolean> {
  console.log(`[GHL API] Sending email to contact ${contactId}`);
  console.log(`Subject: ${subject}`);
  // Simulated API call delay
  return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
}
