# Number Guessing Game



## Overview

This web-based game allows players to select a range of numbers and try to guess a randomly generated number within a limited number of attempts.

The interface provides clear instructions, hints, and feedback throughout the game.



## How to Play

1. **Choose a Range**  
   Select one of the three number ranges using the radio buttons:
   - 1–10
   - 1–100
   - 1–1000

2. **Start the Game**  
   The "Start" button will be enabled once a range is selected.  
   Click "Start" to begin the game.  
   A random number will be generated within the chosen range.

3. **Make Your Guesses**  
   Enter your guess in the input box and click "Check".  
   You will receive hints:
   - "Too low. Try again!"
   - "Too high. Try again!"
   - "Correct. Well done!"

4. **Track Your Progress**  
   The game displays:
   - The number of guesses left  
   - A list of previous guesses on the side panel

5. **Game Over**  
   The game ends when:
   - The correct number is guessed (message: "Congratulations!")  
   - The number of guesses reaches zero (message: "No more guesses left.")  

   A popup modal will appear with a "Play Again" button to restart the game.


---

## Features

- Random number generator  
- Interactive UI with radio buttons and buttons  
- Input validation for incorrect or out-of-range values  
- gives Hint after each guess  
- Guesses listed
- Modal popup when game ends 
- "Play Again" button to restart the game  

---

## Language used

- HTML5  
- CSS3  
- JavaScript (ES6)

---

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/moupcomingtalent/guess-number-game.git
