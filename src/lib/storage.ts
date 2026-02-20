export type LeadStatus = 'new' | 'contacted' | 'completed' | 'cancelled';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  status: LeadStatus;
  createdAt: string;
}

export interface AnalyticsData {
  pageViews: number;
  bookingsCreated: number;
  totalRevenuePotential: number; // calculated roughly based on service
}

export const isBrowser = () => typeof window !== 'undefined';

const LEADS_KEY = 'barbershop_leads';
const ANALYTICS_KEY = 'barbershop_analytics';

export function getLeads(): Lead[] {
  if (!isBrowser()) return [];
  const data = localStorage.getItem(LEADS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveLead(leadData: Omit<Lead, 'id' | 'createdAt' | 'status'>): Lead {
  if (!isBrowser()) return null as any;
  const leads = getLeads();
  const newLead: Lead = {
    ...leadData,
    id: Math.random().toString(36).substring(2, 9),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  leads.push(newLead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  
  // Update analytics when a booking is created
  const analytics = getAnalytics();
  analytics.bookingsCreated += 1;
  
  // Rough revenue potential estimation
  let price = 30; // default
  if (leadData.service.toLowerCase().includes('haircut')) price = 45;
  if (leadData.service.toLowerCase().includes('beard')) price = 25;
  if (leadData.service.toLowerCase().includes('premium') || leadData.service.toLowerCase().includes('full')) price = 70;
  
  analytics.totalRevenuePotential += price;
  saveAnalytics(analytics);
  
  return newLead;
}

export function updateLeadStatus(id: string, status: LeadStatus): void {
  if (!isBrowser()) return;
  const leads = getLeads();
  const leadIndex = leads.findIndex(l => l.id === id);
  if (leadIndex !== -1) {
    leads[leadIndex].status = status;
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  }
}

export function deleteLead(id: string): void {
  if (!isBrowser()) return;
  const leads = getLeads();
  const filtered = leads.filter(l => l.id !== id);
  localStorage.setItem(LEADS_KEY, JSON.stringify(filtered));
}

export function getAnalytics(): AnalyticsData {
  if (!isBrowser()) return { pageViews: 0, bookingsCreated: 0, totalRevenuePotential: 0 };
  const data = localStorage.getItem(ANALYTICS_KEY);
  return data ? JSON.parse(data) : { pageViews: 0, bookingsCreated: 0, totalRevenuePotential: 0 };
}

export function saveAnalytics(data: AnalyticsData): void {
  if (!isBrowser()) return;
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
}

export function recordPageView(): void {
  if (!isBrowser()) return;
  
  // Only record page view once per session to avoid inflation during dev/reloads, 
  // but for simplicity we'll just increment here, using sessionStorage as a basic guard
  if (!sessionStorage.getItem('page_viewed')) {
    const analytics = getAnalytics();
    analytics.pageViews += 1;
    saveAnalytics(analytics);
    sessionStorage.setItem('page_viewed', 'true');
  }
}

// Dummy data generator for empty states
export function seedDummyData() {
  if (!isBrowser()) return;
  const leads = getLeads();
  if (leads.length === 0) {
    saveLead({
      name: "John Doe",
      email: "john@example.com",
      phone: "555-0101",
      service: "Premium Haircut & Beard",
      date: new Date().toISOString().split('T')[0],
      time: "10:00"
    });
    saveLead({
      name: "Mike Smith",
      email: "mike@example.com",
      phone: "555-0202",
      service: "Standard Haircut",
      date: new Date().toISOString().split('T')[0],
      time: "14:30"
    });
    // set one to completed manually
    const all = getLeads();
    if(all.length > 0) {
      updateLeadStatus(all[0].id, 'completed');
    }
    
    const analytics = getAnalytics();
    analytics.pageViews += 45;
    saveAnalytics(analytics);
  }
}
