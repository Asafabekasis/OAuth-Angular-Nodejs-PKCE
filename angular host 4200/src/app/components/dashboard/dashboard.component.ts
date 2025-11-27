import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>Welcome, {{ user?.name }}!</h1>
        <button class="btn-logout" (click)="logout()">
          {{ logoutLoading ? 'Logging out...' : 'Logout' }}
        </button>
      </header>

      <div class="dashboard-content">
        <div class="profile-section">
          <h2>User Profile</h2>
          
          <div class="user-info" *ngIf="!editMode">
            <p><strong>Name:</strong> {{ user?.name }}</p>
            <p><strong>Email:</strong> {{ user?.email }}</p>
            <p><strong>Member since:</strong> {{ user?.created_at | date:'medium' }}</p>
            <button class="btn-secondary" (click)="enableEditMode()">Edit Profile</button>
          </div>

          <form [formGroup]="profileForm" (ngSubmit)="updateProfile()" *ngIf="editMode">
            <div class="form-group">
              <label for="name">Full Name:</label>
              <input
                type="text"
                id="name"
                formControlName="name"
                class="form-control"
                [class.error]="profileForm.get('name')?.invalid && profileForm.get('name')?.touched"
              >
              <div class="error-message" *ngIf="profileForm.get('name')?.invalid && profileForm.get('name')?.touched">
                <small *ngIf="profileForm.get('name')?.errors?.['required']">Name is required</small>
              </div>
            </div>

            <div class="error-message" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>

            <div class="form-actions">
              <button 
                type="submit" 
                class="btn-primary"
                [disabled]="profileForm.invalid || updateLoading"
              >
                {{ updateLoading ? 'Updating...' : 'Update Profile' }}
              </button>
              <button type="button" class="btn-secondary" (click)="cancelEdit()">
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div class="stats-section">
          <h2>Account Statistics</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <h3>Profile Completeness</h3>
              <p class="stat-value">100%</p>
            </div>
            <div class="stat-card">
              <h3>Account Status</h3>
              <p class="stat-value active">Active</p>
            </div>
            <div class="stat-card">
              <h3>Login Sessions</h3>
              <p class="stat-value">1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .dashboard-header {
      background: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .dashboard-header h1 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
    }

    .btn-logout {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .btn-logout:hover {
      background-color: #c82333;
    }

    .dashboard-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      gap: 2rem;
      grid-template-columns: 1fr;
    }

    @media (min-width: 768px) {
      .dashboard-content {
        grid-template-columns: 2fr 1fr;
      }
    }

    .profile-section, .stats-section {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .profile-section h2, .stats-section h2 {
      margin: 0 0 1.5rem 0;
      color: #333;
      font-size: 1.25rem;
    }

    .user-info p {
      margin: 0.5rem 0;
      color: #555;
    }

    .user-info strong {
      color: #333;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #555;
      font-weight: 500;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }

    .form-control.error {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      margin-top: 0.25rem;
      font-size: 0.875rem;
    }

    .form-actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
      border: none;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-primary:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
      border: none;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
    }

    .stats-grid {
      display: grid;
      gap: 1rem;
      grid-template-columns: 1fr;
    }

    .stat-card {
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 6px;
      text-align: center;
    }

    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      margin: 0;
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }

    .stat-value.active {
      color: #28a745;
    }
  `]
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  editMode = false;
  profileForm: FormGroup;
  updateLoading = false;
  logoutLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {
    this.profileForm = this.formBuilder.group({
      name: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name
      });
    }
  }

  enableEditMode() {
    this.editMode = true;
    this.errorMessage = '';
  }

  cancelEdit() {
    this.editMode = false;
    this.errorMessage = '';
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name
      });
    }
  }

  updateProfile() {
    if (this.profileForm.invalid) {
      this.profileForm.get('name')?.markAsTouched();
      return;
    }

    this.updateLoading = true;
    this.errorMessage = '';

    const { name } = this.profileForm.value;

    this.authService.updateProfile(name).subscribe({
      next: (response: any) => {
        console.log('Profile updated:', response);
        this.user = response.user;
        this.editMode = false;
        this.updateLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = error.message;
        this.updateLoading = false;
      }
    });
  }

  logout() {
    this.logoutLoading = true;
    this.authService.logout();
    // No need to handle response since logout() returns void and handles navigation internally
  }
}