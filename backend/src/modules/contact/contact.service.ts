import { ConflictException, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ContactMessage } from './contact.entity';
import { CreateContactMessageDto } from './dto/create-contact.dto';
@Injectable() export class ContactService { constructor(private readonly db:DataSource) {} async create(dto:CreateContactMessageDto):Promise<{id:string;status:string}> {
  try { return await this.db.transaction(async manager => {
   const saved=await manager.save(ContactMessage,manager.create(ContactMessage,{name:dto.name.trim(),email:dto.email.trim().toLowerCase(),message:dto.message.trim()}));
   await manager.query('INSERT INTO audit_logs (action, resource_type, resource_id) VALUES ($1,$2,$3)', ['contact.submitted','contact_messages',saved.id]);
   return {id:saved.id,status:'received'};
  }); } catch(e) { if((e as {code?:string}).code==='23505') throw new ConflictException('Email already registered'); throw e; }
 } }
