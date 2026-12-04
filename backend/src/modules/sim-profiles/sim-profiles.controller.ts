import { Controller, Get } from '@nestjs/common'; import { ApiTags } from '@nestjs/swagger';
@ApiTags('sim-profiles') @Controller('sim-profiles') export class SimProfilesController { @Get('capabilities') capabilities() { return { status: 'prototype', message: 'SIM profile synchronization is not implemented.' }; } }
