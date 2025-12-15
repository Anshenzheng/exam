import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // 获取token
    const token = localStorage.getItem('token');
    
    // 如果有token且请求不是登录或注册接口，则添加Authorization头
    if (token && !this.isAuthRequest(request)) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    return next.handle(request);
  }
  
  private isAuthRequest(request: HttpRequest<any>): boolean {
    return request.url.includes('/api/auth/login') || request.url.includes('/api/auth/register');
  }
}