    # Counter App with Jump by 5

A simple React Counter App built using the `useState()` Hook.

## Features

* Increase counter by 1
* Decrease counter by 1
* Jump counter by 5
* Real-time UI updates
* Beginner-friendly React practice project

## Technologies Used

* React.js
* JavaScript (ES6)
* JSX
* CSS (optional)

## How It Works

This project uses React’s `useState()` Hook to manage the counter state.

```jsx id="a1b2c3"
const [num, setnum] = useState(0);
```

* `num` stores the current counter value
* `setnum()` updates the counter value

### Button Functions

### Increase

```jsx id="d4e5f6"
setnum(num + 1);
```

Increases the counter by 1.

### Decrease

```jsx id="g7h8i9"
setnum(num - 1);
```

Decreases the counter by 1.

### Jump by 5

```jsx id="j1k2l3"
setnum(num + 5);
```

Increases the counter by 5.

React automatically updates the UI whenever the state changes.

## Project Structure

```bash id="m4n5o6"
src/
 ├── App.jsx
 ├── main.jsx
 ├── index.css
```

## Installation

### 1. Clone the repository

```bash id="p7q8r9"
git clone your-repository-link
```

### 2. Move into project folder

```bash id="s1t2u3"
cd counter-app
```

### 3. Install dependencies

```bash id="v4w5x6"
npm install
```

### 4. Run the project

```bash id="y7z8a9"
npm run dev
```

## Learning Purpose

This project helps beginners understand:

* Functional Components
* `useState()` Hook
* Event Handling
* State Management
* Multiple button actions in React

## Author

Made by Sagar
