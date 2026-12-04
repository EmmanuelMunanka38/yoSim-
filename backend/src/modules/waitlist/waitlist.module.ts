import { Module } from '@nestjs/common'; import { WaitlistController } from './waitlist.controller'; import { WaitlistService } from './waitlist.service';
@Module({controllers:[WaitlistController],providers:process.env.OPENAPI_ONLY?[{provide:WaitlistService,useValue:{}}]:[WaitlistService]}) export class WaitlistModule {}
