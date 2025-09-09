import { ArraySimples } from './src/model/ArraySimples';
import * as leia from "readline-sync";


const entradaElementos: string = leia.question("Digite os elementos do array separando por vírgula: ");

const elementosArray: string[] = entradaElementos.split(",").map((item: string) => item.trim());

const array = new ArraySimples(elementosArray);
const arraySemDuplicados = array.removerDuplicados();

console.log("Array inserido:", array);
console.log("Array sem elementos duplicados:", arraySemDuplicados);


