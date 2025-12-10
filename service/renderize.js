const card = document.querySelector('main')

export function renderize(data) {
    data.forEach(item => {
        card.innerHTML += `
            <div class="card">
                <img src=${item.foto} alt=${item.nome} width="200px">
                <h3>${item.nome}, ${item.idade}</h3>
                <h5>${item.curso}, ${item.periodo}</h5>
                <p><strong>Responsabilidades no Projeto:</strong> ${item.descricao}</p>
                <a href=${item.linkedin}>LinkedIn</a>
            </div>
        `
    })
}