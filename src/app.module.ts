import { Controller, Module, Get, Post } from '@nestjs/common'
import {AppController} from './app.controller'

@Module({
    controllers: [AppController],
})
export class AppModule {}