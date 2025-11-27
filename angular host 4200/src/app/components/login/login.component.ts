import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="header">
          <h1>🔐 CustomAuth</h1>
          <p>Secure OAuth 2.0 Authentication</p>
        </div>
        
        <div class="oauth-section">
          <button (click)="startOAuth()" class="oauth-button" [disabled]="loading">
            <span class="button-icon">🚀</span>
            {{ loading ? 'Starting OAuth...' : 'Login with CustomAuth OAuth' }}
          </button>
          
          <div class="oauth-info">
            <h4>🔄 OAuth 2.0 Flow:</h4>
            <ol>
              <li>Click "Login with CustomAuth OAuth"</li>
              <li>You'll be redirected to our authorization server</li>
              <li>Enter your credentials securely</li>
              <li>Grant permission to this application</li>
              <li>Get redirected back with secure access token</li>
            </ol>
          </div>
        </div>
        
        <div class="divider">
          <span>OR</span>
        </div>
        
        <div class="register-section">
          <p>Need an account?</p>
          <a routerLink="/register" class="register-link">Create Account</a>
        </div>
        
        <div class="demo-info">
          <h4>🎯 Demo Information:</h4>
          <p>This demonstrates a proper OAuth 2.0 Authorization Code flow with:</p>
          <ul>
            <li>✅ Secure authorization server</li>
            <li>🔒 Client credentials</li>
            <li>🎫 Authorization codes</li>
            <li>🔑 Access tokens</li>
            <li>🛡️ CSRF protection with state parameter</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .login-card {
      background: white;
      padding: 2.5rem;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
      width: 100%;
      max-width: 500px;
      animation: slideUp 0.5s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .header h1 {
      margin: 0 0 0.5rem 0;
      color: #333;
      font-size: 2rem;
      font-weight: 700;
    }

    .header p {
      margin: 0;
      color: #666;
      font-size: 1rem;
    }

    .oauth-section {
      margin-bottom: 2rem;
    }

    .oauth-button {
      width: 100%;
      padding: 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 1.5rem;
    }

    .oauth-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }

    .oauth-button:active {
      transform: translateY(0);
    }

    .oauth-button:disabled {
      background: #6c757d;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .button-icon {
      font-size: 1.2rem;
    }

    .oauth-info {
      background: #f8f9ff;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #667eea;
    }

    .oauth-info h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .oauth-info ol {
      margin: 0;
      padding-left: 1.2rem;
      color: #555;
    }

    .oauth-info li {
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }

    .divider {
      text-align: center;
      margin: 2rem 0;
      position: relative;
    }

    .divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #ddd;
    }

    .divider span {
      background: white;
      padding: 0 1rem;
      color: #666;
      font-weight: 500;
    }

    .register-section {
      text-align: center;
      margin-bottom: 2rem;
    }

    .register-section p {
      margin: 0 0 0.5rem 0;
      color: #666;
    }

    .register-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .register-link:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    .demo-info {
      background: #fff8e1;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #ffc107;
    }

    .demo-info h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .demo-info p {
      margin: 0 0 0.5rem 0;
      color: #555;
      line-height: 1.4;
    }

    .demo-info ul {
      margin: 0;
      padding-left: 1.2rem;
    }

    .demo-info li {
      margin-bottom: 0.4rem;
      color: #555;
      line-height: 1.4;
    }

    /* Responsive design */
    @media (max-width: 600px) {
      .login-container {
        padding: 10px;
      }

      .login-card {
        padding: 2rem;
      }

      .header h1 {
        font-size: 1.7rem;
      }

      .oauth-button {
        font-size: 1rem;
        padding: 0.9rem;
      }
    }
  `]
})
export class LoginComponent {
  loading = false;

  constructor(private authService: AuthService) {
    // Redirect to dashboard if already logged in
    if (this.authService.isAuthenticated) {
      window.location.href = '/dashboard';
    }
  }

  startOAuth(): void {
    this.loading = true;
    console.log('Starting OAuth 2.0 flow...');
    
    try {
      this.authService.startOAuthFlow();
    } catch (error) {
      console.error('Error starting OAuth:', error);
      this.loading = false;
      alert('Failed to start OAuth flow. Please try again.');
    }
  }
}