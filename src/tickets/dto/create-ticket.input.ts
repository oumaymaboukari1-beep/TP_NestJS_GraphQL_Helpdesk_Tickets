import { InputType, Field } from '@nestjs/graphql'; 
import { TicketPriority } from '../entities/ticket.entity'; 
  
@InputType() 
export class CreateTicketInput { 
  @Field() 
  title!: string; 
  
  @Field() 
  description!: string; 
  
  @Field() 
  requesterName!: string; 
  
  @Field(() => TicketPriority) 
  priority!: TicketPriority; 
} 