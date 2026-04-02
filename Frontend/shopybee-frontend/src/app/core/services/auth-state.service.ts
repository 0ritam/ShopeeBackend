import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { User } from '../models/user.model';

interface JwtPayload {
  sub: string;
  iat: number;
  exp: number;
}

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly TOKEN_KEY = 'shopybee_jwt';
  private readonly USER_KEY = 'shopybee_user';

  private currentUserSubject = new BehaviorSubject<User | null>(this.loadUserFromStorage());
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasValidToken());

  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();
  isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  get token(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(token: string, user: User): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    const { password, ...safeUser } = user as User & { password?: string };
    localStorage.setItem(this.USER_KEY, JSON.stringify(safeUser));
    this.currentUserSubject.next(safeUser as User);
    this.isAuthenticatedSubject.next(true);
  }

  loginWithToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      const partialUser: User = {
        id: 0,
        email: decoded.sub,
        name: decoded.sub.split('@')[0],
        phone: ''
      };
      localStorage.setItem(this.USER_KEY, JSON.stringify(partialUser));
      this.currentUserSubject.next(partialUser);
      this.isAuthenticatedSubject.next(true);
    } catch {
      this.logout();
    }
  }

  updateUser(user: User): void {
    const { password, ...safeUser } = user as User & { password?: string };
    localStorage.setItem(this.USER_KEY, JSON.stringify(safeUser));
    this.currentUserSubject.next(safeUser as User);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  private hasValidToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) return false;
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  private loadUserFromStorage(): User | null {
    const data = localStorage.getItem(this.USER_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }
}
