import { describe, expect, it } from 'vitest'; import { validateEnv } from '../src/config/env';
describe('environment',()=>{it('rejects missing database settings',()=>expect(()=>validateEnv({CORS_ORIGINS:'http://localhost:8081'})).toThrow());});
