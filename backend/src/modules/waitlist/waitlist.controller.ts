import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CreateWaitlistDto } from './dto/create-waitlist.dto';
import { WaitlistService } from './waitlist.service';
@ApiTags('waitlist') @Controller('waitlist') export class WaitlistController { constructor(private readonly service:WaitlistService) {} @Post() @Throttle({default:{limit:5,ttl:60000}}) @ApiOperation({summary:'Join the waitlist'}) create(@Body() body:CreateWaitlistDto) { return this.service.register(body); } }
