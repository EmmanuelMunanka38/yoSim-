import { ConflictException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { WaitlistEntry } from './waitlist.entity';
import { CreateWaitlistDto } from './dto/create-waitlist.dto';
@Injectable() export class WaitlistService { constructor(private readonly db:DataSource) {} async register(dto:CreateWaitlistDto):Promise<{id:string;status:string}> {
  try { return await this.db.transaction(async manager => {
   const saved=await manager.save(WaitlistEntry,manager.create(WaitlistEntry,{email:dto.email.trim().toLowerCase()}));
   await manager.query('INSERT INTO audit_logs (action, resource_type, resource_id) VALUES ($1,$2,$3)', ['waitlist.registered','waitlist_entries',saved.id]);
   return {id:saved.id,status:'registered'};
  }); } catch(e) { if((e as {code?:string}).code==='23505') throw new ConflictException('Email already registered'); throw e; }
 } }
