import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <div class="app-info">
          <h1>🌐 Remote Demo App Dashboard</h1>
          <p class="app-description">Third-party OAuth client running on <strong>localhost:61044</strong></p>
        </div>
        <button class="btn-logout" (click)="logout()" [disabled]="logoutLoading">
          {{ logoutLoading ? 'Logging out...' : '🚪 Logout' }}
        </button>
      </header>

      <div class="dashboard-content">
        <div class="welcome-section">
          <div class="welcome-header">
            <h2>🎉 Welcome, {{ user?.name }}!</h2>
            <p class="success-message">
              Successfully authenticated via <strong>CustomAuth OAuth 2.0</strong>
            </p>
          </div>
          
          <div class="oauth-success-banner">
            <div class="banner-icon">✅</div>
            <div class="banner-content">
              <h3>OAuth 2.0 Integration Successful!</h3>
              <p>This remote application has successfully integrated with CustomAuth using the OAuth 2.0 Authorization Code flow.</p>
            </div>
          </div>
        </div>

        <div class="user-profile-section">
          <h3>👤 User Profile (from OAuth)</h3>
          <div class="profile-card" *ngIf="user">
            <div class="profile-field">
              <span class="field-label">📧 Email:</span>
              <span class="field-value">{{ user.email }}</span>
            </div>
            <div class="profile-field">
              <span class="field-label">👤 Name:</span>
              <span class="field-value">{{ user.name }}</span>
            </div>
            <div class="profile-field">
              <span class="field-label">🆔 User ID:</span>
              <span class="field-value">{{ user.id }}</span>
            </div>
            <div class="profile-field" *ngIf="user.created_at">
              <span class="field-label">📅 Member Since:</span>
              <span class="field-value">{{ user.created_at | date:'medium' }}</span>
            </div>
            <div class="profile-field" *ngIf="user.scope">
              <span class="field-label">🔐 OAuth Scope:</span>
              <span class="field-value scope">{{ user.scope }}</span>
            </div>
            <div class="profile-field" *ngIf="user.client_id">
              <span class="field-label">🏷️ Client ID:</span>
              <span class="field-value client-id">{{ user.client_id }}</span>
            </div>
          </div>
        </div>

        <div class="integration-details">
          <h3>🔧 Integration Details</h3>
          <div class="details-grid">
            <div class="detail-card">
              <h4>🌐 Remote Application</h4>
              <p><strong>Port:</strong> 61044</p>
              <p><strong>Client ID:</strong> remote-app</p>
              <p><strong>Type:</strong> Third-party OAuth client</p>
            </div>
            
            <div class="detail-card">
              <h4>🏠 Main Application</h4>
              <p><strong>Port:</strong> 4200</p>
              <p><strong>Client ID:</strong> main-app</p>
              <p><strong>Type:</strong> Primary CustomAuth app</p>
            </div>
            
            <div class="detail-card">
              <h4>🔐 OAuth Server</h4>
              <p><strong>Port:</strong> 1000</p>
              <p><strong>Endpoints:</strong> /oauth/authorize, /oauth/token</p>
              <p><strong>Type:</strong> Authorization server</p>
            </div>
          </div>
        </div>

        <div class="oauth-explanation">
          <h3>📚 What Just Happened?</h3>
          <div class="explanation-steps">
            <div class="step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4>Authorization Request</h4>
                <p>This remote app redirected you to the CustomAuth authorization server</p>
              </div>
            </div>
            <div class="step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4>User Authentication</h4>
                <p>You logged in securely on the authorization server (not this app)</p>
              </div>
            </div>
            <div class="step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4>Authorization Code</h4>
                <p>Server redirected back with a temporary authorization code</p>
              </div>
            </div>
            <div class="step">
              <div class="step-number">4</div>
              <div class="step-content">
                <h4>Token Exchange</h4>
                <p>This app exchanged the code for an access token securely</p>
              </div>
            </div>
            <div class="step">
              <div class="step-number">5</div>
              <div class="step-content">
                <h4>Resource Access</h4>
                <p>Now this app can access your profile using the access token</p>
              </div>
            </div>
          </div>
        </div>

        <div class="actions-section">
          <h3>🛠️ Available Actions</h3>
          <div class="action-buttons">
            <button class="action-btn primary" (click)="refreshProfile()">
              🔄 Refresh Profile
            </button>
            <button class="action-btn secondary" (click)="viewMainApp()">
              🏠 View Main App
            </button>
            <button class="action-btn info" (click)="viewTokenInfo()">
              🔑 Token Info
            </button>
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
      padding: 1.5rem 2rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px solid #007bff;
    }

    .app-info h1 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
    }

    .app-description {
      margin: 0.3rem 0 0 0;
      color: #666;
      font-size: 0.9rem;
    }

    .btn-logout {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 0.7rem 1.2rem;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .btn-logout:hover:not(:disabled) {
      background-color: #c82333;
    }

    .btn-logout:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .dashboard-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .welcome-section {
      margin-bottom: 2rem;
    }

    .welcome-header h2 {
      color: #333;
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
    }

    .success-message {
      color: #28a745;
      font-weight: 500;
      margin: 0 0 1.5rem 0;
    }

    .oauth-success-banner {
      background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
      color: white;
      padding: 2rem;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .banner-icon {
      font-size: 3rem;
      flex-shrink: 0;
    }

    .banner-content h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.3rem;
    }

    .banner-content p {
      margin: 0;
      opacity: 0.9;
      line-height: 1.4;
    }

    .user-profile-section, .integration-details, .oauth-explanation, .actions-section {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      margin-bottom: 2rem;
    }

    .user-profile-section h3, .integration-details h3, .oauth-explanation h3, .actions-section h3 {
      margin: 0 0 1.5rem 0;
      color: #333;
      font-size: 1.3rem;
    }

    .profile-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }

    .profile-field {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.8rem 0;
      border-bottom: 1px solid #e9ecef;
    }

    .profile-field:last-child {
      border-bottom: none;
    }

    .field-label {
      font-weight: 500;
      color: #333;
    }

    .field-value {
      color: #666;
      font-family: 'Courier New', monospace;
    }

    .field-value.scope, .field-value.client-id {
      background: #e8f5e8;
      padding: 0.3rem 0.6rem;
      border-radius: 4px;
      font-size: 0.9rem;
      color: #155724;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .detail-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #007bff;
    }

    .detail-card h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.1rem;
    }

    .detail-card p {
      margin: 0.3rem 0;
      color: #666;
      font-size: 0.9rem;
    }

    .explanation-steps {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .step {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .step-number {
      background: #007bff;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      flex-shrink: 0;
    }

    .step-content h4 {
      margin: 0 0 0.3rem 0;
      color: #333;
      font-size: 1rem;
    }

    .step-content p {
      margin: 0;
      color: #666;
      line-height: 1.4;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .action-btn {
      padding: 0.8rem 1.5rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .action-btn.primary {
      background: #007bff;
      color: white;
    }

    .action-btn.secondary {
      background: #6c757d;
      color: white;
    }

    .action-btn.info {
      background: #17a2b8;
      color: white;
    }

    .action-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    @media (max-width: 768px) {
      .dashboard-header {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
      
      .details-grid {
        grid-template-columns: 1fr;
      }
      
      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  logoutLoading = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    console.log('Remote app dashboard loaded with user:', this.user);
  }

  refreshProfile(): void {
    console.log('Refreshing profile for remote app...');
    this.authService.getUserProfile().subscribe({
      next: (user) => {
        this.user = user;
        console.log('Remote app profile refreshed:', user);
        alert('Profile refreshed successfully!');
      },
      error: (error) => {
        console.error('Failed to refresh profile:', error);
        alert('Failed to refresh profile: ' + error.message);
      }
    });
  }

  viewMainApp(): void {
    window.open('http://localhost:4200', '_blank');
  }

  viewTokenInfo(): void {
    const token = localStorage.getItem('access_token');
    if (token) {
      console.log('Access token:', token);
      alert('Token info logged to console. Check developer tools.');
    } else {
      alert('No access token found');
    }
  }

  logout(): void {
    this.logoutLoading = true;
    console.log('Remote app logging out...');
    this.authService.logout();
  }
}