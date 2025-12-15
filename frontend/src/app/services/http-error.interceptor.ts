import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  constructor(private router: Router) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = '';
        
        if (error.error instanceof ErrorEvent) {
          // 客户端错误
          errorMessage = `客户端错误: ${error.error.message}`;
        } else {
          // 服务器端错误
          switch (error.status) {
            case 400:
              errorMessage = '请求参数错误';
              break;
            case 401:
              errorMessage = '未授权访问';
              // 可以在这里处理未授权访问，比如跳转到登录页面
              localStorage.removeItem('token');
              this.router.navigate(['/login']);
              break;
            case 403:
              errorMessage = '访问被禁止';
              break;
            case 404:
              errorMessage = '请求的资源不存在';
              break;
            case 500:
              errorMessage = '服务器内部错误';
              break;
            default:
              errorMessage = `服务器错误: ${error.status} - ${error.message}`;
          }
          
          // 如果服务器返回了错误信息，使用服务器的错误信息
          if (error.error && error.error.error) {
            errorMessage = error.error.error;
          } else if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
        }
        
        console.error('发生HTTP错误:', errorMessage);
        // 可以在这里显示错误消息给用户，比如使用 MatSnackBar 或其他通知组件
        // this.snackBar.open(errorMessage, '关闭', { duration: 3000 });
        
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}