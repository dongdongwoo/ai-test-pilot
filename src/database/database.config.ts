import { join } from 'node:path';
import { DataSourceOptions } from 'typeorm';
import { OrderEntity } from '../orders/order.entity';

export function createDatabaseOptions(): DataSourceOptions {
  return {
    type: 'postgres',
    host: requiredEnvironmentVariable('DATABASE_HOST'),
    port: databasePort(requiredEnvironmentVariable('DATABASE_PORT')),
    username: requiredEnvironmentVariable('DATABASE_USER'),
    password: process.env.DATABASE_PASSWORD,
    database: requiredEnvironmentVariable('DATABASE_NAME'),
    entities: [OrderEntity],
    migrations: [join(__dirname, 'migrations/*{.ts,.js}')],
    synchronize: false,
  };
}

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new TypeError(`${name} environment variable is required`);
  }

  return value;
}

function databasePort(value: string): number {
  const port = Number(value);

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new RangeError('DATABASE_PORT must be a valid port number');
  }

  return port;
}
