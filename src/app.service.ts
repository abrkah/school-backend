import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  // Check the connection to the database using a simple query
  async onModuleInit() {
    try {
      // Simple query to test the connection
      await this.dataSource.query('SELECT 1');
      console.log('Database connection successful');
    } catch (error) {
      console.error('Error connecting to the database:', error);
    }
  }

  getHello(): string {
    return 'Hello World!';
  }
}
