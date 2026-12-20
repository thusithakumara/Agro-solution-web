export interface SaleModel {
  sale_id: number;
  date_: string; // ISO date string
  quantity: number;
  status_: string;
  user_user_id: number;
  product_id: number;
  total :number;
  invoice_invoice_id: number;
  inventoryId: number;
}

export interface InvoiceModel {
  invoice_id: number;
  invoice_number: string;
  date_: string;
  total: number;
  discount: number;
  discounted_total: number;
  status_: string;
  customer_profit: number;
  user_user_id: number;
  customer_customer_id: number;
  discount_id: any;
  status_rason:string;
}

export interface InvoiceRequestModel {
  sales: SaleModel[];
  invoice: InvoiceModel;
}