import { Module } from '@nestjs/common';
import { CLOCK } from './clock/clock';
import { SystemClock } from './clock/system-clock';

@Module({
  providers: [
    {
      provide: CLOCK,
      useClass: SystemClock,
    },
  ],
  exports: [CLOCK],
})
export class CommonModule {}
