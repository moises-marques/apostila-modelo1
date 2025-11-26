function checkAnswer(option) {
    const result = document.getElementById("exercise-result");

    if (option === 'b') {
        result.textContent = "✅ Correto!";
        result.style.color = "green";
    } else {
        result.textContent = "❌ Incorreto. Tente novamente.";
        result.style.color = "red";
    }
}


    // Pega elementos
    const modal = document.getElementById("imgModal");
    const modalImg = document.getElementById("modalImg");
    const closeBtn = document.querySelector(".close-modal");

    // Ativa o zoom com duplo clique
    document.querySelectorAll(".image-gallery img").forEach(img => {
        img.addEventListener("dblclick", function () {
            modal.style.display = "block";
            modalImg.src = this.src;
        });
    });

    // Fecha clicando no X
    closeBtn.onclick = function () {
        modal.style.display = "none";
    };

    // Fecha com ESC
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            modal.style.display = "none";
        }
    });

    // Fechar clicando fora da imagem
    modal.onclick = function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };


