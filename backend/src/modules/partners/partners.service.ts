import { ConflictException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { PartnershipApplication } from './partners.entity';
import { CreatePartnershipApplicationDto } from './dto/create-partners.dto';
@Injectable() export class PartnersService { constructor(private readonly db:DataSource) {} async create(dto:CreatePartnershipApplicationDto):Promise<{id:string;status:string}> {
  try { return await this.db.transaction(async manager => {
   const saved=await manager.save(PartnershipApplication,manager.create(PartnershipApplication,{organization:dto.organization.trim(),contactName:dto.contactName.trim(),email:dto.email.trim().toLowerCase(),message:dto.message.trim()}));
   await manager.query('INSERT INTO audit_logs (action, resource_type, resource_id) VALUES ($1,$2,$3)', ['partners.submitted','partnership_applications',saved.id]);
   return {id:saved.id,status:'received'};
  }); } catch(e) { if((e as {code?:string}).code==='23505') throw new ConflictException('Email already registered'); throw e; }
 } }
