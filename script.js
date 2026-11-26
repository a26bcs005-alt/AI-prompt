
function generatePrompt() {

    let task = document.getElementById("task").value;
    let role = document.getElementById("role").value;
    let context = document.getElementById("context").value;
    let audience = document.getElementById("audience").value;
    let tone = document.getElementById("tone").value;
    let format = document.getElementById("format").value;
    let instructions = document.getElementById("instructions").value;

    if (task.trim() === "") {
        alert("Please enter your task!");
        return;
    }

    let prompt = `
ROLE:
Act as a ${role}.

TASK:
${task}

CONTEXT:
${context || "No context provided"}

AUDIENCE:
${audience}

TONE:
${tone}

OUTPUT FORMAT:
${format}

ADDITIONAL INSTRUCTIONS:
${instructions || "Give a clear and useful answer."}

Provide an accurate, simple and well-organized response.
`;

    document.getElementById("result").innerText = prompt;
}


// Copy Prompt Function

function copyPrompt() {

    let text = document.getElementById("result").innerText;

    if (text === "Your prompt will appear here.") {
        alert("Generate a prompt first!");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => {
            alert("Prompt copied successfully!");
        })
        .catch(() => {
            alert("Copy failed. Please copy manually.");
        });
}


// Reset Function

function resetForm() {

    document.getElementById("task").value = "";
    document.getElementById("context").value = "";
    document.getElementById("instructions").value = "";

    document.getElementById("role").selectedIndex = 0;
    document.getElementById("audience").selectedIndex = 0;
    document.getElementById("tone").selectedIndex = 0;
    document.getElementById("format").selectedIndex = 0;

    document.getElementById("result").innerText =
        "Your prompt will appear here.";

}
