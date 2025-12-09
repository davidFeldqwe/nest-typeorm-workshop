// TODO: Import Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger from '@nestjs/common'
// TODO: Import Observable from 'rxjs'
// TODO: Import tap from 'rxjs/operators'

/**
 * Logging Interceptor
 * 
 * Interceptors can add extra logic before/after route handler execution.
 * 
 * This interceptor should log:
 * - The incoming request (method, URL)
 * - The response time
 */
// TODO: Add @Injectable() decorator
// TODO: Implement NestInterceptor interface
export class LoggingInterceptor {
  // TODO: Create a Logger instance
  // Hint: Use new Logger(LoggingInterceptor.name)

  /**
   * Intercept method that wraps the route handler execution
   * 
   * TODO: Implement intercept method
   * Hint: Use context.switchToHttp().getRequest() to get the request
   * Hint: Extract method and url from request
   * Hint: Record start time with Date.now()
   * Hint: Log incoming request using this.logger.log()
   * Hint: Return next.handle().pipe() with tap() operator
   * Hint: Calculate response time and log it in tap()
   */
  intercept(context: any, next: any): any {
    // TODO: Implement logging logic
    throw new Error('TODO: Implement intercept() method');
  }
}

