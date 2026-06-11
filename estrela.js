const ratings = document.querySelectorAll(".rating");

ratings.forEach(rating => {
    const stars = rating.querySelectorAll(".star");
    const resultado = rating.nextElementSibling;

    stars.forEach(star => {
        star.addEventListener("click", () => {
            const nota = star.dataset.value;

            // Remove seleção anterior apenas deste card
            stars.forEach(s => s.classList.remove("selected"));

            // Seleciona até a estrela clicada
            stars.forEach(s => {
                if (s.dataset.value <= nota) {
                    s.classList.add("selected");
                }
            });

            resultado.textContent = `Sua avaliação: ${nota} estrela(s)`;
        });
    });
});