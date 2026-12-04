import { Module } from '@nestjs/common'; import { ContactController } from './contact.controller'; import { ContactService } from './contact.service';
@Module({controllers:[ContactController],providers:process.env.OPENAPI_ONLY?[{provide:ContactService,useValue:{}}]:[ContactService]}) export class ContactModule {}
