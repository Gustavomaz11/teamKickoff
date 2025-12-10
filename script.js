import { getTeam } from "./service/team.js";
import { openLink } from "./service/openLink.js";
import { renderize } from "./service/renderize.js";

const unit = document.querySelector('#unit')
const portoDigital = document.querySelector('#portoDigital')

unit.addEventListener('click', () => {
    openLink('https://www.unit.br/')
})

portoDigital.addEventListener('click', () => {
    openLink('https://www.portodigital.org/')
})

async function init() {
    const team = await getTeam()
    renderize(team)
}

init()