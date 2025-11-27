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
          <h1>🌐 Remote Demo App</h1>
          <p class="subtitle">Third-Party OAuth Integration</p>
        </div>
        
        <div class="demo-banner">
          <div class="banner-icon">🎯</div>
          <div class="banner-content">
            <h3>This is a Demo Third-Party Application</h3>
            <p>Running on <strong>localhost:61044</strong> - demonstrating how external applications can integrate with CustomAuth OAuth 2.0</p>
          </div>
        </div>
        
        <div class="oauth-section">
          <button (click)="startOAuth()" class="oauth-button" [disabled]="loading">
            <span class="button-icon">🔐</span>
            {{ loading ? 'Connecting to CustomAuth...' : 'Login with CustomAuth OAuth' }}
          </button>
          
          <div class="oauth-details">
            <h4>🔄 OAuth 2.0 Integration:</h4>
            <div class="client-info">
              <p><strong>Client ID:</strong> <code>remote-app</code></p>
              <p><strong>Redirect URI:</strong> <code>http://localhost:61044/callback</code></p>
              <p><strong>Scope:</strong> <code>read</code></p>
              <p><strong>Auth Server:</strong> <code>http://localhost:1000</code></p>
            </div>
          </div>
        </div>
        
        <div class="flow-explanation">
          <h4>🚀 What happens when you click login:</h4>
          <ol>
            <li>Redirect to CustomAuth authorization server</li>
            <li>Enter your credentials <em>(same as main app)</em></li>
            <li>Grant permission to this remote app</li>
            <li>Get redirected back with authorization code</li>
            <li>Exchange code for access token</li>
            <li>Access your profile data securely</li>
          </ol>
        </div>
        
        <div class="comparison">
          <div class="comparison-item">
            <h5>🏠 Main App (Port 4200)</h5>
            <p>Primary CustomAuth application</p>
          </div>
          <div class="comparison-item active">
            <h5>🌐 Remote App (Port 61044)</h5>
            <p>Third-party OAuth client</p>
          </div>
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
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
    }

    .login-card {
      background: white;
      padding: 2.5rem;
      border-radius: 15px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.1);
      max-width: 500px;
      width: 100%;
    }

    .header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .header h1 {
      color: #333;
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
    }

    .subtitle {
      color: #666;
      margin: 0;
      font-style: italic;
    }

    .demo-banner {
      background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 10px;
      margin-bottom: 2rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .banner-icon {
      font-size: 2rem;
      flex-shrink: 0;
    }

    .banner-content h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.1rem;
    }

    .banner-content p {
      margin: 0;
      opacity: 0.9;
      line-height: 1.4;
    }

    .oauth-button {
      width: 100%;
      padding: 15px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-bottom: 2rem;
      transition: background-color 0.3s;
    }

    .oauth-button:hover:not(:disabled) {
      background: #0056b3;
    }

    .oauth-button:disabled {
      background: #6c757d;
      cursor: not-allowed;
    }

    .button-icon {
      font-size: 18px;
    }

    .oauth-details {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }

    .oauth-details h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1rem;
    }

    .client-info {
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
    }

    .client-info p {
      margin: 0.5rem 0;
      color: #555;
    }

    .client-info strong {
      color: #333;
    }

    .client-info code {
      background: #e9ecef;
      padding: 2px 6px;
      border-radius: 3px;
      color: #e83e8c;
    }

    .flow-explanation {
      background: #e8f5e8;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }

    .flow-explanation h4 {
      margin: 0 0 1rem 0;
      color: #155724;
    }

    .flow-explanation ol {
      margin: 0;
      padding-left: 1.2rem;
      line-height: 1.6;
    }

    .flow-explanation li {
      margin-bottom: 0.3rem;
      color: #155724;
    }

    .comparison {
      display: flex;
      gap: 1rem;
    }

    .comparison-item {
      flex: 1;
      padding: 1rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      text-align: center;
    }

    .comparison-item.active {
      border-color: #007bff;
      background: #f0f8ff;
    }

    .comparison-item h5 {
      margin: 0 0 0.5rem 0;
      color: #333;
    }

    .comparison-item p {
      margin: 0;
      font-size: 0.9rem;
      color: #666;
    }

    .comparison-item.active p {
      color: #0056b3;
      font-weight: 500;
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
    console.log('Remote app: Starting OAuth 2.0 flow...');
    
    try {
      this.authService.startOAuthFlow();
    } catch (error) {
      console.error('Error starting OAuth:', error);
      this.loading = false;
      alert('Failed to start OAuth flow. Please try again.');
    }
  }
}