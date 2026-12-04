import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEmpty, IsOptional, MaxLength } from 'class-validator';
export class CreateWaitlistDto { @ApiProperty({example:'you@example.com'}) @IsEmail() @MaxLength(320) email!: string; @IsOptional() @IsEmpty() website?: string; }
