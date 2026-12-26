const ceu = document.getElementById("ceu");

for (let i = 0; i < 100; i++) {
    const estrela = document.createElement("div");

    estrela.classList.add("estrela");

    const tamanho = Math.random() * 2.5 + 1;

    estrela.style.width = tamanho + "px";
    estrela.style.height = tamanho + "px";

    estrela.style.left = Math.random() * 100 + "%";
    estrela.style.top = Math.random() * 100 + "%";

    estrela.style.animationDelay = Math.random() * 3 + "s";
    estrela.style.animationDuration = (Math.random() * 3 + 1) + "s";

    ceu.appendChild(estrela);
}


const botao = document.getElementById("botao-surpresa");

botao.addEventListener("click", function() {
    
    const musica = document.getElementById("musica");

    musica.volume = 0;
    musica.play();

    let volume = 0;

    const aumentarVolume = setInterval(() => {
        volume += 0.01;

        if (volume >= 0.7) {
            volume = 0.7;
            clearInterval(aumentarVolume);
        }

        musica.volume = volume;
    }, 100);

    const inicio = document.querySelector(".inicio");
    const surpresa = document.getElementById("surpresa");

    inicio.classList.add("sumindo");

    setTimeout(function() {
        inicio.style.display = "none";
        surpresa.style.display = "flex";

    requestAnimationFrame(function() {
        surpresa.classList.add("aparecendo");

        setTimeout(function() {
            surpresa.classList.add("titulo-aparecendo");
        }, 100);
    });
}, 800);
    
    document.querySelector(".segunda-parte").style.display = "block";
    document.querySelector(".carta").style.display = "flex";
    document.querySelector(".terceira-parte").style.display = "block";
    
    document.querySelectorAll(".canhao").forEach(canhao => {
    canhao.style.display = "block";
    });
    
    function dispararConfetes(lado) {
        for (let i = 0; i < 35; i++) {
            const confete = document.createElement("div");
            confete.classList.add("confete-canhao");

            confete.style.left = lado === "esquerdo" ? "25px" : "auto";
            confete.style.right = lado === "direito" ? "25px" : "auto";

            confete.style.setProperty("--dx",
                (lado === "esquerdo" ? 1 : -1) * (Math.random() * 180 + 80) + "px"
            );

            confete.style.setProperty("--dy",
                -(Math.random() * 220 + 100) + "px"
            );

            confete.style.backgroundColor = [
                "#FFFFFF", "#7CA9E8", "#315B96", "#C83E55"
            ][Math.floor(Math.random() * 4)];

            document.body.appendChild(confete);

            setTimeout(() => confete.remove(), 2000);
        }
    }

    setTimeout(() => {
        dispararConfetes("esquerdo");
        dispararConfetes("direito");
    }, 600);
    
    setTimeout(() => {
        document.querySelectorAll(".canhao").forEach(canhao => {
            canhao.classList.add("saindo");
        });
    }, 2600);
    
    for (let i = 0; i < 100; i++) {
    const confete = document.createElement("div");

    confete.classList.add("confete");

    confete.style.left = Math.random() * 100 + "vw";
    confete.style.animationDelay = Math.random() * 3 + "s";
    confete.style.backgroundColor = [
        "#FFFFFF",
        "#7CA9E8",
        "#315B96",
        "#C83E55"
    ][Math.floor(Math.random() * 4)];

    document.body.appendChild(confete);

    setTimeout(() => {
        confete.remove();
    }, 6000);
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

document.addEventListener("visibilitychange", function() {
    const musica = document.getElementById("musica");

    if (document.hidden) {
        musica.pause();
    } else if (musica.currentTime > 0) {
        musica.play();
    }
});

window.addEventListener("pagehide", function() {
    const musica = document.getElementById("musica");
    musica.pause();
});