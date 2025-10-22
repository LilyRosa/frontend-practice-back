import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { ShoppingModule } from './modules/shopping/shopping.module';
import { PlacesOfWorldModule } from './modules/places-of-world/places-of-world.module';
import { GoodBadModule } from './modules/good-bad/good-bad.module';
import { DaySummaryModule } from './modules/day-summary/day-summary.module';
import { DailyRoutineModule } from './modules/daily-routine/daily-routine.module';
import { CatModule } from './modules/cat/cat.module';
import { CuriosityModule } from './modules/curiosity/curiosity.module';
import { DatabaseProvider } from './database/database.provider';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseProvider,
    ShoppingModule,
    PlacesOfWorldModule,
    GoodBadModule,
    DaySummaryModule,
    DailyRoutineModule,
    CatModule,
    CuriosityModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
