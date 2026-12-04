import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import type { Response, Request } from 'express';
@Catch() export class ApiExceptionFilter implements ExceptionFilter {
 private readonly logger = new Logger(ApiExceptionFilter.name);
 catch(exception: unknown, host: ArgumentsHost): void {
  const ctx=host.switchToHttp(); const res=ctx.getResponse<Response>(); const req=ctx.getRequest<Request>();
  const status=exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
  const body=exception instanceof HttpException ? exception.getResponse() : 'Internal server error';
  if(status>=500) this.logger.error('Unhandled API error');
  res.status(status).json({statusCode:status,error:HttpStatus[status] ?? 'Error',message:typeof body==='string' ? body : (body as {message?:string|string[]}).message ?? 'Request failed',path:req.path,timestamp:new Date().toISOString()});
 }
}
