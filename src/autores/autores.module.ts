import { Module } from '@nestjs/common';
import { AutoresController } from './autores.controller';
import { AutoresService } from './autores.service';
import { DatabaseModule } from 'src/database/database.module';    

@Module({
  imports: [DatabaseModule], // importação
  controllers: [AutoresController],
  providers: [AutoresService]
})
export class AutoresModule {}
