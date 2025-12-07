import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";

@Component({
  selector: "app-forgot-password",
  templateUrl: "./forgot-password.component.html",
  styleUrls: ["./forgot-password.component.css"],
})
export class ForgotPasswordComponent implements OnInit {
  form!: FormGroup;
  submitting = false;
  message = "";

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.submitting = true;
    this.message = "";
    this.http
      .post<any>("http://localhost:3000/auth/forgot", {
        email: this.form.value.email,
      })
      .subscribe({
        next: (res) => {
          this.submitting = false;
          this.message =
            res && res.message
              ? res.message
              : "If the email exists, a reset link has been sent.";
        },
        error: (err) => {
          this.submitting = false;
          this.message =
            err && err.error && err.error.message
              ? err.error.message
              : "Something went wrong.";
        },
      });
  }
}
