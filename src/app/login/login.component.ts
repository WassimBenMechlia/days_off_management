import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "app/services/auth.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent implements OnInit {
  public loginForm!: FormGroup;

  constructor(
    private auth: AuthService,
    private router: Router,
    private formBuilder: FormBuilder,
    public http: HttpClient
  ) {}

  email = new FormControl("", [Validators.required, Validators.email]);

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ["", Validators.required],
      password: ["", Validators.required],
    });

    if (this.auth.isLoggedIn()) {
      this.router.navigate(["dashboard"]);
    }
  }

  onSubmit(): void {
    const payload = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password,
    };
    this.http.post<any>("http://localhost:3000/auth/login", payload).subscribe({
      next: (res) => {
        if (res && res.token) {
          this.auth.setToken(res.token);
          if (res.user) {
            sessionStorage.setItem("name", res.user.nom || "");
            sessionStorage.setItem("admins", String(res.user.admin_level || 0));
          }
          this.loginForm.reset();
          this.router.navigate(["/dashboard"]);
        } else {
          alert("Login failed");
        }
      },
      error: (err) => {
        if (err && err.error && err.error.message) alert(err.error.message);
        else alert("Something went wrong");
      },
    });
  }
}
