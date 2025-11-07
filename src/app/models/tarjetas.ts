/*
ng g i nombreinterfaz

ng generate interface nombreinterfaz

Interfaz: modelo de clases u objetos, donde se definen las propiedades  (caracteristicas ) 
y que nos permiten estructurarlas con sus tipos
*/

export interface Tarjetas {
id: number; // 1, 2, 3
titulo: string; //string <- valores alfanumericos
descripcion: string;
precio: number; // number <- valores numericos
img?: string;
alt?: string;

}
export interface Animal {
    
    raza: string;
    nombre:string;
    edad:number;
    vivo: boolean;
    fechaedad: Date;
}