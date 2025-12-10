export async function getTeam() {
    try {
        const req = await fetch("./team.json")
        
        if(req.ok) {
            return await req.json()
        } 

    } catch(e) {
        console.error(e)
    }
}

