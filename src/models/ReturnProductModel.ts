export interface ReturnProduct {
  productId: number;
  quantity: number;
}

export interface ReturnInvoiceRequest {
  invoiceId: number;
  returnProducts: ReturnProduct[];
}