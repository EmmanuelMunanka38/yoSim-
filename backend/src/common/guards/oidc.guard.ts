import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { Request } from 'express';
@Injectable() export class OidcGuard implements CanActivate {
 async canActivate(context: ExecutionContext): Promise<boolean> {
  const {OIDC_ISSUER,OIDC_AUDIENCE,OIDC_JWKS_URL}=process.env;
  if(!OIDC_ISSUER || !OIDC_AUDIENCE || !OIDC_JWKS_URL) throw new UnauthorizedException('Authentication is not configured');
  const token=context.switchToHttp().getRequest<Request>().headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  if(!token) throw new UnauthorizedException('Bearer token required');
  try { const {payload}=await jwtVerify(token,createRemoteJWKSet(new URL(OIDC_JWKS_URL)),{issuer:OIDC_ISSUER,audience:OIDC_AUDIENCE}); context.switchToHttp().getRequest<Request & {identity?: unknown}>().identity=payload; return true; } catch { throw new UnauthorizedException('Invalid token'); }
 }
}
