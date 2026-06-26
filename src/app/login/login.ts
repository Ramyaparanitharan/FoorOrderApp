import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ ReactiveFormsModule, NgIf ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  userForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      if (this.userForm.value.name == "admin" && this.userForm.value.email == "admin123@gmail.com")
      {
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/fooddetail']);
      }
    }
  }
}
