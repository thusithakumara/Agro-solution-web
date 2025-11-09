export interface RentItem {
  id: number;
  status_: string;
  rent_details_id: string;
  tool_id: number;
}

export interface RentDetails {
  rentDetailsId: number;
  date: string; 
  description: string;
  status: string;
  returnOn: string;
  total: number;
  paymentStatus: string;
  retingToolId: number;
  customerId: number;
  userId: number;
  userOnReturn: number;
  toolItems: RentItem[];
}
