import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { CategoryComponent } from './category/category.component';
import { ProductComponent } from './product/product.component';
import { SupplierComponent } from './supplier/supplier.component';
import { StockComponent } from './stock/stock.component';
import { InvoiceComponent } from './inventory/invoice/invoice.component';
import { AllInvoiceComponent } from './all-invoice/all-invoice.component';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { RentingToolComponent } from './renting-tool/renting-tool.component';
import { ToolInventoryComponent } from './renting/tool-inventory/tool-inventory.component';
import { MonthlyReportComponent } from './monthly-report/monthly-report.component';

const routes: Routes = [
  //{ path: '', redirectTo: 'login', pathMatch: 'full' }, // default route
  { path: 'login', component: LoginComponent },
  { path: '', component: LoginComponent },
  { path: 'invoice/:id', component: InvoiceComponent },
  { path: 'allinvoices', component: AllInvoiceComponent },
  { path: 'allcustomer', component: CustomerListComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'category', component: CategoryComponent },
  { path: 'product', component: ProductComponent },
  { path: 'supplier', component: SupplierComponent },
  { path: 'stock', component: StockComponent },
  { path: 'tools', component: RentingToolComponent },
  { path: 'toolrent', component: ToolInventoryComponent },
  { path: 'mreport', component: MonthlyReportComponent },
  { path: '**', redirectTo: '' } 
];

@NgModule({
  
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
