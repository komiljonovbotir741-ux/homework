import { ApiProperty } from "@nestjs/swagger"
import {IsEmail, IsNotEmpty,  IsString, MaxLength, MinLength} from "class-validator"

export class register {
    @ApiProperty()
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    @IsNotEmpty()
    fullname:string
    @ApiProperty()
    @IsEmail()
    @IsNotEmpty()
    email:string
    @IsString()
    @MinLength(6)
    @IsNotEmpty()
    @ApiProperty()
    password:string
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    role:string
}
export class login{
    @ApiProperty({example:'ali@gmail.com'})
    @IsEmail()
    @IsNotEmpty()
    email:string
    @ApiProperty({example:'123456'})
    @IsNotEmpty()
    password:string
}
