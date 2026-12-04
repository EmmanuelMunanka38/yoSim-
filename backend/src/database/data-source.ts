import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { WaitlistEntry } from '../modules/waitlist/waitlist.entity';
import { PartnershipApplication } from '../modules/partners/partners.entity';
import { ContactMessage } from '../modules/contact/contact.entity';
import { InitialSchema1764900000000 } from './migrations/1764900000000-InitialSchema';
export const dataSource = new DataSource({ type: 'postgres', url: process.env.DATABASE_URL, entities: [WaitlistEntry, PartnershipApplication, ContactMessage], migrations: [InitialSchema1764900000000], synchronize: false, logging: false });
