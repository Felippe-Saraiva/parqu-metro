class Parquimetro {
    constructor(){
        this.valorMinimo = 1.00 //valor minimo aceito
    }


    calcularTempo(valor) {
        if(valor < this.valorMinimo) {
            return {mensagem: "Valor insuficiente! Insira pelo menos R$ 1.00!"};
        }

        // Regras de tempo baseadas no valor
        let tempo = 0
        let troco = 0

        if (valor >= 1.00 && valor <1.75) {
            tempo = 30; // minutos
            troco = valor - 1.00;
        } else if (valor >= 1.75 && valor < 3.00) {
            tempo = 60;
            troco = valor - 1.75;
        } else {
            tempo = 120;
            troco = valor - 3.00;
        }

        return {tempo, troco};
    }
}

    //Classe para interface
    class Interface{
        constructor() {
            this.Parquimetro = new Parquimetro();
            this.resultado = document.getElementById("Resultado");
            this.botao = document.getElementById("btnCalcular");
            this.valorInput = document.getElementById("valor");

            this.botao.addEventListener("click", () => this.mostrarResultado());
        }


        mostrarResultado() {
            const valor = parseFloat(this.valorInput.value);

            if (isNaN(valor) || valor <= 0) {
                this.resultado.textContent = "Por favor, insira um valor válido"
                return;
            }

            const resultado = this.Parquimetro.calcularTempo(valor);

            if (resultado.mensagem) {
                this.resultado.textContent = resultado.mensagem;
            } else {
                this.resultado.innerHTML = `
                Tempo de permanência: <strong>${resultado.tempo} minutos</strong><br>
                Troco: <strong>R$ ${resultado.troco.toFixed(2)}</strong>
                `;
            }

            this.valorInput.value = "";
        }
    }

        //Inicializar a interface
        new Interface();