import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NavbarComponent } from './navbar/navbar.component';
import { CategoryComponent } from './category/category.component';
import { ProductComponent } from './product/product.component';
import { StockComponent } from './stock/stock.component';
import { SupplierComponent } from './supplier/supplier.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { CartComponent } from './inventory/cart/cart.component';
import { ProductListComponent } from './inventory/product-list/product-list.component';
import { UtilityComponent } from './inventory/utility/utility.component';
import { OrderSummaryComponent } from './inventory/order-summary/order-summary.component';
import { InvoiceComponent } from './inventory/invoice/invoice.component';
import { CustomerComponent } from './customer/customer.component';
import { AllInvoiceComponent } from './all-invoice/all-invoice.component';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { RentingToolComponent } from './renting-tool/renting-tool.component';
import { ToolInventoryComponent } from './renting/tool-inventory/tool-inventory.component';
import { AllToolsComponent } from './renting/all-tools/all-tools.component';
import { RentedToolListComponent } from './renting/rented-tool-list/rented-tool-list.component';
import { ToolCartComponent } from './renting/tool-cart/tool-cart.component';
import { SelectCustomerComponent } from './select-customer/select-customer.component';
import { MoreActionsComponent } from './more-actions/more-actions.component';
import { CustomerInvoiceLitsComponent } from './customer-invoice-lits/customer-invoice-lits.component';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    NavbarComponent,
    CategoryComponent,
    ProductComponent,
    StockComponent,
    SupplierComponent,
    CartComponent,
    ProductListComponent,
    UtilityComponent,
    OrderSummaryComponent,
    InvoiceComponent,
    CustomerComponent,
    AllInvoiceComponent,
    CustomerListComponent,
    RentingToolComponent,
    ToolInventoryComponent,
    AllToolsComponent,
    RentedToolListComponent,
    ToolCartComponent,
    SelectCustomerComponent,
    MoreActionsComponent,
    CustomerInvoiceLitsComponent,
    CustomerInvoiceLitsComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    NgbModule,

],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
