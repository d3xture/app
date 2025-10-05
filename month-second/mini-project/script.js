async function valorantAgents() {
    try {
    console.log("Fetching data...")
    
    const inputName = document.getElementById("agentInput").value

    await new Promise(resolve => setTimeout(resolve, 1000))

    const response = await fetch(`https://valorant-api.com/v1/agents`)
    const data = await response.json()

    // console.log(data)
    const agent = data.data.find(a => a.displayName.toLowerCase() === inputName.toLowerCase())
    if (agent){
        console.log(`Loading ${inputName}'s data...`)
        await new Promise(resolve => setTimeout(resolve, 1000))
        console.log(`Loading ${inputName}'s data....`)
        await new Promise(resolve => setTimeout(resolve, 2000))
        console.log("Name:", agent.displayName)
        console.log("Role:", agent.role.displayName)
        console.log("Description:", agent.description)
    } else {
        console.log("Agent not found.")
    }
    
        
    } catch (error) {
        console.log("failed to get the data.")
    }
  
    
}

valorantAgents()