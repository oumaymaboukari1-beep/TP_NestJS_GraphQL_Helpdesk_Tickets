import { ObjectType, Field, Int, registerEnumType } from '@nestjs/graphql'; 
  
export enum TicketPriority { 
  LOW = 'LOW', 
  MEDIUM = 'MEDIUM', 
  HIGH = 'HIGH', 
} 
  
export enum TicketStatus { 
  OPEN = 'OPEN', 
  IN_PROGRESS = 'IN_PROGRESS', 
  RESOLVED = 'RESOLVED', 
} 
  
registerEnumType(TicketPriority, { 
  name: 'TicketPriority', 
  description: 'Niveau de priorité du ticket', 
}); 
  
registerEnumType(TicketStatus, { 
  name: 'TicketStatus', 
  description: 'Statut courant du ticket', 
}); 
  
@ObjectType() 
export class Ticket { 
  @Field(() => Int) 
  id!: number; 
  
  @Field() 
  title!: string; 
  
  @Field() 
  description!: string; 
  
  @Field() 
  requesterName!: string; 
  
  @Field(() => TicketPriority) 
  priority!: TicketPriority; 
  
  @Field(() => TicketStatus) 
  status!: TicketStatus; 
  
  @Field() 
  createdAt!: Date; 
} 