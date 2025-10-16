import { Injectable, signal, computed } from '@angular/core';


@Injectable({ providedIn: 'root' })
export class BillingStore {

  //  Signals (state)
  discountId = signal<number | null>(null);
  discountAmount = signal<number | null>(null);
  customerId = signal<number | null>(null);
  customerName = signal<string | null>(null);
  cash = signal<number >(0);
  totalAmount = signal<number>(0);
  profit = computed(() => {
    const total = this.totalAmount();
    const nettotal = this.netTotalAmount() ?? 0;
    const saved = total - nettotal;
    return saved; 
  });


  netTotalAmount = computed(() => {
    const total = this.totalAmount();
    const discount = this.discountAmount() ?? 0;
    const net = total - discount;
    return net >= 0 ? net : 0; 
  });

   balance = computed(() => {
    const total = this.netTotal();
    const cash = this.cash() ?? 0;
    const balance = cash - total;
    return balance; 
  });


  //  Computed signal
  netTotal = computed(() => {
    const total = this.totalAmount() ?? 0;
    const discount = this.discountAmount() ?? 0;
    return total - discount;
  });

  //  Set customer details
  setCustomer(id: number, name: string): void {
    this.customerId.set(id);
    this.customerName.set(name);
  }

  //  Set discount details
  setDiscount(id: number, amount: number): void {
    this.discountId.set(id);
    this.discountAmount.set(amount);
  }

  setTotal(total:number){
    this.totalAmount.set(total);
  }

  setCash(amount:number){
    this.cash.set(amount);
  }

  getNetTotal(){
    return this.netTotal();
  }

  getTotal(){
    return this.totalAmount();
  }
  getCash(){
    return this.cash();
  }

  getDiscountId(){
    return this.discountId();
  }


  getBalance(){
    return this.balance();
  }
  getProfit(){
    return this.profit();
  }

  //  Get all values as object
  get(): any {
    return {
      discountId: this.discountId(),
      discountAmount: this.discountAmount(),
      customerId: this.customerId(),
      customerName: this.customerName(),
      cash: this.cash(),
      balance: this.balance(),
      profit: this.profit(),
    };
  }

   getDiscountAmount(): any {
    return this.discountAmount()
  }

    getCustomerName(): any {
      return this.customerName()
  }
     getCustomerId(): any {
      return this.customerId()
  }

  //  Reset all values
  reset(): void {
    this.discountId.set(null);
    this.discountAmount.set(null);
    this.customerId.set(null);
    this.customerName.set(null);
    this.cash.set(0);
  }
}
