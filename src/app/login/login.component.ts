import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm: FormGroup;


constructor(private apiService: ApiService , private alertService:AlertService , private fb: FormBuilder , private router: Router){
   this.loginForm = this.fb.group({
      email: ['tkumara@gmail.com', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      remember: [false]
    });
}

 

  // easy access for form fields
  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
   
    if (this.loginForm.invalid) {
      this.alertService.ShowErrorMessage("Please fill email and password");
      return;
    }
    const { email, password, remember } = this.loginForm.value;
    let data ={
      email: email,
      password:  password,
    }

    this.login(data);
  }


  login(data:any){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.CreatePostRequestUnAuthorized("api/login/login" , data).subscribe({
      next: (response) => {
        localStorage.setItem("USER_DATA_ID", response.user_id);
        localStorage.setItem("USER_DATA_NAME", response.firstName);
        localStorage.setItem("USER_DATA_TOKEN", response.token);
        localStorage.setItem("USER_DATA", response);
        this.alertService.closeWaitMessage();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Invalid Email Or Password");
        console.error('Error in login:', err);
      }
    });
  }
}
