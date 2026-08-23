import { IsString, MaxLength } from 'class-validator';

export class CreateTiendaDto {
  @IsString()
  @MaxLength(50)
  codigoInterno: string;

  @IsString()
  @MaxLength(255)
  nombreComercial: string;

  @IsString()
  @MaxLength(255)
  nombreResponsable: string;

  @IsString()
  @MaxLength(50)
  rut: string;

  @IsString()
  @MaxLength(255)
  direccion: string;

  @IsString()
  @MaxLength(100)
  ciudad: string;

  @IsString()
  @MaxLength(100)
  pais: string;

  @IsString()
  @MaxLength(20)
  telefono: string;
}