const botoes = document.querySelectorAll('.btn-proximo');

botoes.forEach(botao => {
    botao.addEventListener('click', function () {
        const atual = document.querySelector('.ativo');
        atual.classList.remove('ativo');

        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');
        document.getElementById(proximoPasso).classList.add('ativo');
    });
});