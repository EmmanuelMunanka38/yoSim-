import { Module } from '@nestjs/common'; import { HealthController } from './health.controller'; import { DataSource } from 'typeorm';
@Module({controllers:[HealthController],providers:process.env.OPENAPI_ONLY?[{provide:DataSource,useValue:{isInitialized:false}}]:[]}) export class HealthModule {}
