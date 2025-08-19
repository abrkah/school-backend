import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
export const getTypeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  console.log('DB_HOST:', configService.get<string>('DB_HOST'));
  console.log('DB_PORT:', configService.get<number>('DB_PORT'));
  console.log('DB_USERNAME:', configService.get<string>('DB_USERNAME'));
  console.log('DB_PASSWORD:', configService.get<string>('DB_PASSWORD'));
  console.log('DB_DATABASE:', configService.get<string>('DB_DATABASE'));

  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: configService.get<number>('DB_PORT'),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_DATABASE'),
    synchronize: true,
    entities: ['dist/**/*.entity{.ts,.js}'],
  };
};
