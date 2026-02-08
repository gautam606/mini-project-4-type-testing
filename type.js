 const textSamples = [
            "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet and is commonly used for typing practice.",
            "Programming is the art of telling another human what one wants the computer to do. It requires patience, logic, and creativity.",
            "Practice makes perfect, but nobody is perfect, so why practice? Because improvement is the goal, not perfection itself.",
            "Life is like riding a bicycle. To keep your balance, you must keep moving forward with determination and courage.",
            "The only way to do great work is to love what you do. If you haven't found it yet, keep looking and don't settle for less."
        ];

        let currentText = '';
        let startTime = null;
        let timerInterval = null;
        let timeLeft = 60;
        let isTestActive = false;
        let correctChars = 0;
        let totalChars = 0;

        const textDisplay = document.getElementById('text-display');
        const inputField = document.getElementById('input-field');
        const startBtn = document.getElementById('start-btn');
        const resetBtn = document.getElementById('reset-btn');
        const timerElement = document.getElementById('timer');
        const wpmElement = document.getElementById('wpm');
        const accuracyElement = document.getElementById('accuracy');
        const resultDiv = document.getElementById('result');

        function getRandomText() {
            return textSamples[Math.floor(Math.random() * textSamples.length)];
        }

        function displayText() {
            currentText = getRandomText();
            textDisplay.innerHTML = currentText.split('').map(char => 
                `<span>${char}</span>`
            ).join('');
        }

        function startTest() {
            isTestActive = true;
            startTime = Date.now();
            timeLeft = 60;
            correctChars = 0;
            totalChars = 0;
            
            inputField.disabled = false;
            inputField.value = '';
            inputField.focus();
            startBtn.disabled = true;
            resultDiv.classList.add('hidden');
            
            displayText();
            
            timerInterval = setInterval(() => {
                timeLeft--;
                timerElement.textContent = timeLeft;
                
                if (timeLeft <= 0) {
                    endTest();
                }
            }, 1000);
        }

        function endTest() {
            isTestActive = false;
            clearInterval(timerInterval);
            inputField.disabled = true;
            startBtn.disabled = false;
            
            const timeElapsed = (60 - timeLeft) / 60;
            const wordsTyped = correctChars / 5;
            const finalWPM = Math.round(wordsTyped / timeElapsed);
            const finalAccuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
            
            resultDiv.innerHTML = `
                <h2>Test Complete! 🎉</h2>
                <p><strong>Words Per Minute:</strong> ${finalWPM} WPM</p>
                <p><strong>Accuracy:</strong> ${finalAccuracy}%</p>
                <p><strong>Correct Characters:</strong> ${correctChars} / ${totalChars}</p>
            `;
            resultDiv.classList.remove('hidden');
        }

        function updateDisplay() {
            const typed = inputField.value;
            const textChars = textDisplay.querySelectorAll('span');
            
            correctChars = 0;
            totalChars = typed.length;
            
            textChars.forEach((char, index) => {
                if (index < typed.length) {
                    if (typed[index] === char.textContent) {
                        char.className = 'correct';
                        correctChars++;
                    } else {
                        char.className = 'incorrect';
                    }
                } else if (index === typed.length) {
                    char.className = 'current';
                } else {
                    char.className = '';
                }
            });
            
            // Calculate WPM
            if (startTime) {
                const timeElapsed = (Date.now() - startTime) / 1000 / 60;
                const wordsTyped = correctChars / 5;
                const currentWPM = Math.round(wordsTyped / timeElapsed);
                wpmElement.textContent = currentWPM || 0;
            }
            
            // Calculate accuracy
            const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
            accuracyElement.textContent = accuracy + '%';
            
            // Check if text is complete
            if (typed.length >= currentText.length && typed === currentText) {
                endTest();
            }
        }

        function resetTest() {
            clearInterval(timerInterval);
            isTestActive = false;
            timeLeft = 60;
            correctChars = 0;
            totalChars = 0;
            
            timerElement.textContent = '60';
            wpmElement.textContent = '0';
            accuracyElement.textContent = '100%';
            
            inputField.value = '';
            inputField.disabled = true;
            startBtn.disabled = false;
            resultDiv.classList.add('hidden');
            
            displayText();
        }

        // Event listeners
        startBtn.addEventListener('click', startTest);
        resetBtn.addEventListener('click', resetTest);
        inputField.addEventListener('input', updateDisplay);

        // Initialize
        displayText();