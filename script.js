onsole.log("Meu portfólio está funcionando!");
console.log("Portfólio funcionando!");

const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
        }
    });
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});

alert("Bem-vindo ao meu portfólio!");