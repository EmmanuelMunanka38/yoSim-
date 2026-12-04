import type { LoggerService } from '@nestjs/common';
export class JsonLogger implements LoggerService {
  private write(level: string, message: unknown, context?: string) {
    process.stdout.write(JSON.stringify({ time: new Date().toISOString(), level, context, message: String(message) }) + '\n');
  }
  log(message: unknown, context?: string) { this.write('info', message, context); }
  warn(message: unknown, context?: string) { this.write('warn', message, context); }
  error(message: unknown, _trace?: string, context?: string) { this.write('error', message, context); }
  debug(message: unknown, context?: string) { this.write('debug', message, context); }
  verbose(message: unknown, context?: string) { this.write('trace', message, context); }
}
