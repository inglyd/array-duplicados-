export class ArraySimples {
    private elementos: any[];

    constructor(elementos: any[]) {
        this.elementos = elementos;
    }

    public removerDuplicados(): any[] {
        const elementosUnicos: any[] = [];
        for (let i = 0; i < this.elementos.length; i++) {
            if (elementosUnicos.indexOf(this.elementos[i]) === -1) {
                elementosUnicos.push(this.elementos[i]);
            }
        } return elementosUnicos;
    };
}