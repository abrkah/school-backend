import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { CreateMessageDto } from './dto/create-message.dto';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // Create a new message
  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const { content, senderId, recipientId } = createMessageDto;

    const sender = await this.userRepository.findOne({
      where: { id: senderId },
    });
    const recipient = await this.userRepository.findOne({
      where: { id: recipientId },
    });

    if (!sender || !recipient) {
      throw new NotFoundException('Sender or recipient not found');
    }

    const message = this.messageRepository.create({
      content,
      sender,
      recipient,
    });

    return await this.messageRepository.save(message);
  }

  // Get all messages
  async findAll(): Promise<Message[]> {
    return this.messageRepository.find({
      relations: ['sender', 'recipient'],
      order: { sentAt: 'DESC' },
    });
  }

  // Get messages by user ID (either sent or received)
  async findByUser(userId: string): Promise<Message[]> {
    return this.messageRepository.find({
      where: [{ sender: { id: userId } }, { recipient: { id: userId } }],
      relations: ['sender', 'recipient'],
      order: { sentAt: 'DESC' },
    });
  }

  // Get a single message by ID
  async findOne(id: string): Promise<Message> {
    const message = await this.messageRepository.findOne({
      where: { id },
      relations: ['sender', 'recipient'],
    });

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    return message;
  }

  // Update a message
  async update(id: string, UpdateMessageDto): Promise<Message> {
    const message = await this.findOne(id);
    message.content = UpdateMessageDto;

    return this.messageRepository.save(message);
  }

  // Delete a message
  async remove(id: string): Promise<void> {
    const message = await this.findOne(id);
    await this.messageRepository.remove(message);
  }
}
