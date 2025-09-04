import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { V1Module } from './api/v1/v1.module';
import { V2Module } from './api/v2/v2.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `environment/.env.${process.env.NODE_ENV}.local`,
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        // get the MongoDB connection string from environment variables
        uri: configService.get<string>('MONGODB_URI'),

        //trigger event connection
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () =>
            console.log('connected to MongoDB Docker container'),
          );
          connection.on('open', () => console.log('open'));
          connection.on('disconnected', () => console.log('disconnected'));
          connection.on('reconnected', () => console.log('reconnected'));
          connection.on('disconnecting', () => console.log('disconnecting'));
          connection.on('error', (error) => console.log('error', error));
          connection.on('close', () => console.log('close'));
          // Register event listeners here
          return connection;
        },
      }),
      inject: [ConfigService],
    }),

    process.env.API_VERSION === 'v2' ? V2Module : V1Module,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
