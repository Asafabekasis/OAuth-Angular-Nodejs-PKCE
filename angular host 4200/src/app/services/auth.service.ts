import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface User {
  id: string;
  email: string;
  name: string;
  created_at?: string;
  scope?: string;
  client_id?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:1000';
  private clientId = 'main-app';
  private clientSecret = 'main-app-secret-2024';
  private redirectUri = 'http://localhost:4200/callback';
  
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient, private router: Router) {
    const storedUser = sessionStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
    
    // Check if we have a valid token on service initialization
    this.checkExistingToken();
  }

  private checkExistingToken(): void {
    const token = sessionStorage.getItem('access_token');
    if (token) {
      this.getUserProfile().subscribe({
        next: (user) => this.currentUserSubject.next(user),
        error: () => this.logout()
      });
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private getToken(): string | null {
    return sessionStorage.getItem('access_token');
  }

  private getHttpHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    });
  }

  // OAuth 2.0 Authorization Code Flow

  // Step 1: Start OAuth flow by redirecting to authorization server (with PKCE)
  async startOAuthFlow(): Promise<void> {
    const state = this.generateRandomString();
    const codeVerifier = this.generateCodeVerifier();
    const codeChallenge = await this.generateCodeChallenge(codeVerifier);
    
    // Store state and code verifier for later verification
    sessionStorage.setItem('oauth_state', state);
    sessionStorage.setItem('pkce_code_verifier', codeVerifier);
    
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      response_type: 'code',
      scope: 'read',
      state: state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256'
    });

    // Get authorization URL from server
    this.http.get(`${this.apiUrl}/oauth/authorize?${params.toString()}`)
      .subscribe({
        next: (response: any) => {
          console.log('OAuth flow started with PKCE:', response);
          // Redirect to OAuth authorization server
          window.location.href = response.authorization_url;
        },
        error: (error) => {
          console.error('Error starting OAuth flow:', error);
          alert('Failed to start OAuth flow');
        }
      });
  }

  // Step 2: Handle OAuth callback with authorization code (with PKCE)
  handleCallback(code: string, state: string): Observable<TokenResponse> {
    const storedState = sessionStorage.getItem('oauth_state');
    const codeVerifier = sessionStorage.getItem('pkce_code_verifier');
    
    if (state !== storedState) {
      sessionStorage.removeItem('oauth_state');
      sessionStorage.removeItem('pkce_code_verifier');
      throw new Error('Invalid state parameter - possible CSRF attack');
    }
    
    if (!codeVerifier) {
      throw new Error('Code verifier not found - PKCE validation failed');
    }
    
    sessionStorage.removeItem('oauth_state');
    sessionStorage.removeItem('pkce_code_verifier');
    
    const tokenData = {
      grant_type: 'authorization_code',
      code: code,
      client_id: this.clientId,
      client_secret: this.clientSecret,
      redirect_uri: this.redirectUri,
      code_verifier: codeVerifier
    };

    return this.http.post<TokenResponse>(`${this.apiUrl}/oauth/token`, tokenData);
  }

  // Step 3: Process token response and get user info
  processTokenResponse(tokenResponse: TokenResponse): void {
    sessionStorage.setItem('access_token', tokenResponse.access_token);
    if (tokenResponse.refresh_token) {
      sessionStorage.setItem('refresh_token', tokenResponse.refresh_token);
    }
    
    console.log('Tokens stored, getting user profile...');
    
    // Get user profile using the access token
    this.getUserProfile().subscribe({
      next: (user: User) => {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
        console.log('User profile loaded:', user);
        this.router.navigate(['/dashboard']);
      },
      error: (error: any) => {
        console.error('Failed to get user profile:', error);
        this.logout();
      }
    });
  }

  // Get user profile using OAuth access token
  getUserProfile(): Observable<User> {
    const headers = this.getHttpHeaders();
    
    return this.http.get<User>(`${this.apiUrl}/api/user/profile`, { headers })
      .pipe(catchError(this.handleError));
  }

  // Register new user (basic registration, not OAuth)
  register(email: string, password: string, name: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, {
      email: email.toLowerCase(),
      password,
      name
    }).pipe(catchError(this.handleError));
  }

  // Update user profile (OAuth protected)
  updateProfile(name: string): Observable<{ message: string; user: User }> {
    return this.http.put<{ message: string; user: User }>(`${this.apiUrl}/auth/profile`, {
      name
    }, { headers: this.getHttpHeaders() })
    .pipe(
      map(response => {
        if (response.user) {
          sessionStorage.setItem('currentUser', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
        return response;
      }),
      catchError(this.handleError)
    );
  }

  // Logout - clear all OAuth tokens and user data
  logout(): void {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('oauth_state');
    sessionStorage.removeItem('pkce_code_verifier');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  // Utility function to generate random state for OAuth
  private generateRandomString(): string {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }

  // PKCE Helper Functions
  private generateCodeVerifier(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return this.base64UrlEncode(array);
  }

  private async generateCodeChallenge(verifier: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return this.base64UrlEncode(new Uint8Array(hash));
  }

  private base64UrlEncode(array: Uint8Array): string {
    return btoa(String.fromCharCode(...array))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }

  private handleError(error: any) {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error?.error_description) {
      errorMessage = error.error.error_description;
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    console.error('Auth Service Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}