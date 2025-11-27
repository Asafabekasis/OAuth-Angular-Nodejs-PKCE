import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(public authService: AuthService, private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.authService.currentUser.pipe(
      take(1),
      map(user => {
        if (user) {
          console.log('Remote app: User is authenticated, allowing access to protected route');
          return true;
        } else {
          console.log('Remote app: User not authenticated, redirecting to login');
          return this.router.createUrlTree(['/login']);
        }
      })
    );
  }
}