class NumberGuessingGame {
    constructor() {
        this.min = 1;
        this.max = 100;
        this.attempts = 0;
        this.currentGuess = 0;
        this.isGameActive = false;
    }

    startGame(min, max) {
        this.min = parseInt(min);
        this.max = parseInt(max);
        this.attempts = 0;
        this.isGameActive = true;
        
        if (this.min >= this.max) {
            alert('Максимальное число должно быть больше минимального!');
            return false;
        }
        
        this.makeGuess();
        return true;
    }

    makeGuess() {
        this.currentGuess = Math.floor((this.min + this.max) / 2);
        this.attempts++;
        this.updateDisplay();
    }

    handleAnswer(answer) {
        if (!this.isGameActive) return;

        switch (answer) {
            case 'less':
                this.max = this.currentGuess - 1;
                break;
            case 'more':
                this.min = this.currentGuess + 1;
                break;
            case 'equal':
                this.showResult();
                return;
        }

        if (this.min > this.max) {
            alert('Кажется, вы где-то ошиблись с ответами! Давайте начнем заново.');
            this.resetGame();
            return;
        }

        this.makeGuess();
    }

    updateDisplay() {
        document.getElementById('current-min').textContent = this.min;
        document.getElementById('current-max').textContent = this.max;
        document.getElementById('attempt-count').textContent = this.attempts;
        
        const questionText = this.generateQuestionText();
        document.getElementById('question-text').textContent = questionText;
    }

    generateQuestionText() {
        const phrases = [
            `Ваше число ${this.currentGuess}?`,
            `Может быть, это ${this.currentGuess}?`,
            `Я думаю, это ${this.currentGuess}`,
            `Проверяю: ${this.currentGuess}?`
        ];
        
        const randomIndex = Math.floor(Math.random() * phrases.length);
        return phrases[randomIndex];
    }

    showResult() {
        this.isGameActive = false;
        
        document.getElementById('final-number').textContent = 
            this.numberToRussian(this.currentGuess);
        document.getElementById('final-attempts').textContent = this.attempts;
        
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('result-screen').classList.remove('hidden');
    }

    resetGame() {
        this.isGameActive = false;
        
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('result-screen').classList.add('hidden');
        document.getElementById('setup-screen').classList.remove('hidden');
        
        // Сброс значений полей ввода
        document.getElementById('min-range').value = this.min;
        document.getElementById('max-range').value = this.max;
    }

    numberToRussian(number) {
        if (number === 0) return 'ноль';
        
        let result = '';
        
        if (number < 0) {
            result = 'минус ';
            number = Math.abs(number);
        }
        
        // Простая реализация для чисел до 1000
        if (number < 20) {
            const units = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 
                          'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 
                          'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
            result += units[number];
        } else if (number < 100) {
            const tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
            const units = ['', ' один', ' два', ' три', ' четыре', ' пять', ' шесть', ' семь', ' восемь', ' девять'];
            
            result += tens[Math.floor(number / 10)];
            result += units[number % 10];
        } else if (number < 1000) {
            const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
            result += hundreds[Math.floor(number / 100)];
            
            const remainder = number % 100;
            if (remainder > 0) {
                result += ' ' + this.numberToRussian(remainder);
            }
        } else {
            result = number.toString(); // Для больших чисел просто выводим цифры
        }
        
        return result.trim();
    }
}

// Глобальный экземпляр игры
const game = new NumberGuessingGame();

function startGame() {
    const min = document.getElementById('min-range').value;
    const max = document.getElementById('max-range').value;
    
    if (game.startGame(min, max)) {
        document.getElementById('setup-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');
    }
}

function handleAnswer(answer) {
    game.handleAnswer(answer);
}

function resetGame() {
    game.resetGame();
}