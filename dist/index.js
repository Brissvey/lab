"use strict";
// // ejercio 1 
Object.defineProperty(exports, "__esModule", { value: true });
// class estudiante {
//     nombre: string;
//     apellido: string;
//     telefono: number;
//     correo: string;
//     private codldenticacion: string;
//     constructor (nombre: string, apellido:string, telefono:number, correo:string, codldenicacion: string){
//     this.nombre=nombre
//     this.apellido=apellido
//     this.telefono=telefono
//     this.correo=correo
//     this.codldenticacion=codldenicacion
//     }
//     mostar(codldenicacion:string){
//         return codldenicacion
//     }
// }
// let e = new estudiante ("brissvey","calderon",75053572,"brissvey@gmail.com","codigo")
// console.log(e)
// ejercicio 2 
class producto {
    ;
    constructor(nombre, precio, descuento, iva) {
        this.nombre = nombre;
        this.precio = precio;
        this.descuento = descuento;
        this.iva = iva;
    }
    calculardescuento(descuento) {
    }
}
//// ejercico 3
class persona {
    constructor(fechaDeNacimiento) {
        this.fechaDeNacimiento = fechaDeNacimiento;
    }
    calcularEdad(edad) {
        edad = (2026 - this.fechaDeNacimiento);
        let evlauacion = " ";
        if (edad >= 0 || edad < 2) {
            evlauacion = "usted es un bebe";
        }
        else if (edad >= 2 || edad < 10) {
            evlauacion = "usted es una niña o niñ0";
        }
        else if (edad >= 10 || edad < 14) {
            evlauacion = "usted es un pre adolesente";
        }
        else if (edad >= 14 || edad <= 17) {
            evlauacion = "usted es un adolecente";
        }
        else if (edad >= 18 || edad < 30) {
            evlauacion = "usted es un joven";
        }
        else if (edad >= 30 || edad < 50) {
            evlauacion = "usted es un adulto";
        }
        else if (edad >= 50) {
            evlauacion = "usted es un adulto mayor";
        }
        else {
            evlauacion = "edad no validad";
        }
        console.log(evlauacion);
    }
}
let brissvey = new persona(2005);
console.log(brissvey.calcularEdad);
//# sourceMappingURL=index.js.map