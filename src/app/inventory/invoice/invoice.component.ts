import { Component } from '@angular/core';

@Component({
  selector: 'app-invoice',
  standalone: false,
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.scss'
})
export class InvoiceComponent {
   today = new Date();
  invoiceNo = Math.floor(Math.random() * 10000);
  paymentType = 'Cash';
  
  customerName = 'John Doe';
  customerPhone = '+94 771234567';
  customerAddress = 'Colombo, Sri Lanka';

  discountAmount = 50;
  cash = 1000;

  items = [
    { name: 'Product A', qty: 2, price: 500 },
    { name: 'Product B', qty: 1, price: 300 },
  ];

  getSubTotal() {
    return this.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  }

  getNetTotal() {
    return this.getSubTotal() - this.discountAmount;
  }

  getBalance() {
    return this.cash - this.getNetTotal();
  }
}
