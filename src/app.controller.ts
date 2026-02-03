import { Controller, Module, Get, Post } from '@nestjs/common'

@Controller()
export class AppController {

    @Get()
    getRoot() : string {
        return 'Hello World';
    }
}