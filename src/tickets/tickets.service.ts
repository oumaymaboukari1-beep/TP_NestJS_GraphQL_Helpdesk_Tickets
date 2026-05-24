import { Injectable, NotFoundException } from '@nestjs/common'; 
import { Ticket, TicketStatus } from './entities/ticket.entity'; 
import { CreateTicketInput } from './dto/create-ticket.input'; 
import { UpdateTicketInput } from './dto/update-ticket.input'; 
  
@Injectable() 
export class TicketsService { 
  private tickets: Ticket[] = []; 
  private idCounter = 1; 
  
  create(input: CreateTicketInput): Ticket { 
    const ticket: Ticket = { 
      id: this.idCounter++, 
      ...input, 
      status: TicketStatus.OPEN, 
      createdAt: new Date(), 
    }; 
  
    this.tickets.push(ticket); 
    return ticket; 
  } 
  
  findAll(): Ticket[] { 
    return this.tickets; 
  } 
  
  findOne(id: number): Ticket { 
    const ticket = this.tickets.find((item) => item.id === id); 
  
    if (!ticket) { 
      throw new NotFoundException(`Ticket with ID ${id} not found`); 
    } 
  
    return ticket; 
  } 
  
  update(id: number, input: UpdateTicketInput): Ticket { 
    const ticket = this.findOne(id); 
    Object.assign(ticket, input); 
    return ticket; 
  } 
  
  remove(id: number): Ticket { 
    const ticket = this.findOne(id); 
    this.tickets = this.tickets.filter((item) => item.id !== ticket.id); 
    return ticket; 
  } 
} 
