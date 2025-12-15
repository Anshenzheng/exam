import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    
    if (token) {
      // 用户已认证，允许访问
      return true;
    } else {
      // 用户未认证，重定向到登录页面
      this.router.navigate(['/login']);
      return false;
    }
  }
}