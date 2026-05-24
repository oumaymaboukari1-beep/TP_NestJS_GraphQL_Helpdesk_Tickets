import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql'; 
import { TicketsService } from './tickets.service'; 
import { Ticket } from './entities/ticket.entity'; 
import { CreateTicketInput } from './dto/create-ticket.input'; 
import { UpdateTicketInput } from './dto/update-ticket.input'; 
  
@Resolver(() => Ticket) 
export class TicketsResolver { 
  constructor(private readonly ticketsService: TicketsService) {} 
  
  @Mutation(() => Ticket, { 
    description: 'Créer un nouveau ticket de support', 
  }) 
  createTicket( 
    @Args('input') input: CreateTicketInput, 
  ): Ticket { 
    return this.ticketsService.create(input); 
  } 
  
  @Query(() => [Ticket], { 
    name: 'tickets', 
    description: 'Afficher tous les tickets', 
  }) 
  findAll(): Ticket[] { 
    return this.ticketsService.findAll(); 
  } 
  
  @Query(() => Ticket, { 
    name: 'ticket', 
    description: 'Afficher un ticket par ID', 
  }) 
  findOne( 
    @Args('id', { type: () => Int }) id: number, 
  ): Ticket { 
    return this.ticketsService.findOne(id); 
  } 
  
  @Mutation(() => Ticket, { 
    description: 'Modifier un ticket existant', 
  }) 
  updateTicket( 
    @Args('id', { type: () => Int }) id: number, 
    @Args('input') input: UpdateTicketInput, 
  ): Ticket {
      return this.ticketsService.update(id, input); 
  } 
  
  @Mutation(() => Ticket, { 
    description: 'Supprimer un ticket', 
  }) 
  removeTicket( 
    @Args('id', { type: () => Int }) id: number, 
  ): Ticket { 
    return this.ticketsService.remove(id); 
  } 
} 