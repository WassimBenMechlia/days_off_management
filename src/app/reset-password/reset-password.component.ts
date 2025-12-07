import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";

@Component({
  selector: "app-reset-password",
  templateUrl: "./reset-password.component.html",
  styleUrls: ["./reset-password.component.css"],
})
export class ResetPasswordComponent implements OnInit {
  form!: FormGroup;
  token = "";
  email = "";
  submitting = false;
  message = "";

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      password: ["", [Validators.required, Validators.minLength(6)]],
      confirm: ["", Validators.required],
    });
    this.route.queryParams.subscribe((p) => {
      this.token = p["token"] || "";
      this.email = p["email"] || "";
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    if (this.form.value.password !== this.form.value.confirm) {
      this.message = "Passwords do not match";
      return;
    }
    this.submitting = true;
    this.message = "";
    const payload = { token: this.token, password: this.form.value.password };
    this.http.post<any>("http://localhost:3000/auth/reset", payload).subscribe({
      next: (res) => {
        this.submitting = false;
        this.message = res && res.message ? res.message : "Password updated";
        this.router.navigate(["/login"]);
      },
      error: (err) => {
        this.submitting = false;
        this.message =
          err && err.error && err.error.message
            ? err.error.message
            : "Something went wrong";
      },
    });
  }
}
