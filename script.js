function CalcularMedia() {
    let nome = document.getElementById("nome").value;
    let Nota1 = Number(document.getElementById("Nota1").value);
    let Nota2 = Number(document.getElementById("Nota2").value);
    let Nota3 = Number(document.getElementById("Nota3").value);
    let media = (Nota1 + Nota2 + Nota3) / 3;

    let sit = "";

    if (media < 7){
        sit = " Recuperação";
    }else if(media >= 7){
        sit = " Aprovado"
    } else {
        sit = " Reprovado"
    }

    document.getElementById("resultado").innerText =
     nome + " | Media:" + media.toFixed(1) + " |Situação:" + sit;


     
}

document.getElementById("btn-calcular").addEventListener("click", CalcularMedia);

