import { Module } from '@nestjs/common'; import { AdminController } from './admin.controller'; import { OidcGuard } from '../../common/guards/oidc.guard'; import { RolesGuard } from '../../common/guards/roles.guard';
@Module({controllers:[AdminController],providers:[OidcGuard,RolesGuard]}) export class AdminModule {}
