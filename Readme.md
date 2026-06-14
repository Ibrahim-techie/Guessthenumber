# 🎯 Number Guessing Game

A simple and interactive Number Guessing Game built using **HTML, CSS, and JavaScript**.

The game generates a random number between **1 and 100**, and the player has **10 attempts** to guess the correct number. After each guess, the game provides feedback indicating whether the guess is too high or too low.

---

## 🚀 Features

* Random number generation between 1 and 100
* Maximum of 10 guessing attempts
* Real-time feedback:

  * Too High
  * Too Low
  * Correct Guess
* Displays previous guesses
* Shows remaining attempts
* Input validation for invalid values
* Game reset functionality
* Hidden developer shortcut:

  * **Shift + A** reveals the answer and ends the game

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)

---

## 📂 Project Structure

```text
Number-Guessing-Game/
│
├── index.html
├── README.md
```

---

## 🎮 How to Play

1. Enter a number between **1 and 100**.
2. Click **Submit Guess**.
3. The game will tell you whether your guess is:

   * Too High
   * Too Low
   * Correct
4. Continue guessing until:

   * You find the correct number, or
   * You use all 10 attempts.
5. Click **Reset** to start a new game.

---

## 🧠 Game Logic

1. Generate a random number:

```javascript
let randomnumber = Math.floor(Math.random() * 100) + 1;
```

2. Validate user input.
3. Store all previous guesses.
4. Update remaining attempts.
5. Compare the guess with the random number.
6. End the game when:

   * The correct number is guessed.
   * Attempts reach zero.
7. Allow restarting with a new random number.

---

## 📸 Screenshot

Add a screenshot of your game here:

```text
assets/screenshot.png
```

Example:

```markdown
![Game Screenshot](assets/screenshot.png)
```

---

## 🔮 Future Improvements

* Difficulty levels (Easy, Medium, Hard)
* Score tracking
* Best score leaderboard
* Dark/Light theme toggle
* Sound effects
* Mobile-responsive design
* Timer mode

---

## 📚 Learning Outcomes

This project helped practice:

* DOM Manipulation
* Event Handling
* Form Validation
* JavaScript Functions
* Arrays
* Conditional Logic
* Dynamic UI Updates

---

## 👨‍💻 Author

**Ibrahim Hatodwala**

B.Tech Computer Science Student
Passionate about Full-Stack Development, JavaScript, React, Node.js, and DSA.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
