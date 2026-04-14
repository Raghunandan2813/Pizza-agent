// Step 1 Define our API Key
// Step 2 Define our voice configuration
// Step 3 Define our Action Function
// Step 4 Execute the Function


//Step 1
const VAPI_API_KEY = "";


//Step 2

const agentConfig = {
    name: "Pizz Shop Agent",
    firstMessage: "Thanks for calling Mario's Pizza! How can I help you today?",
    model: {
        provider: "openai",
        model: "gpt-4o",
        messages: [
            {
                role: "system",
                content: `You are a pizza shop assistant.
                If the caller says words like : Complain, refund, manager, angry, -say: "Let me conncet you with our manager right away!"`
            }
        ]
    },
    voice:{
        provider: "vapi",
        voiceId:"Sagar"
    }
};


//Step 3

async function createAgent(){
    const response = await fetch("https://api.vapi.ai/assistant",{
        method: "POST",
        headers:{
            "Authorization":`Bearer ${VAPI_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(agentConfig)
    });

    const data = await response.json()

    if(!response.ok){
        console.error("Agent creation failed", data);
        return;
    }

    console.log("Agent created ID :", data.id)
}


// Step 4

createAgent();