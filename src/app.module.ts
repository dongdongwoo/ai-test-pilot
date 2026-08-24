import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { DomainExceptionFilter } from './common/errors/domain-exception.filter';
import { DatabaseModule } from './database/database.module';
import { OrderModule } from './orders/order.module';

@Module({
  imports: [CommonModule, DatabaseModule, OrderModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: DomainExceptionFilter,
    },
  ],
})
export class AppModule {}
