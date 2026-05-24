import { InputType, Field, PartialType } from '@nestjs/graphql'; 
import { CreateTicketInput } from './create-ticket.input'; 
import { TicketStatus } from '../entities/ticket.entity'; 
  
@InputType() 
export class UpdateTicketInput extends PartialType(CreateTicketInput) { 
  @Field(() => TicketStatus, { nullable: true }) 
  status?: TicketStatus; 
} 