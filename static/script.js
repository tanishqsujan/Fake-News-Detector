function checkNews() {
    const text = document.getElementById('newsInput').value;
    const resultBox = document.getElementById('result');

    resultBox.textContent = "Checking...";
    fetch('/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
    })
        .then(response => response.json())
        .then(data => {
            if (data.result) {
                resultBox.textContent = data.result;
                resultBox.style.color = data.result.includes("Real") ? "green" : "red";
            } else {
                resultBox.textContent = "Error: " + data.error;
                resultBox.style.color = "red";
            }
        })
        .catch(err => {
            resultBox.textContent = "Error: " + err;
            resultBox.style.color = "red";
        });
}
