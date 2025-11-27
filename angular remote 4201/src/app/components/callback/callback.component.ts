import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="callback-container">
      <div class="callback-card">
        <div class="app-header">
          <h1>🌐 Remote Demo App</h1>
          <p>OAuth 2.0 Callback Handler</p>
        </div>

        <div class="loading" *ngIf="!error">
          <div class="spinner"></div>
          <h2>🔐 Processing Remote App Authorization...</h2>
          <p>Completing OAuth flow for third-party application...</p>
          
          <div class="progress-steps">
            <div class="step" [class.active]="step >= 1">
              <span class="step-icon">✓</span>
              <span class="step-text">Authorization code received</span>
            </div>
            <div class="step" [class.active]="step >= 2">
              <span class="step-icon">🔄</span>
              <span class="step-text">Exchanging code for remote app token</span>
            </div>
            <div class="step" [class.active]="step >= 3">
              <span class="step-icon">👤</span>
              <span class="step-text">Loading user profile</span>
            </div>
            <div class="step" [class.active]="step >= 4">
              <span class="step-icon">✅</span>
              <span class="step-text">Remote app authentication complete</span>
            </div>
          </div>

          <div class="client-info">
            <p><strong>Client:</strong> remote-app</p>
            <p><strong>Port:</strong> 61044</p>
            <p><strong>Auth Server:</strong> localhost:1000</p>
          </div>
        </div>
        
        <div class="error" *ngIf="error">
          <div class="error-icon">❌</div>
          <h2>Remote App OAuth Error</h2>
          <p>{{ error }}</p>
          <button (click)="goToLogin()" class="retry-btn">
            Back to Remote App Login
          </button>
          
          <div class="error-details">
            <h4>🔍 Troubleshooting:</h4>
            <ul>
              <li>Ensure the OAuth server is running on port 1000</li>
              <li>Check that the remote-app client is configured</li>
              <li>Verify redirect URI matches http://localhost:61044/callback</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .callback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
    }

    .callback-card {
      background: white;
      padding: 3rem 2rem;
      border-radius: 15px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.1);
      text-align: center;
      max-width: 500px;
      width: 100%;
    }

    .app-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e9ecef;
    }

    .app-header h1 {
      color: #333;
      margin: 0 0 0.5rem 0;
      font-size: 1.5rem;
    }

    .app-header p {
      color: #666;
      margin: 0;
      font-style: italic;
    }

    .loading h2 {
      color: #333;
      margin: 1rem 0 0.5rem 0;
      font-size: 1.3rem;
    }

    .loading > p {
      color: #666;
      margin-bottom: 2rem;
      font-style: italic;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #007bff;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      animation: spin 1s linear infinite;
      margin: 0 auto 1.5rem auto;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .progress-steps {
      text-align: left;
      margin: 2rem 0;
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
    }

    .step {
      display: flex;
      align-items: center;
      padding: 0.7rem 0;
      color: #999;
      font-size: 0.95rem;
      transition: color 0.3s;
    }

    .step.active {
      color: #28a745;
      font-weight: 500;
    }

    .step-icon {
      margin-right: 0.8rem;
      width: 20px;
      text-align: center;
    }

    .client-info {
      background: #e8f5e8;
      padding: 1rem;
      border-radius: 6px;
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
    }

    .client-info p {
      margin: 0.3rem 0;
      color: #155724;
    }

    .error {
      color: #dc3545;
    }

    .error-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .error h2 {
      color: #dc3545;
      margin: 1rem 0;
      font-size: 1.3rem;
    }

    .error > p {
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.5;
      background: #f8d7da;
      padding: 1rem;
      border-radius: 6px;
      border: 1px solid #f5c6cb;
    }

    .retry-btn {
      background: #007bff;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      margin-bottom: 1.5rem;
    }

    .retry-btn:hover {
      background: #0056b3;
    }

    .error-details {
      background: #fff3cd;
      padding: 1rem;
      border-radius: 6px;
      border: 1px solid #ffeaa7;
      text-align: left;
    }

    .error-details h4 {
      margin: 0 0 0.8rem 0;
      color: #856404;
    }

    .error-details ul {
      margin: 0;
      padding-left: 1.2rem;
      color: #856404;
    }

    .error-details li {
      margin-bottom: 0.3rem;
      line-height: 1.4;
    }
  `]
})
export class CallbackComponent implements OnInit {
  error: string = '';
  step: number = 1;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    console.log('Remote app OAuth Callback component initialized');
    
    this.route.queryParams.subscribe(params => {
      console.log('Remote app callback params:', params);
      
      const code = params['code'];
      const state = params['state'];
      const error = params['error'];
      const errorDescription = params['error_description'];

      if (error) {
        this.error = `OAuth Error: ${error}${errorDescription ? ' - ' + errorDescription : ''}`;
        return;
      }

      if (code && state) {
        this.processAuthorizationCode(code, state);
      } else {
        this.error = 'Missing authorization code or state parameter. The OAuth flow was not completed properly.';
      }
    });
  }

  private processAuthorizationCode(code: string, state: string): void {
    try {
      this.step = 2; // Exchanging for token
      
      this.authService.handleCallback(code, state).subscribe({
        next: (tokenResponse) => {
          console.log('Remote app token response received:', tokenResponse);
          this.step = 3; // Loading profile
          
          // Process tokens and get user profile
          this.authService.processTokenResponse(tokenResponse);
          this.step = 4; // Complete
        },
        error: (error) => {
          console.error('Remote app token exchange failed:', error);
          this.error = `Failed to exchange authorization code for remote app: ${error.message}`;
        }
      });
    } catch (error: any) {
      console.error('Remote app callback processing error:', error);
      this.error = error.message || 'An unexpected error occurred during remote app OAuth callback processing';
    }
  }

  goToLogin(): void {
    this.authService.logout();
  }
}