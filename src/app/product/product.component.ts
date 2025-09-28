import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
products: any[] = [];

 product: any = {
    id: '',
    name: '',
    description: '',
    status_: 'Active',
    stock_price: '',
    selling_price: '',
    product_code: '',
    org_code: '',
    mfd_date: '',
    exp_date: '',
    unit_description: '',
    is_loose_product: false,
    category_category_id: ''
  };


  onSubmit(form: any) {
    if (form.invalid) return;

    // Save the product in the component variable
    this.products.push({ ...this.product });

    alert('Product added successfully!');

    // Reset the form and product object
    form.resetForm({
      status_: 'Active',
      is_loose_product: false
    });
  }
}
