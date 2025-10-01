function getAdvice() {
    document.getElementById("loader").style.display = "block";
    document.getElementById("advice-text").innerText = "";

    fetch("https://api.adviceslip.com/advice")
        .then(res => res.json())
        .then(data => {
            document.getElementById("loader").style.display = "none";
            const advice = data.slip.advice;
            const id = data.slip.id;

            document.getElementById("advice-text").innerText = `"${advice}"`;
            document.getElementById("advice-id").innerText = `Advice #${id}`;
        })
        .catch(error => {
            document.getElementById("loader").style.display = "none";
            console.error("Error fetching advice:", error);
            document.getElementById("advice-text").innerText = "⚠️ Failed to load advice!";
        });
}

function copyAdvice() {
    const advice = document.getElementById("advice-text").innerText;
    if (advice) {
        navigator.clipboard.writeText(advice);
        alert("✅ Advice copied to clipboard!");
    }
}
