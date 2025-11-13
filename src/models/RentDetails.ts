export interface RentItem {
  id: number;
  status_: string;
  rent_details_id: number;
  tool_id: number;
}

export interface RentDetails {
  rentDetailsId: number;
  date_: string; 
  description: string;
  status: string;
  returnOn: Date | null;
  advance_amount:number | null;
  total: number;
  paymentStatus: string;
  customerId: number;
  userId: number;
  userOnReturn: number | null;
  toolItems: RentItem[];
}
