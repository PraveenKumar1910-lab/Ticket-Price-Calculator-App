export interface Museum {
  id: string;
  name: string;
  image: string;
  description: string;
  adultPrice: number;
  childPrice: number;
  seniorPrice: number;
}

export interface TicketSelection {
  museumId: string;
  adultCount: number;
  childCount: number;
  seniorCount: number;
  visitDate: string;
}

export interface PriceSummary {
  adultSubtotal: number;
  childSubtotal: number;
  seniorSubtotal: number;
  totalTickets: number;
  grandTotal: number;
  discount: number;
  finalTotal: number;
}

export type AppScreen = 'home' | 'select' | 'tickets' | 'summary';
