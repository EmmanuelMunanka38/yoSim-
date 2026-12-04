import { Controller, Get } from '@nestjs/common'; import { ApiTags } from '@nestjs/swagger';
@ApiTags('devices') @Controller('devices') export class DevicesController { @Get('capabilities') capabilities() { return { status: 'prototype', message: 'Device synchronization is not implemented.' }; } }
