import { Module } from '@nestjs/common'; import { PartnersController } from './partners.controller'; import { PartnersService } from './partners.service';
@Module({controllers:[PartnersController],providers:process.env.OPENAPI_ONLY?[{provide:PartnersService,useValue:{}}]:[PartnersService]}) export class PartnersModule {}
