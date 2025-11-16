import { Controller, Post,Get } from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService){}

    @Post()
    create(){
        this.employeeService.createEmployee();
    }

    @Get()
    getAll(){
        return this.employeeService.findAll();
    }
}
