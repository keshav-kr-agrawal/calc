// handle keyboard input
document.addEventListener('keydown', function(e) {
    const key = e.key;

    // numbers and basic operators
    if (/[0-9+\-*/().]/.test(key)) {
        currentDisplay += key;
        document.querySelector('#display').value = currentDisplay;
    }

    // Backspace
    else if (key === 'Backspace') {
        currentDisplay = currentDisplay.slice(0, -1);
        document.querySelector('#display').value = currentDisplay;
    }

    // Enter -> evaluate
    else if (key === 'Enter') {
        try {
            currentDisplay = eval(currentDisplay).toString();
        } catch {
            currentDisplay = "Error";
        }
        document.querySelector('#display').value = currentDisplay;
    }

    // Optional: % key for percentage
    else if (key === '%') {
        currentDisplay += '/100';
        document.querySelector('#display').value = currentDisplay;
    }
});
