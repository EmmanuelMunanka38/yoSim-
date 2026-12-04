import { Module } from '@nestjs/common'; import { SimProfilesController } from './sim-profiles.controller';
@Module({controllers:[SimProfilesController]}) export class SimProfilesModule {}
