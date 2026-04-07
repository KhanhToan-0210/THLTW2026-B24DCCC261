export interface Destination {
  id: string;
  name: string;
  image: string;
  type: 'Biển' | 'Núi' | 'Thành phố';
  rating: number;
  description: string;
  duration: number; // Giờ
  costFood: number;
  costHotel: number;
  costTransport: number;
}

export interface ItineraryItem {
  id: string;
  destinationId: string;
  day: number; // Ngày thứ mấy trong lịch trình
}

export interface Trip {
  id: string;
  name: string;
  budget: number;
  items: ItineraryItem[];
}