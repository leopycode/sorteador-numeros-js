function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value) 
    let de = parseInt(document.getElementById('de').value)
    let ate = parseInt(document.getElementById('ate').value)
    let resultado = document.getElementById('resultado')
    let sorteados = []
    let num

    for (let i = 0; i < quantidade; i++) {
        num = gerar_num_aleatorio(de, ate)
        while (sorteados.includes(num)) {
            num = gerar_num_aleatorio(de, ate)
        }
        sorteados.push(num)
    }
    
    sorteados.sort((a, b) => a - b)
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados} </label>`
    altera_status_botao()
}

function gerar_num_aleatorio(min, max) {
    let num = Math.floor(Math.random() * (max - min + 1)) + min
    return num
}

function altera_status_botao() {
    let botao = document.getElementById('btn-reiniciar')
    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado')
        botao.classList.add('container__botao')
    } else {
        botao.classList.remove('container__botao')
        botao.classList.add('container__botao-desabilitado')
    }
}

function reiniciar() {
    document.getElementById('de').value = ''
    document.getElementById('ate').value = ''
    document.getElementById('quantidade').value = ''
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>'
    altera_status_botao()
}