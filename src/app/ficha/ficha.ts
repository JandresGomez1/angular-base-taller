import { CommonModule } from '@angular/common';
import { Component,signal} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha',
  imports: [FormsModule,CommonModule],
  templateUrl: './ficha.html',
  styleUrl: './ficha1.css',
})
export class Ficha {
  titulo ="ficha estudiantil unipaz.".toUpperCase();
  protected readonly nombreUsuario = signal('');
  protected readonly codigo = signal(0);
  protected readonly programa = signal('');
  protected readonly semestre = signal(0);
  protected readonly correo = signal('');
  protected readonly tieneBeca = signal('');
  protected readonly colorFavorito = signal('');
  estado = signal("");
  contador = signal (0);

  guardar():void{
    alert(`
    | Nombre: ${this.nombreUsuario()}
    | codigo: ${this.codigo()}
    | Programa: ${this.programa()} 
    | semestre: ${this.semestre()}
    | Correo: ${this.correo()} 
    | Financiacion: ${this.tieneBeca()} 
    | color Favorito: ${this.colorFavorito()}`);
    this.contador.update(v => v+1);
    this.estado.set("Guardado")
  }
  limpiar():void{
    this.nombreUsuario.set("");
    this.codigo.set(0);
    this.programa.set("");
    this.semestre.set(0);
    this.correo.set("");
    this.tieneBeca.set("");
    this.colorFavorito.set("");
    this.estado.set("Sin Guardar")
  }
  correoValido(): boolean {
    return this.correo().endsWith('@unipaz.edu.co');
  }

  mensajeCartel = "felicidades ya casi terminas".toUpperCase();
}
