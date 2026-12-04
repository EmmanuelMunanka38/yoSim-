import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity('waitlist_entries') export class WaitlistEntry { @PrimaryGeneratedColumn('uuid') id!: string; @Column({type:'varchar',unique:true,length:320}) email!: string; @CreateDateColumn({name:'created_at',type:'timestamptz'}) createdAt!: Date; }
