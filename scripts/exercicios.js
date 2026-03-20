   function  Exercicio4() {
// peça uma temperatura em graus Celsius e converta para Fahrenheit 
// usando a fórmula: F = (9 * C + 160)/ 5


//Entrada 
const grausCelsius = Number(prompt("Digite uma temperatura em graus Celsius:"))

//procesamento
const resultado = F =(9 * grausCelsius + 160)/ 5


//Saida
alert(" O resultado em fahrenheit é:" + resultado)
} 

const buttonExercicio4 = document.getElementById("Exercicio4")
buttonExercicio4.addEventListener('click',() => { Exercicio4()})
 

function Exercicio6() {
//peça a duração de um evento em segundos.
//mostre esse tempo em horas,minutos e segundo.

//entrada
const segundos = Number(prompt("Digite a duração de um evento em segundos:"))
 
const horas = (segundos / 60)
const minutos = ((segundos % 3600) / 60 )
const seg = ( segundos % 60 ) 

//saida 
console.log("horas", horas);
console.log("minutos", minutos);
console.log("segundos", seg);
alert("Horas:" + horas +"\nMinutos:" +minutos+"\nSegundos:" + seg);
}

const buttonExercicio6 = document.getElementById("Exercicio6")
buttonExercicio6.addEventListener('click',() => { Exercicio6()})

function Exercicio7() { //7. peça uma distância rm quilômetros
    //e converta para metros e centímetros
   
   //entrada
    const km = Number(prompt("Digite a dístancia em quilômetros:"));
    
    //procesamento
    const metros = km *1000;
    const centimetros = km * 100000;

    //saida
    alert("\nMetros:" + metros + "\nCentimetros:" + centimetros )
 }

const buttonExercicio7 = document.getElementById("Exercicio7")
buttonExercicio7.addEventListener('click', () => { Exercicio7() })

   function Exercicio9() {
//peça três notas de um aluno, calcule a média e informe
//-"Aprovado" se a média for maior e informe:
//-"Recuperção" se for maior ou igual a 5 e menor que 7 
//-"reprovado" se for menor que 5

//entrada
const nota1 = Number(prompt("Digite a primeira nota:"))
const nota2 = Number(prompt("Digite a segunda nota:"))
const nota3 = Number(prompt("Digite a terceira nota:"))
 
//procesamento

const media = (nota1 + nota2 + nota3) / 3
console.log(media)

//Saida

if (media >= 7) {
    alert("aprovado")
} else if  (media >= 5 && media < 7) {
    alert("recuperação")
} else (media < 5) 
    alert("Reprovado")
   }

const buttonExercicio9 = document.getElementById("Exercicio9")
buttonExercicio9.addEventListener('click',() => { Exercicio9()})