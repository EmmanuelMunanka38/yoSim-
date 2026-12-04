import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { OidcGuard } from '../../common/guards/oidc.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
@ApiTags('admin') @ApiBearerAuth() @Controller('admin') @UseGuards(OidcGuard, RolesGuard) @Roles('admin')
export class AdminController { @Get('status') status() { return { status: 'available' }; } }
