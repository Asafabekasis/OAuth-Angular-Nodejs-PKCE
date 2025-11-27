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
        <div class="loading" *ngIf="!error">
          <div class="spinner"></div>
          <h2>🔐 Processing Authorization...</h2>
          <p>Please wait while we complete your OAuth login...</p>
          <div class="progress-steps">
            <div class="step" [class.active]="step >= 1">✓ Authorization received</div>
            <div class="step" [class.active]="step >= 2">🔄 Exchanging for token</div>
            <div class="step" [class.active]="step >= 3">👤 Loading profile</div>
            <div class="step" [class.active]="step >= 4">✅ Complete</div>
          </div>
        </div>
        
        <div class="error" *ngIf="error">
          <div class="error-icon">❌</div>
          <h2>OAuth Error</h2>
          <p>{{ error }}</p>
          <button (click)="goToLogin()" class="retry-btn">
            Try Again
          </button>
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
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      text-align: center;
      max-width: 400px;
      width: 100%;
    }

    .loading h2 {
      color: #333;
      margin: 1rem 0 0.5rem 0;
    }

    .loading p {
      color: #666;
      margin-bottom: 2rem;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #007bff;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem auto;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .progress-steps {
      text-align: left;
      margin-top: 1.5rem;
    }

    .step {
      padding: 0.5rem 0;
      color: #999;
      font-size: 0.9rem;
      transition: color 0.3s;
    }

    .step.active {
      color: #28a745;
      font-weight: 500;
    }

    .error {
      color: #dc3545;
    }

    .error-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error h2 {
      color: #dc3545;
      margin: 1rem 0;
    }

    .error p {
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.5;
    }

    .retry-btn {
      background: #007bff;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
    }

    .retry-btn:hover {
      background: #0056b3;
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
    console.log('OAuth Callback component initialized');
    
    this.route.queryParams.subscribe(params => {
      console.log('Callback params:', params);
      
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
        this.error = 'Missing authorization code or state parameter. Please try logging in again.';
      }
    });
  }

  private processAuthorizationCode(code: string, state: string): void {
    try {
      this.step = 2; // Exchanging for token
      
      this.authService.handleCallback(code, state).subscribe({
        next: (tokenResponse) => {
          console.log('Token response received:', tokenResponse);
          this.step = 3; // Loading profile
          
          // Process tokens and get user profile
          this.authService.processTokenResponse(tokenResponse);
          this.step = 4; // Complete
        },
        error: (error) => {
          console.error('Token exchange failed:', error);
          this.error = `Failed to exchange authorization code: ${error.message}`;
        }
      });
    } catch (error: any) {
      console.error('Callback processing error:', error);
      this.error = error.message || 'An unexpected error occurred during OAuth callback processing';
    }
  }

  goToLogin(): void {
    this.authService.logout();
  }
}