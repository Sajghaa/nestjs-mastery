import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('3. [Interceptor] Before hitting the controller...');

    const now = Date.now();
    return next
      .handle()
      .pipe(
        tap(() => console.log(`5. [Interceptor] After controller... Request took ${Date.now() - now}ms`)),
      );
  }
}
