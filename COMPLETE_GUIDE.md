# Complete Guide: From Static HTML to Full-Stack Application

## A Comprehensive Tutorial for Understanding the ClubsNow Transformation

This document explains **everything** needed to understand how the simple HTML/CSS/JavaScript files in the `example` folder become the full-stack application in the main project. We assume zero prior knowledge of any technology.

---

# Table of Contents

1. [Part 1: How The Internet Works](#part-1-how-the-internet-works)
2. [Part 2: The Foundation - HTML, CSS, JavaScript](#part-2-the-foundation---html-css-javascript)
3. [Part 3: Understanding The Example Project](#part-3-understanding-the-example-project)
4. [Part 4: Why We Need More - The Limitations of Static Sites](#part-4-why-we-need-more---the-limitations-of-static-sites)
5. [Part 5: Introduction to Modern Web Development](#part-5-introduction-to-modern-web-development)
6. [Part 6: The Technology Stack Explained](#part-6-the-technology-stack-explained)
7. [Part 7: Project Architecture Overview](#part-7-project-architecture-overview)
8. [Part 8: The Backend - NestJS API](#part-8-the-backend---nestjs-api)
9. [Part 9: The Frontend - React Application](#part-9-the-frontend---react-application)
10. [Part 10: The Database - MySQL and TypeORM](#part-10-the-database---mysql-and-typeorm)
11. [Part 11: GraphQL - The API Language](#part-11-graphql---the-api-language)
12. [Part 12: Authentication and Security](#part-12-authentication-and-security)
13. [Part 13: State Management with Redux](#part-13-state-management-with-redux)
14. [Part 14: Docker and Containerization](#part-14-docker-and-containerization)
15. [Part 15: File-by-File Transformation Guide](#part-15-file-by-file-transformation-guide)
16. [Part 16: Development Workflow](#part-16-development-workflow)
17. [Part 17: Common Patterns and Best Practices](#part-17-common-patterns-and-best-practices)
18. [Appendix A: Glossary of Terms](#appendix-a-glossary-of-terms)
19. [Appendix B: Command Reference](#appendix-b-command-reference)
20. [Appendix C: Troubleshooting Guide](#appendix-c-troubleshooting-guide)

---

# Part 1: How The Internet Works

Before we can understand web development, we need to understand what happens when you type a URL into your browser and press Enter.

## 1.1 The Client-Server Model

The internet operates on a simple principle: **clients** request data from **servers**.

```
┌─────────────┐                    ┌─────────────┐
│   CLIENT    │ ──── Request ───→ │   SERVER    │
│  (Browser)  │ ←─── Response ─── │ (Computer)  │
└─────────────┘                    └─────────────┘
```

**Client**: Your web browser (Chrome, Firefox, Safari, Edge). It's the program you use to browse the internet.

**Server**: A computer somewhere in the world that stores website files and data. It "serves" content to anyone who requests it.

## 1.2 What Happens When You Visit a Website

Let's trace what happens when you type `www.google.com` into your browser:

### Step 1: DNS Lookup
Your browser doesn't understand "www.google.com" - it needs a numerical address (IP address). It asks a DNS (Domain Name System) server: "What's the IP address for google.com?"

```
Browser: "What's the IP of google.com?"
DNS: "It's 142.250.80.46"
```

### Step 2: TCP Connection
Your browser establishes a connection to that IP address. Think of it like making a phone call - you dial the number and wait for someone to answer.

### Step 3: HTTP Request
Your browser sends a message asking for the webpage:

```
GET / HTTP/1.1
Host: www.google.com
```

This is called an **HTTP Request**. HTTP (Hypertext Transfer Protocol) is the language browsers and servers use to communicate.

### Step 4: Server Processing
The server receives your request, finds the appropriate content, and prepares a response.

### Step 5: HTTP Response
The server sends back the content:

```
HTTP/1.1 200 OK
Content-Type: text/html

<!DOCTYPE html>
<html>
<head><title>Google</title></head>
<body>...</body>
</html>
```

### Step 6: Rendering
Your browser receives the HTML, reads it, and draws (renders) the webpage on your screen.

## 1.3 HTTP Methods

HTTP defines different types of requests for different purposes:

| Method | Purpose | Example |
|--------|---------|---------|
| `GET` | Retrieve data | Loading a webpage |
| `POST` | Send new data | Submitting a form |
| `PUT` | Update existing data | Editing your profile |
| `DELETE` | Remove data | Deleting a post |
| `PATCH` | Partially update data | Changing just your email |

## 1.4 URLs Explained

A URL (Uniform Resource Locator) is the address of a resource on the internet:

```
https://www.example.com:443/clubs/chess?search=tournament#rules
└─┬─┘   └──────┬──────┘└┬┘ └────┬────┘ └──────┬──────┘ └──┬──┘
  │            │        │       │             │           │
Protocol    Domain    Port    Path         Query       Fragment
```

- **Protocol**: `https` (secure) or `http` (not secure)
- **Domain**: The website's name
- **Port**: The "door" to enter (443 for HTTPS, 80 for HTTP)
- **Path**: Location of the specific page
- **Query**: Extra parameters (after `?`)
- **Fragment**: Jump to a section (after `#`)

## 1.5 What is a Port?

Imagine a server as an apartment building. The IP address is the building's street address. The port number is the apartment number.

A single server can run many different services:
- Port 80: HTTP web server
- Port 443: HTTPS secure web server
- Port 3306: MySQL database
- Port 6379: Redis cache
- Port 3000: Development server

When developing locally, you'll often see `localhost:3000` - that means "my own computer, port 3000."

---

# Part 2: The Foundation - HTML, CSS, JavaScript

These three technologies are the foundation of ALL websites. Everything you see on the internet is built with these.

## 2.1 HTML - The Structure

**HTML (HyperText Markup Language)** defines the structure and content of a webpage. Think of it as the skeleton of a body.

### Basic HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
        </nav>
    </header>
    
    <main>
        <h1>Welcome to My Website</h1>
        <p>This is a paragraph of text.</p>
    </main>
    
    <footer>
        <p>&copy; 2026 My Website</p>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>
```

### HTML Elements Explained

HTML is made of **elements** wrapped in **tags**:

```html
<tagname attribute="value">Content</tagname>
```

- **Opening tag**: `<tagname>`
- **Closing tag**: `</tagname>`
- **Attribute**: Extra information about the element
- **Content**: What appears between the tags

### Common HTML Elements

| Element | Purpose | Example |
|---------|---------|---------|
| `<div>` | Generic container | `<div class="card">...</div>` |
| `<span>` | Inline container | `<span class="highlight">text</span>` |
| `<h1>` to `<h6>` | Headings | `<h1>Main Title</h1>` |
| `<p>` | Paragraph | `<p>Some text here.</p>` |
| `<a>` | Link | `<a href="/page">Click me</a>` |
| `<img>` | Image | `<img src="photo.jpg" alt="description">` |
| `<button>` | Clickable button | `<button>Submit</button>` |
| `<input>` | Form input | `<input type="text" placeholder="Name">` |
| `<form>` | Form container | `<form action="/submit">...</form>` |
| `<ul>`, `<ol>` | Lists | `<ul><li>Item</li></ul>` |
| `<table>` | Table | `<table><tr><td>Cell</td></tr></table>` |
| `<header>` | Page header | `<header>...</header>` |
| `<nav>` | Navigation | `<nav>...</nav>` |
| `<main>` | Main content | `<main>...</main>` |
| `<footer>` | Page footer | `<footer>...</footer>` |
| `<section>` | Thematic section | `<section>...</section>` |
| `<article>` | Self-contained content | `<article>...</article>` |

### The DOM (Document Object Model)

When a browser reads HTML, it creates a tree structure in memory called the DOM:

```
                    Document
                       │
                      html
                    /      \
                 head      body
                /    \    /    \
            title   meta  div   script
                          /  \
                         p   button
```

JavaScript can manipulate this tree to change the page dynamically.

## 2.2 CSS - The Style

**CSS (Cascading Style Sheets)** controls how HTML elements look. Think of it as the skin, clothes, and makeup on the skeleton.

### CSS Syntax

```css
selector {
    property: value;
    another-property: another-value;
}
```

### Example CSS

```css
/* Select all paragraphs */
p {
    color: blue;
    font-size: 16px;
}

/* Select element with class "card" */
.card {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    padding: 20px;
}

/* Select element with id "header" */
#header {
    background: #B80003;
    height: 80px;
}

/* Select button inside card */
.card button {
    background: #2C6BC9;
    color: white;
}

/* Hover state */
.card:hover {
    transform: scale(1.05);
}
```

### CSS Selectors

| Selector | Meaning | Example |
|----------|---------|---------|
| `element` | Select by tag name | `p`, `div`, `button` |
| `.class` | Select by class | `.card`, `.active` |
| `#id` | Select by id | `#header`, `#main` |
| `element.class` | Element with class | `div.card` |
| `parent child` | Child inside parent | `.card button` |
| `parent > child` | Direct child only | `.card > p` |
| `:hover` | Mouse over state | `.button:hover` |
| `:focus` | Focused element | `input:focus` |
| `::before` | Insert before | `.icon::before` |
| `[attr]` | Has attribute | `[disabled]` |
| `[attr="val"]` | Attribute equals | `[type="text"]` |

### The Box Model

Every HTML element is a rectangular box with four layers:

```
┌─────────────────────────────────────────┐
│                MARGIN                    │
│  ┌───────────────────────────────────┐  │
│  │            BORDER                  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │         PADDING              │  │  │
│  │  │  ┌───────────────────────┐  │  │  │
│  │  │  │       CONTENT         │  │  │  │
│  │  │  │   (text, images)      │  │  │  │
│  │  │  └───────────────────────┘  │  │  │
│  │  └─────────────────────────────┘  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

```css
.box {
    /* Content size */
    width: 200px;
    height: 100px;
    
    /* Padding - space inside the border */
    padding: 20px;
    
    /* Border - the line around the element */
    border: 2px solid black;
    
    /* Margin - space outside the border */
    margin: 10px;
}
```

### CSS Layout Systems

#### Flexbox (One Dimension)

For laying out items in a row or column:

```css
.container {
    display: flex;
    flex-direction: row;        /* or column */
    justify-content: center;    /* horizontal alignment */
    align-items: center;        /* vertical alignment */
    gap: 20px;                  /* space between items */
}

.item {
    flex: 1;                    /* grow to fill space */
}
```

#### CSS Grid (Two Dimensions)

For complex layouts with rows AND columns:

```css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
    grid-template-rows: auto;
    gap: 20px;
}

.grid-item {
    grid-column: span 2;        /* spans 2 columns */
}
```

### Responsive Design

Making websites work on all screen sizes:

```css
/* Default styles (mobile first) */
.card {
    width: 100%;
}

/* Tablet and up */
@media (min-width: 768px) {
    .card {
        width: 50%;
    }
}

/* Desktop and up */
@media (min-width: 1024px) {
    .card {
        width: 33.33%;
    }
}
```

## 2.3 JavaScript - The Behavior

**JavaScript** makes web pages interactive. It's a programming language that runs in your browser. Think of it as the muscles that make the body move.

### Basic JavaScript Concepts

#### Variables

Variables store data:

```javascript
// Modern way (use these)
let name = "Alice";        // Can be changed later
const age = 25;            // Cannot be changed (constant)

// Old way (avoid)
var oldStyle = "don't use this";
```

#### Data Types

```javascript
// String - text
let text = "Hello, World!";

// Number - integers and decimals
let count = 42;
let price = 19.99;

// Boolean - true or false
let isActive = true;
let isDeleted = false;

// Array - list of items
let colors = ["red", "green", "blue"];
let firstColor = colors[0];  // "red"

// Object - collection of key-value pairs
let user = {
    name: "Alice",
    age: 25,
    email: "alice@example.com"
};
let userName = user.name;  // "Alice"

// Null - intentionally empty
let nothing = null;

// Undefined - not yet assigned
let notDefined;  // undefined
```

#### Functions

Functions are reusable blocks of code:

```javascript
// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Function expression
const greet = function(name) {
    return "Hello, " + name + "!";
};

// Arrow function (modern, concise)
const greet = (name) => {
    return "Hello, " + name + "!";
};

// Arrow function (even shorter for single expressions)
const greet = (name) => "Hello, " + name + "!";

// Using the function
let message = greet("Alice");  // "Hello, Alice!"
```

#### Control Flow

```javascript
// If/else
if (age >= 18) {
    console.log("Adult");
} else if (age >= 13) {
    console.log("Teenager");
} else {
    console.log("Child");
}

// Ternary operator (inline if/else)
let status = age >= 18 ? "Adult" : "Minor";

// Switch
switch (color) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Caution");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Unknown");
}
```

#### Loops

```javascript
// For loop
for (let i = 0; i < 5; i++) {
    console.log(i);  // 0, 1, 2, 3, 4
}

// For...of (iterate over values)
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
    console.log(fruit);  // apple, banana, cherry
}

// For...in (iterate over keys/indices)
for (const index in fruits) {
    console.log(index);  // 0, 1, 2
}

// While loop
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// Array methods (functional style - preferred)
fruits.forEach(fruit => console.log(fruit));
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
const longFruits = fruits.filter(fruit => fruit.length > 5);
```

### DOM Manipulation

JavaScript can read and modify the webpage:

```javascript
// Get elements
const element = document.getElementById("myId");
const element = document.querySelector(".myClass");
const elements = document.querySelectorAll("p");

// Read/write content
element.textContent = "New text";
element.innerHTML = "<strong>Bold text</strong>";

// Read/write attributes
element.getAttribute("href");
element.setAttribute("href", "/new-page");

// Read/write styles
element.style.color = "red";
element.style.backgroundColor = "blue";

// Add/remove classes
element.classList.add("active");
element.classList.remove("active");
element.classList.toggle("active");

// Create elements
const newDiv = document.createElement("div");
newDiv.textContent = "Hello";
document.body.appendChild(newDiv);

// Remove elements
element.remove();
```

### Event Handling

Responding to user actions:

```javascript
// Method 1: addEventListener (recommended)
const button = document.querySelector("#myButton");
button.addEventListener("click", function(event) {
    console.log("Button clicked!");
    console.log("Event details:", event);
});

// Method 2: Arrow function
button.addEventListener("click", (event) => {
    console.log("Clicked!");
});

// Method 3: Inline in HTML (avoid this)
// <button onclick="handleClick()">Click</button>

// Common events
element.addEventListener("click", handler);      // Mouse click
element.addEventListener("dblclick", handler);   // Double click
element.addEventListener("mouseover", handler);  // Mouse enters
element.addEventListener("mouseout", handler);   // Mouse leaves
element.addEventListener("keydown", handler);    // Key pressed
element.addEventListener("keyup", handler);      // Key released
element.addEventListener("submit", handler);     // Form submitted
element.addEventListener("change", handler);     // Input changed
element.addEventListener("scroll", handler);     // Page scrolled
element.addEventListener("load", handler);       // Page loaded
```

### Asynchronous JavaScript

Web requests take time. JavaScript handles this with async code:

#### Callbacks (Old Way)

```javascript
function fetchData(url, callback) {
    // Simulating an API call
    setTimeout(() => {
        const data = { name: "Alice" };
        callback(data);
    }, 1000);
}

fetchData("/api/user", function(data) {
    console.log(data);
});
```

#### Promises (Better)

```javascript
function fetchData(url) {
    return new Promise((resolve, reject) => {
        // Simulating an API call
        setTimeout(() => {
            const success = true;
            if (success) {
                resolve({ name: "Alice" });
            } else {
                reject(new Error("Failed to fetch"));
            }
        }, 1000);
    });
}

fetchData("/api/user")
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

#### Async/Await (Best - Modern)

```javascript
async function loadUser() {
    try {
        const response = await fetch("/api/user");
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error:", error);
    }
}

loadUser();
```

### The Fetch API

Making HTTP requests from JavaScript:

```javascript
// GET request
const response = await fetch("/api/clubs");
const clubs = await response.json();

// POST request
const response = await fetch("/api/clubs", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Chess Club",
        description: "Learn and play chess"
    })
});

// With error handling
async function createClub(clubData) {
    try {
        const response = await fetch("/api/clubs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(clubData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const newClub = await response.json();
        return newClub;
    } catch (error) {
        console.error("Failed to create club:", error);
        throw error;
    }
}
```

---

# Part 3: Understanding The Example Project

Now let's look at what's in the `example` folder and understand how it works.

## 3.1 Project Structure

```
example/
├── index.html              # Landing page
├── LogIn.html              # Login page
├── SignUp.html             # Registration page
├── schoolClubBrowser.html  # Club browsing page
├── club.html               # Individual club page
├── announcements.html      # Announcements page
├── calendar.html           # Calendar page
├── chat.html               # Chat page
├── forum.html              # Forum page
├── TOS.html                # Terms of Service
│
├── styles/                 # CSS files
│   ├── landing.css         # Landing page styles
│   ├── SignUp.css          # Login/signup styles
│   ├── styles.css          # Club browser styles
│   ├── announcements.css   # Announcements styles
│   ├── calendar.css        # Calendar styles
│   ├── chat.css            # Chat styles
│   └── ...
│
├── script/                 # JavaScript files
│   ├── stars.js            # Starfield animation
│   ├── monitorRotation.js  # 3D monitor effect
│   ├── sampleClubDisplay.js # Club cards display
│   ├── search.js           # Search functionality
│   ├── login.js            # Login form handling
│   ├── signIn.js           # Signup validation
│   ├── chat.js             # Chat functionality
│   └── ...
│
├── assets/                 # Images
│   ├── clubsNowLogo.png    # Logo
│   ├── chess.png           # Club images
│   └── ...
│
└── data/
    └── clubDataExamples.json # Club data
```

## 3.2 How The Example Works

### Page Navigation

This is a **Multi-Page Application (MPA)**. Each HTML file is a separate page:

```
User clicks link → Browser loads new HTML file → Page refreshes → New page appears
```

```html
<!-- In index.html -->
<a href="schoolClubBrowser.html">Browse Clubs</a>

<!-- This causes a FULL page reload -->
```

### Data Storage

The example uses a JSON file for club data:

```json
// data/clubDataExamples.json
[
    {
        "name": "Chess Club",
        "img": "/assets/chess.png",
        "description": "Learn and play chess..."
    },
    {
        "name": "Drama Club",
        "img": "/assets/drama.png",
        "description": "Express yourself..."
    }
]
```

JavaScript loads this data:

```javascript
// script/sampleClubDisplay.js
async function loadClubs() {
    const response = await fetch('data/clubDataExamples.json');
    const clubs = await response.json();
    
    clubs.forEach(club => {
        createClubCard(club);
    });
}
```

### User Authentication (Simulated)

The example has login/signup forms, but there's no real authentication:

```javascript
// script/login.js
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // This just makes an API call to a non-existent backend
    const response = await fetch('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    
    // Would redirect if successful
    window.location.href = '/dashboard';
});
```

### Visual Effects

#### Starfield Animation

```javascript
// script/stars.js
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        speed: Math.random() * 0.5
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
        
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
    });
    
    requestAnimationFrame(animate);
}

animate();
```

#### 3D Monitor Rotation

```javascript
// script/monitorRotation.js
const monitor = document.querySelector('.monitor');

window.addEventListener('scroll', () => {
    const scrollProgress = window.scrollY / window.innerHeight;
    const rotation = scrollProgress * -90;  // 0 to -90 degrees
    
    monitor.style.transform = `rotateX(${rotation}deg)`;
});
```

## 3.3 File Analysis

### index.html - Landing Page

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles/landing.css">
</head>
<body>
    <!-- Starfield background -->
    <canvas id="starfield"></canvas>
    
    <!-- Fixed header -->
    <header>
        <img src="assets/clubsNowLogo.png" alt="Logo">
        <nav>
            <a href="announcements.html">Announcements</a>
            <a href="calendar.html">Calendar</a>
        </nav>
        <div class="auth-buttons">
            <a href="LogIn.html">Login</a>
            <a href="SignUp.html">Register</a>
        </div>
    </header>
    
    <!-- Hero section -->
    <section class="hero">
        <h1>The #1 place to find your community</h1>
        <a href="schoolClubBrowser.html" class="cta">Get Started</a>
    </section>
    
    <!-- 3D Monitor preview -->
    <section class="monitor-section">
        <div class="monitor">
            <!-- Embedded preview of club cards -->
        </div>
    </section>
    
    <script src="script/stars.js"></script>
    <script src="script/monitorRotation.js"></script>
</body>
</html>
```

### schoolClubBrowser.html - Club List

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles/styles.css">
</head>
<body>
    <header><!-- Same header --></header>
    
    <!-- Search and filter -->
    <div class="search-container">
        <input type="text" id="search" placeholder="Search clubs...">
        <button id="filter-btn">Filter</button>
    </div>
    
    <!-- Club grid -->
    <div id="clubs-container" class="clubs-grid">
        <!-- JavaScript will populate this -->
    </div>
    
    <script src="script/sampleClubDisplay.js"></script>
    <script src="script/search.js"></script>
</body>
</html>
```

---

# Part 4: Why We Need More - The Limitations of Static Sites

The example folder works, but it has serious limitations that make it unsuitable for a real application.

## 4.1 No Real Data Persistence

**Problem**: Data is stored in a JSON file. Any changes are lost when you refresh.

```javascript
// If a user "joins" a club...
clubs[0].members.push(currentUser);
// This only changes the variable in memory
// Refresh the page, and it's gone
```

**Solution Needed**: A database that permanently stores data.

## 4.2 No Real Authentication

**Problem**: Anyone can access any page. There's no way to verify who a user is.

```javascript
// Example tries to login, but...
// - Passwords aren't securely stored
// - There's no session management
// - Anyone can pretend to be logged in
```

**Solution Needed**: A backend server with proper authentication.

## 4.3 No Authorization

**Problem**: Even if we knew who a user was, there's no way to control what they can do.

```javascript
// Can this user edit this club? Delete this post?
// The example can't answer these questions
```

**Solution Needed**: Role-based access control on a server.

## 4.4 Code Duplication

**Problem**: The same header appears in every HTML file. Change it once, change it everywhere.

```html
<!-- index.html -->
<header>
    <nav>...</nav>
</header>

<!-- schoolClubBrowser.html - SAME HEADER COPY-PASTED -->
<header>
    <nav>...</nav>
</header>

<!-- Every file has its own copy -->
```

**Solution Needed**: Components that can be reused.

## 4.5 Full Page Reloads

**Problem**: Every navigation causes a full page reload.

```
Click link → Download new HTML → Download CSS → Download JS → Render → Ready

This takes 1-3 seconds each time!
```

**Solution Needed**: Single Page Application that only updates what changed.

## 4.6 No Real-Time Updates

**Problem**: To see new messages or announcements, you must refresh.

```javascript
// Chat page only shows messages that existed when you loaded
// Someone sends a message? You don't see it until you refresh
```

**Solution Needed**: WebSockets for real-time communication.

## 4.7 No Data Validation

**Problem**: Forms accept any input, even invalid data.

```html
<!-- User could enter anything -->
<input type="text" name="email">
<!-- No check if it's actually an email -->
```

**Solution Needed**: Server-side validation.

## 4.8 Security Vulnerabilities

**Problem**: Static sites are vulnerable to attacks.

```javascript
// Cross-Site Scripting (XSS)
// If user input isn't sanitized:
element.innerHTML = userInput;
// Attacker could inject: <script>stealCookies()</script>
```

**Solution Needed**: Proper sanitization and security headers.

---

# Part 5: Introduction to Modern Web Development

To solve the problems above, we need a modern web application architecture.

## 5.1 The Three-Tier Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION TIER                         │
│                    (React Frontend)                          │
│     What the user sees and interacts with                   │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ HTTP/GraphQL
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION TIER                          │
│                    (NestJS Backend)                          │
│     Business logic, authentication, data processing         │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ SQL Queries
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                       DATA TIER                              │
│                    (MySQL Database)                          │
│     Permanent storage of all application data               │
└─────────────────────────────────────────────────────────────┘
```

## 5.2 Frontend vs Backend

### Frontend (Client-Side)
- Runs in the user's browser
- What the user sees
- Written in HTML, CSS, JavaScript (React)
- Cannot access the database directly
- Cannot keep secrets (code is visible to users)

### Backend (Server-Side)
- Runs on a server you control
- Invisible to users
- Can access the database
- Can keep secrets (API keys, passwords)
- Validates and processes data

## 5.3 Single Page Applications (SPA)

Instead of multiple HTML files, we have ONE HTML file and JavaScript handles everything:

```
Traditional Multi-Page App:
Page A → Full Reload → Page B → Full Reload → Page C

Single Page App:
Page A → Update DOM → Page B → Update DOM → Page C
(Only the changed parts are updated, no reload needed)
```

Benefits:
- Faster navigation (no full reloads)
- Better user experience
- Can work offline
- Feels like a native app

## 5.4 APIs (Application Programming Interface)

APIs are how the frontend and backend communicate:

```
Frontend: "Hey backend, give me all the clubs"
          GET /api/clubs

Backend:  "Here are the clubs"
          [{ "name": "Chess Club" }, { "name": "Drama Club" }]
```

### REST API
Traditional API style using HTTP methods:

```
GET    /api/clubs           → Get all clubs
GET    /api/clubs/123       → Get club with ID 123
POST   /api/clubs           → Create new club
PUT    /api/clubs/123       → Update club 123
DELETE /api/clubs/123       → Delete club 123
```

### GraphQL API
Modern API style - ask for exactly what you need:

```graphql
# Instead of multiple REST calls:
# GET /api/clubs/123
# GET /api/clubs/123/members
# GET /api/clubs/123/announcements

# One GraphQL query:
query {
    club(id: "123") {
        name
        description
        members {
            name
            role
        }
        announcements {
            title
            date
        }
    }
}
```

## 5.5 Package Managers

We don't write every line of code ourselves. We use **packages** (libraries) written by others:

```bash
# npm (Node Package Manager) - comes with Node.js
npm install react            # Install a package
npm install                  # Install all packages listed in package.json
npm uninstall react          # Remove a package
npm update                   # Update all packages
```

### package.json

Every JavaScript project has this file listing its dependencies:

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2.0",          // Needed for production
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",      // Only needed for development
    "vite": "^5.0.0"
  },
  "scripts": {
    "dev": "vite",               // npm run dev
    "build": "vite build"        // npm run build
  }
}
```

## 5.6 Build Tools

Modern JavaScript needs to be transformed before browsers can use it:

```
Source Code (TypeScript, JSX)
         │
         ▼
    Build Tool (Vite)
         │
         ▼
Browser-Ready Code (JavaScript, CSS)
```

### Why Build?

1. **TypeScript → JavaScript**: Browsers don't understand TypeScript
2. **JSX → JavaScript**: Browsers don't understand React's JSX
3. **Bundling**: Combine 1000 files into a few files
4. **Minification**: Remove whitespace, shorten variable names
5. **Optimization**: Tree-shaking (remove unused code)

---

# Part 6: The Technology Stack Explained

Let's understand every technology in our project.

## 6.1 Node.js

**What it is**: JavaScript runtime for servers

Normally, JavaScript only runs in browsers. Node.js lets you run JavaScript on servers.

```javascript
// This JavaScript runs on a SERVER, not in a browser
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from Node.js server!');
});

server.listen(3000);
```

**Why we use it**: Both our frontend build tools and backend server run on Node.js.

## 6.2 TypeScript

**What it is**: JavaScript with types

JavaScript doesn't check variable types:

```javascript
// JavaScript - no errors until runtime
function add(a, b) {
    return a + b;
}
add("hello", 5);  // Returns "hello5" - probably not what you wanted
```

TypeScript catches errors at compile time:

```typescript
// TypeScript - error shown immediately in editor
function add(a: number, b: number): number {
    return a + b;
}
add("hello", 5);  // ERROR: Argument of type 'string' is not assignable to parameter of type 'number'
```

### Basic TypeScript

```typescript
// Type annotations
let name: string = "Alice";
let age: number = 25;
let isActive: boolean = true;
let items: string[] = ["a", "b", "c"];

// Type inference (TypeScript figures it out)
let name = "Alice";  // TypeScript knows it's a string

// Function types
function greet(name: string): string {
    return "Hello, " + name;
}

// Object types with interfaces
interface User {
    id: string;
    name: string;
    email: string;
    age?: number;  // Optional (may not exist)
}

function printUser(user: User) {
    console.log(user.name);
}

// Union types (can be one OR the other)
let value: string | number = "hello";
value = 42;  // Also valid

// Generics (types that work with any type)
function identity<T>(value: T): T {
    return value;
}
identity<string>("hello");  // Returns string
identity<number>(42);       // Returns number
```

## 6.3 React

**What it is**: A library for building user interfaces

React lets you build reusable UI components:

```jsx
// A React component
function Welcome({ name }) {
    return <h1>Hello, {name}!</h1>;
}

// Using it
<Welcome name="Alice" />   // Renders: <h1>Hello, Alice!</h1>
```

### JSX - JavaScript XML

React uses JSX, a syntax that looks like HTML in JavaScript:

```jsx
// This JSX:
const element = <h1 className="title">Hello, {name}!</h1>;

// Compiles to this JavaScript:
const element = React.createElement(
    'h1',
    { className: 'title' },
    'Hello, ',
    name,
    '!'
);
```

### React Components

```jsx
// Function component (modern, preferred)
function Greeting({ name, age }) {
    return (
        <div>
            <h1>Hello, {name}!</h1>
            <p>You are {age} years old.</p>
        </div>
    );
}

// Using the component
<Greeting name="Alice" age={25} />
```

### React Hooks

Hooks let components have state and side effects:

```jsx
import { useState, useEffect } from 'react';

function Counter() {
    // useState: component remembers this value between renders
    const [count, setCount] = useState(0);
    
    // useEffect: run code when component mounts or dependencies change
    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);  // Re-run when count changes
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
```

### Common Hooks

| Hook | Purpose | Example |
|------|---------|---------|
| `useState` | Store component state | `const [value, setValue] = useState(initial)` |
| `useEffect` | Side effects (API calls, subscriptions) | `useEffect(() => { ... }, [deps])` |
| `useContext` | Access shared data | `const theme = useContext(ThemeContext)` |
| `useRef` | Reference DOM elements | `const inputRef = useRef(null)` |
| `useMemo` | Memoize expensive calculations | `const result = useMemo(() => compute(), [deps])` |
| `useCallback` | Memoize functions | `const fn = useCallback(() => {}, [deps])` |

### React Router

For navigation in single-page apps:

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/clubs">Clubs</Link>
            </nav>
            
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/clubs" element={<Clubs />} />
                <Route path="/clubs/:id" element={<ClubDetail />} />
            </Routes>
        </BrowserRouter>
    );
}
```

## 6.4 Vite

**What it is**: A fast build tool for modern web projects

```bash
# Development mode - instant hot reloading
npm run dev

# Production build - optimized output
npm run build
```

### vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        proxy: {
            // Requests to /api go to backend
            '/api': 'http://localhost:4000',
            '/graphql': 'http://localhost:4000'
        }
    }
});
```

## 6.5 Tailwind CSS

**What it is**: Utility-first CSS framework

Instead of writing custom CSS, use pre-made utility classes:

```html
<!-- Traditional CSS -->
<div class="card">...</div>
<style>
.card {
    background: white;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>

<!-- Tailwind CSS -->
<div class="bg-white rounded-lg p-4 shadow-md">...</div>
```

### Common Tailwind Classes

```html
<!-- Spacing -->
<div class="p-4">         <!-- padding: 1rem -->
<div class="m-4">         <!-- margin: 1rem -->
<div class="px-4">        <!-- padding-left and right: 1rem -->
<div class="py-4">        <!-- padding-top and bottom: 1rem -->
<div class="mt-4">        <!-- margin-top: 1rem -->

<!-- Sizing -->
<div class="w-full">      <!-- width: 100% -->
<div class="h-screen">    <!-- height: 100vh -->
<div class="max-w-md">    <!-- max-width: 28rem -->

<!-- Colors -->
<div class="bg-red-500">  <!-- background: red -->
<div class="text-white">  <!-- color: white -->
<div class="border-gray-200"> <!-- border-color: gray -->

<!-- Flexbox -->
<div class="flex">        <!-- display: flex -->
<div class="flex-col">    <!-- flex-direction: column -->
<div class="items-center"><!-- align-items: center -->
<div class="justify-between"> <!-- justify-content: space-between -->
<div class="gap-4">       <!-- gap: 1rem -->

<!-- Grid -->
<div class="grid">        <!-- display: grid -->
<div class="grid-cols-3"> <!-- grid-template-columns: repeat(3, 1fr) -->

<!-- Text -->
<p class="text-lg">       <!-- font-size: 1.125rem -->
<p class="font-bold">     <!-- font-weight: bold -->
<p class="text-center">   <!-- text-align: center -->

<!-- Borders -->
<div class="rounded-lg">  <!-- border-radius: 0.5rem -->
<div class="border">      <!-- border: 1px solid -->
<div class="shadow-md">   <!-- box-shadow -->

<!-- Responsive -->
<div class="md:flex">     <!-- flex only on medium+ screens -->
<div class="lg:grid-cols-4"> <!-- 4 columns on large+ screens -->

<!-- Hover/State -->
<button class="hover:bg-blue-600"> <!-- bg-blue-600 on hover -->
<input class="focus:ring-2">       <!-- ring on focus -->
```

## 6.6 NestJS

**What it is**: A framework for building server applications

NestJS provides structure for Node.js backends using decorators and modules:

```typescript
// A simple NestJS controller
import { Controller, Get, Post, Body, Param } from '@nestjs/common';

@Controller('clubs')  // Handles /clubs routes
export class ClubsController {
    
    @Get()  // GET /clubs
    findAll() {
        return this.clubsService.findAll();
    }
    
    @Get(':id')  // GET /clubs/123
    findOne(@Param('id') id: string) {
        return this.clubsService.findOne(id);
    }
    
    @Post()  // POST /clubs
    create(@Body() createClubDto: CreateClubDto) {
        return this.clubsService.create(createClubDto);
    }
}
```

### NestJS Architecture

```
Module
├── Controller (handles HTTP requests)
├── Service (business logic)
├── Entity (database model)
└── DTO (data transfer object)
```

### Decorators Explained

Decorators are special annotations that add behavior:

```typescript
@Controller('clubs')  // This class handles /clubs routes
class ClubsController {
    
    @Get()            // This method handles GET requests
    @UseGuards(AuthGuard)  // Require authentication
    findAll() { }
    
    @Post()           // This method handles POST requests
    @Body() data      // Extract request body
    create(@Body() data) { }
}
```

## 6.7 TypeORM

**What it is**: Object-Relational Mapping for databases

TypeORM lets you work with databases using TypeScript objects instead of SQL:

```typescript
// Define an entity (database table)
@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column()
    name: string;
    
    @Column({ unique: true })
    email: string;
    
    @OneToMany(() => ClubMember, member => member.user)
    memberships: ClubMember[];
}

// Use it (instead of writing SQL)
const user = await userRepository.findOne({
    where: { email: 'alice@example.com' },
    relations: ['memberships']
});

// TypeORM generates this SQL:
// SELECT * FROM users WHERE email = 'alice@example.com'
// SELECT * FROM club_members WHERE userId = '...'
```

### Entity Relations

```typescript
// One-to-Many: One user has many memberships
@Entity()
class User {
    @OneToMany(() => ClubMember, member => member.user)
    memberships: ClubMember[];
}

// Many-to-One: Many memberships belong to one user
@Entity()
class ClubMember {
    @ManyToOne(() => User, user => user.memberships)
    user: User;
    
    @ManyToOne(() => Club, club => club.members)
    club: Club;
}

// Many-to-Many: Users attend many events, events have many attendees
@Entity()
class Event {
    @ManyToMany(() => User)
    @JoinTable()
    attendees: User[];
}
```

## 6.8 GraphQL

**What it is**: A query language for APIs

### Why GraphQL over REST?

REST problem - Over-fetching and under-fetching:

```
// I need user name and their clubs
GET /api/users/123       → Returns ALL user fields (too much)
GET /api/users/123/clubs → Second request needed (too many requests)
```

GraphQL solution - Ask for exactly what you need:

```graphql
query {
    user(id: "123") {
        name           # Only get name
        clubs {        # Get clubs in same request
            name
        }
    }
}
```

### GraphQL Concepts

```graphql
# QUERIES - Read data
query GetClubs {
    clubs {
        id
        name
        memberCount
    }
}

# MUTATIONS - Write data
mutation CreateClub($input: CreateClubInput!) {
    createClub(input: $input) {
        id
        name
    }
}

# SUBSCRIPTIONS - Real-time updates
subscription OnNewMessage {
    messageReceived {
        id
        content
        sender {
            name
        }
    }
}
```

### Apollo Client (Frontend)

```typescript
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_CLUBS = gql`
    query GetClubs {
        clubs {
            id
            name
        }
    }
`;

function ClubsList() {
    const { loading, error, data } = useQuery(GET_CLUBS);
    
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error!</p>;
    
    return (
        <ul>
            {data.clubs.map(club => (
                <li key={club.id}>{club.name}</li>
            ))}
        </ul>
    );
}
```

### Apollo Server (Backend)

```typescript
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';

@Resolver(() => Club)
export class ClubsResolver {
    
    @Query(() => [Club])
    clubs() {
        return this.clubsService.findAll();
    }
    
    @Mutation(() => Club)
    createClub(@Args('input') input: CreateClubInput) {
        return this.clubsService.create(input);
    }
}
```

## 6.9 MySQL

**What it is**: A relational database

### SQL Basics

```sql
-- Create a table
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data
INSERT INTO users (id, email, name) VALUES ('abc123', 'alice@example.com', 'Alice');

-- Read data
SELECT * FROM users WHERE email = 'alice@example.com';
SELECT name, email FROM users WHERE id = 'abc123';

-- Update data
UPDATE users SET name = 'Alice Smith' WHERE id = 'abc123';

-- Delete data
DELETE FROM users WHERE id = 'abc123';

-- Join tables
SELECT users.name, clubs.name
FROM users
JOIN club_members ON users.id = club_members.user_id
JOIN clubs ON club_members.club_id = clubs.id;
```

## 6.10 Redis

**What it is**: An in-memory data store for caching

Redis is extremely fast because it stores data in memory (RAM) instead of disk.

Uses:
- Session storage
- Caching API responses
- Rate limiting
- Real-time features (pub/sub)

```javascript
// Store a value
await redis.set('user:123', JSON.stringify(user));

// Get a value
const user = JSON.parse(await redis.get('user:123'));

// Set with expiration (1 hour)
await redis.setex('session:abc', 3600, sessionData);
```

## 6.11 Docker

**What it is**: Containerization platform

Docker packages applications with all their dependencies:

```
Without Docker:
- "It works on my machine!"
- Different Node.js versions
- Different MySQL versions
- Configuration differences

With Docker:
- Same environment everywhere
- Development = Staging = Production
- Easy setup with one command
```

### Dockerfile

Instructions to build a container image:

```dockerfile
# Start from Node.js base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 4000

# Start command
CMD ["node", "dist/main.js"]
```

### docker-compose.yml

Run multiple containers together:

```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: clubsnow
    ports:
      - "3306:3306"
  
  api:
    build:
      context: .
      dockerfile: Dockerfile.api
    ports:
      - "4000:4000"
    depends_on:
      - mysql
    environment:
      DB_HOST: mysql
      DB_PORT: 3306
  
  web:
    build:
      context: .
      dockerfile: Dockerfile.web
    ports:
      - "3000:80"
    depends_on:
      - api
```

---

# Part 7: Project Architecture Overview

Now let's see how all these technologies fit together in our project.

## 7.1 Monorepo Structure

A **monorepo** is a single repository containing multiple projects:

```
clubsnow/
├── apps/
│   ├── api/         # Backend (NestJS)
│   └── web/         # Frontend (React)
├── packages/
│   └── shared/      # Shared code (types, utilities)
├── docker/          # Docker configuration
├── package.json     # Root package.json
└── tsconfig.json    # Root TypeScript config
```

### Why Monorepo?

- **Shared code**: Types defined once, used everywhere
- **Atomic changes**: Update frontend and backend in one commit
- **Simplified dependencies**: One `node_modules` folder
- **Consistent tooling**: Same linting, formatting everywhere

## 7.2 Data Flow

```
User clicks "Join Club"
        │
        ▼
┌───────────────────┐
│  React Component  │  1. User interaction
│  (ClubDetail.tsx) │
└────────┬──────────┘
         │
         │ useMutation(JOIN_CLUB)
         ▼
┌───────────────────┐
│   Apollo Client   │  2. GraphQL mutation sent
│                   │
└────────┬──────────┘
         │
         │ POST /graphql { mutation joinClub }
         ▼
┌───────────────────┐
│      Nginx        │  3. Reverse proxy routes request
│                   │
└────────┬──────────┘
         │
         │ Forward to API container
         ▼
┌───────────────────┐
│   NestJS API      │  4. Process request
│  ClubsResolver    │
└────────┬──────────┘
         │
         │ this.clubsService.addMember()
         ▼
┌───────────────────┐
│   ClubsService    │  5. Business logic
│                   │
└────────┬──────────┘
         │
         │ clubMemberRepository.save()
         ▼
┌───────────────────┐
│     TypeORM       │  6. ORM generates SQL
│                   │
└────────┬──────────┘
         │
         │ INSERT INTO club_members...
         ▼
┌───────────────────┐
│      MySQL        │  7. Data persisted
│                   │
└───────────────────┘
         │
         │ Response bubbles back up
         ▼
    User sees "Joined!"
```

## 7.3 File Organization

### Backend (apps/api)

```
apps/api/src/
├── main.ts                 # Application entry point
├── app.module.ts           # Root module
│
├── auth/                   # Authentication module
│   ├── auth.module.ts
│   ├── auth.service.ts     # Login/register logic
│   ├── auth.resolver.ts    # GraphQL endpoints
│   ├── auth.controller.ts  # REST endpoints (OAuth)
│   ├── guards/             # Route protection
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   ├── strategies/         # Passport strategies
│   │   ├── jwt.strategy.ts
│   │   ├── local.strategy.ts
│   │   └── google.strategy.ts
│   └── dto/                # Data transfer objects
│       ├── login.input.ts
│       └── register.input.ts
│
├── users/                  # Users module
│   ├── users.module.ts
│   ├── users.service.ts
│   ├── users.resolver.ts
│   ├── user.entity.ts      # Database model
│   └── dto/
│
├── clubs/                  # Clubs module
│   ├── clubs.module.ts
│   ├── clubs.service.ts
│   ├── clubs.resolver.ts
│   ├── club.entity.ts
│   ├── club-member.entity.ts
│   └── dto/
│
├── institutions/           # Institutions module
│   └── ...
│
├── announcements/          # Announcements module
│   └── ...
│
├── messages/               # Chat module
│   └── ...
│
├── events/                 # Events module
│   └── ...
│
├── uploads/                # File uploads module
│   └── ...
│
└── database/
    └── seeds/              # Database seeding
        └── run-seed.ts
```

### Frontend (apps/web)

```
apps/web/src/
├── main.tsx                # Application entry point
├── App.tsx                 # Root component with routes
│
├── pages/                  # Page components (one per route)
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Clubs.tsx
│   ├── ClubDetail.tsx
│   ├── ClubEdit.tsx
│   ├── Institutions.tsx
│   ├── InstitutionDetail.tsx
│   ├── InstitutionAdmin.tsx
│   ├── Chat.tsx
│   ├── Announcements.tsx
│   ├── Calendar.tsx
│   └── NotFound.tsx
│
├── components/             # Reusable components
│   ├── Layout.tsx          # Page layout wrapper
│   └── ProtectedRoute.tsx  # Auth guard component
│
├── graphql/                # GraphQL operations
│   ├── queries/
│   │   ├── clubs.ts
│   │   ├── institutions.ts
│   │   └── ...
│   ├── mutations/
│   │   ├── auth.ts
│   │   ├── clubs.ts
│   │   └── ...
│   └── subscriptions/
│       └── index.ts
│
├── store/                  # Redux state management
│   ├── index.ts            # Store configuration
│   ├── hooks.ts            # Typed hooks
│   └── slices/
│       ├── authSlice.ts
│       ├── clubsSlice.ts
│       └── uiSlice.ts
│
├── lib/
│   └── apollo.ts           # Apollo Client setup
│
└── styles/
    ├── index.css           # Global styles
    └── variables.scss      # SCSS variables
```

---

# Part 8: The Backend - NestJS API

Let's examine each part of the backend in detail.

## 8.1 Application Entry Point

```typescript
// apps/api/src/main.ts

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
    // Create the NestJS application
    const app = await NestFactory.create(AppModule);
    
    // Enable CORS (Cross-Origin Resource Sharing)
    // This allows the frontend to make requests to the backend
    app.enableCors({
        origin: ['http://localhost:3000'],
        credentials: true,
    });
    
    // Global validation pipe
    // Automatically validates incoming data against DTOs
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,     // Strip properties not in DTO
        transform: true,     // Transform payloads to DTO instances
        forbidNonWhitelisted: true,  // Throw error for extra properties
    }));
    
    // Start the server
    await app.listen(4000);
    console.log('Server running on http://localhost:4000');
}

bootstrap();
```

### What This Does

1. **Creates the app**: NestFactory loads all modules and wires them together
2. **Enables CORS**: Without this, browsers block requests from different origins
3. **Enables validation**: Incoming data is automatically checked
4. **Starts listening**: Server begins accepting requests

## 8.2 The Root Module

```typescript
// apps/api/src/app.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';

// Feature modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClubsModule } from './clubs/clubs.module';
// ... more imports

@Module({
    imports: [
        // Configuration from .env file
        ConfigModule.forRoot({
            isGlobal: true,    // Available everywhere
            envFilePath: '.env',
        }),
        
        // Database connection
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'mysql',
                host: configService.get('DB_HOST'),
                port: configService.get('DB_PORT'),
                username: configService.get('DB_USERNAME'),
                password: configService.get('DB_PASSWORD'),
                database: configService.get('DB_DATABASE'),
                entities: [__dirname + '/**/*.entity.{ts,js}'],
                synchronize: true,  // Auto-create tables (dev only!)
            }),
        }),
        
        // GraphQL setup
        GraphQLModule.forRoot({
            driver: ApolloDriver,
            autoSchemaFile: 'schema.gql',  // Auto-generate schema
            playground: true,   // Enable GraphQL playground
            context: ({ req, res }) => ({ req, res }),
        }),
        
        // Feature modules
        AuthModule,
        UsersModule,
        ClubsModule,
        InstitutionsModule,
        AnnouncementsModule,
        MessagesModule,
        EventsModule,
        UploadsModule,
    ],
})
export class AppModule {}
```

### Module Pattern Explained

NestJS uses the **module pattern** to organize code:

```
AppModule (Root)
├── AuthModule
│   ├── AuthService
│   ├── AuthResolver
│   └── AuthController
├── UsersModule
│   ├── UsersService
│   └── UsersResolver
├── ClubsModule
│   └── ...
└── ... more modules
```

Each module:
- Contains related functionality
- Can be imported by other modules
- Has its own services, controllers, and resolvers

## 8.3 Entities (Database Models)

Entities define the structure of database tables:

```typescript
// apps/api/src/users/user.entity.ts

import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

// Define the enum
export enum UserRole {
    STUDENT = 'STUDENT',
    CLUB_LEADER = 'CLUB_LEADER',
    INSTITUTION_ADMIN = 'INSTITUTION_ADMIN',
    SUPER_ADMIN = 'SUPER_ADMIN',
}

// Register enum for GraphQL
registerEnumType(UserRole, {
    name: 'UserRole',
    description: 'User role in the system',
});

@ObjectType()  // Makes this available in GraphQL schema
@Entity('users')  // Creates 'users' table in database
export class User {
    
    @Field(() => ID)  // GraphQL field
    @PrimaryGeneratedColumn('uuid')  // Database column
    id: string;
    
    @Field()
    @Column({ unique: true })
    email: string;
    
    @Field()
    @Column()
    firstName: string;
    
    @Field()
    @Column()
    lastName: string;
    
    // Not exposed to GraphQL (no @Field)
    @Column({ select: false })  // Don't include in queries by default
    passwordHash: string;
    
    @Field(() => UserRole)
    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.STUDENT,
    })
    role: UserRole;
    
    @Field()
    @CreateDateColumn()  // Auto-set on insert
    createdAt: Date;
    
    @Field()
    @UpdateDateColumn()  // Auto-update on save
    updatedAt: Date;
    
    // Relationships
    @OneToMany(() => ClubMember, member => member.user)
    clubMemberships: ClubMember[];
    
    // Computed field
    @Field()
    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}
```

### This Creates

**Database table:**
```sql
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    firstName VARCHAR(255) NOT NULL,
    lastName VARCHAR(255) NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    role ENUM('STUDENT', 'CLUB_LEADER', 'INSTITUTION_ADMIN', 'SUPER_ADMIN'),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**GraphQL type:**
```graphql
type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    role: UserRole!
    createdAt: DateTime!
    updatedAt: DateTime!
    fullName: String!
}
```

## 8.4 Services (Business Logic)

Services contain the core application logic:

```typescript
// apps/api/src/clubs/clubs.service.ts

import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club } from './club.entity';
import { ClubMember, ClubMemberRole } from './club-member.entity';
import { MembershipStatus } from '../institutions/institution-member.entity';

@Injectable()  // Makes this injectable into other classes
export class ClubsService {
    constructor(
        // Inject the repositories
        @InjectRepository(Club)
        private readonly clubRepository: Repository<Club>,
        
        @InjectRepository(ClubMember)
        private readonly memberRepository: Repository<ClubMember>,
    ) {}
    
    // Find all clubs
    async findAll(category?: string, institutionId?: string): Promise<Club[]> {
        const query = this.clubRepository
            .createQueryBuilder('club')
            .leftJoinAndSelect('club.members', 'members')
            .leftJoinAndSelect('members.user', 'user')
            .where('club.isActive = :isActive', { isActive: true });
        
        if (category) {
            query.andWhere('club.category = :category', { category });
        }
        
        if (institutionId) {
            query.andWhere('club.institutionId = :institutionId', { institutionId });
        }
        
        return query.orderBy('club.name', 'ASC').getMany();
    }
    
    // Find one club by ID
    async findOne(id: string): Promise<Club> {
        const club = await this.clubRepository.findOne({
            where: { id },
            relations: ['members', 'members.user', 'announcements', 'events'],
        });
        
        if (!club) {
            throw new NotFoundException(`Club with ID ${id} not found`);
        }
        
        return club;
    }
    
    // Create a new club
    async create(input: CreateClubInput, creatorId: string): Promise<Club> {
        // Check if name already exists
        const existing = await this.clubRepository.findOne({
            where: { name: input.name },
        });
        
        if (existing) {
            throw new ConflictException('Club with this name already exists');
        }
        
        // Create the club
        const club = this.clubRepository.create(input);
        const savedClub = await this.clubRepository.save(club);
        
        // Add creator as president
        await this.addMember(savedClub.id, creatorId, ClubMemberRole.PRESIDENT, true);
        
        return this.findOne(savedClub.id);
    }
    
    // Request to join a club
    async requestToJoin(clubId: string, userId: string): Promise<ClubMember> {
        // Check if already a member
        const existing = await this.memberRepository.findOne({
            where: { clubId, userId },
        });
        
        if (existing) {
            if (existing.status === MembershipStatus.APPROVED) {
                throw new ConflictException('Already a member');
            }
            if (existing.status === MembershipStatus.PENDING) {
                throw new ConflictException('Request already pending');
            }
        }
        
        // Create membership request
        const member = this.memberRepository.create({
            clubId,
            userId,
            role: ClubMemberRole.MEMBER,
            status: MembershipStatus.PENDING,
        });
        
        return this.memberRepository.save(member);
    }
    
    // Approve a membership request
    async approveMember(clubId: string, targetUserId: string, adminUserId: string): Promise<ClubMember> {
        // Check if admin has permission
        await this.checkLeaderPermission(clubId, adminUserId);
        
        const membership = await this.memberRepository.findOne({
            where: { clubId, userId: targetUserId },
            relations: ['user'],
        });
        
        if (!membership) {
            throw new NotFoundException('Membership request not found');
        }
        
        membership.status = MembershipStatus.APPROVED;
        membership.approvedAt = new Date();
        
        return this.memberRepository.save(membership);
    }
    
    // Check if user is a club leader
    private async checkLeaderPermission(clubId: string, userId: string): Promise<void> {
        const membership = await this.memberRepository.findOne({
            where: { clubId, userId, status: MembershipStatus.APPROVED },
        });
        
        if (!membership || ![ClubMemberRole.PRESIDENT, ClubMemberRole.OFFICER].includes(membership.role)) {
            throw new ForbiddenException('You do not have permission');
        }
    }
}
```

### Key Concepts

1. **Dependency Injection**: Services receive their dependencies through the constructor
2. **Repository Pattern**: Database operations go through repositories
3. **Error Handling**: Use NestJS exceptions for HTTP errors
4. **Validation**: Check permissions and data validity

## 8.5 Resolvers (GraphQL Endpoints)

Resolvers handle GraphQL queries and mutations:

```typescript
// apps/api/src/clubs/clubs.resolver.ts

import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Club } from './club.entity';
import { ClubMember } from './club-member.entity';
import { ClubsService } from './clubs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Club)
export class ClubsResolver {
    constructor(private readonly clubsService: ClubsService) {}
    
    // Query: Get all clubs
    @Query(() => [Club], { name: 'clubs' })
    findAll(
        @Args('category', { nullable: true }) category?: string,
        @Args('institutionId', { type: () => ID, nullable: true }) institutionId?: string,
    ) {
        return this.clubsService.findAll(category, institutionId);
    }
    
    // Query: Get one club
    @Query(() => Club, { name: 'club' })
    findOne(@Args('id', { type: () => ID }) id: string) {
        return this.clubsService.findOne(id);
    }
    
    // Mutation: Create a club (requires authentication)
    @Mutation(() => Club)
    @UseGuards(JwtAuthGuard)  // Must be logged in
    createClub(
        @Args('input') input: CreateClubInput,
        @CurrentUser() user: User,  // Get current user from token
    ) {
        return this.clubsService.create(input, user.id);
    }
    
    // Mutation: Request to join a club
    @Mutation(() => ClubMember)
    @UseGuards(JwtAuthGuard)
    requestToJoinClub(
        @Args('clubId', { type: () => ID }) clubId: string,
        @CurrentUser() user: User,
    ) {
        return this.clubsService.requestToJoin(clubId, user.id);
    }
    
    // Mutation: Approve a member
    @Mutation(() => ClubMember)
    @UseGuards(JwtAuthGuard)
    approveClubMember(
        @Args('clubId', { type: () => ID }) clubId: string,
        @Args('userId', { type: () => ID }) userId: string,
        @CurrentUser() user: User,
    ) {
        return this.clubsService.approveMember(clubId, userId, user.id);
    }
}
```

### This Creates GraphQL Schema

```graphql
type Query {
    clubs(category: String, institutionId: ID): [Club!]!
    club(id: ID!): Club!
}

type Mutation {
    createClub(input: CreateClubInput!): Club!
    requestToJoinClub(clubId: ID!): ClubMember!
    approveClubMember(clubId: ID!, userId: ID!): ClubMember!
}
```

## 8.6 DTOs (Data Transfer Objects)

DTOs define the shape of incoming data and validate it:

```typescript
// apps/api/src/clubs/dto/create-club.input.ts

import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsEnum, IsUUID, MinLength, MaxLength } from 'class-validator';
import { ClubCategory } from '../club.entity';

@InputType()  // GraphQL input type
export class CreateClubInput {
    
    @Field()
    @IsNotEmpty({ message: 'Name is required' })
    @MinLength(2, { message: 'Name must be at least 2 characters' })
    @MaxLength(100, { message: 'Name must be at most 100 characters' })
    name: string;
    
    @Field()
    @IsNotEmpty({ message: 'Description is required' })
    @MinLength(10, { message: 'Description must be at least 10 characters' })
    description: string;
    
    @Field({ nullable: true })
    @IsOptional()
    image?: string;
    
    @Field(() => ClubCategory, { nullable: true })
    @IsOptional()
    @IsEnum(ClubCategory)
    category?: ClubCategory;
    
    @Field(() => ID, { nullable: true })
    @IsOptional()
    @IsUUID()
    institutionId?: string;
}
```

### Validation Decorators

| Decorator | Purpose | Example |
|-----------|---------|---------|
| `@IsNotEmpty()` | Field must not be empty | `@IsNotEmpty()` |
| `@IsString()` | Must be a string | `@IsString()` |
| `@IsNumber()` | Must be a number | `@IsNumber()` |
| `@IsEmail()` | Must be valid email | `@IsEmail()` |
| `@IsUUID()` | Must be valid UUID | `@IsUUID()` |
| `@MinLength(n)` | Minimum string length | `@MinLength(2)` |
| `@MaxLength(n)` | Maximum string length | `@MaxLength(100)` |
| `@IsEnum(E)` | Must be enum value | `@IsEnum(UserRole)` |
| `@IsOptional()` | Field is optional | `@IsOptional()` |
| `@Matches(regex)` | Must match pattern | `@Matches(/^[a-z]+$/)` |

## 8.7 Guards (Route Protection)

Guards protect routes from unauthorized access:

```typescript
// apps/api/src/auth/guards/jwt-auth.guard.ts

import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    // Handle both REST and GraphQL contexts
    getRequest(context: ExecutionContext) {
        const ctx = GqlExecutionContext.create(context);
        return ctx.getContext().req;
    }
}
```

```typescript
// apps/api/src/auth/guards/roles.guard.ts

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { UserRole } from '../../users/user.entity';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}
    
    canActivate(context: ExecutionContext): boolean {
        // Get required roles from decorator
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()]
        );
        
        if (!requiredRoles) {
            return true;  // No roles required
        }
        
        // Get user from request
        const ctx = GqlExecutionContext.create(context);
        const user = ctx.getContext().req?.user;
        
        if (!user) {
            return false;  // No user, deny access
        }
        
        // Super admin can do anything
        if (user.role === UserRole.SUPER_ADMIN) {
            return true;
        }
        
        // Check if user has required role
        return requiredRoles.includes(user.role);
    }
}
```

### Using Guards

```typescript
@Resolver()
export class ClubsResolver {
    
    // Anyone can view clubs
    @Query(() => [Club])
    clubs() { }
    
    // Must be logged in
    @Mutation(() => Club)
    @UseGuards(JwtAuthGuard)
    createClub() { }
    
    // Must be logged in AND be an admin
    @Mutation(() => Boolean)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.INSTITUTION_ADMIN, UserRole.SUPER_ADMIN)
    deleteClub() { }
}
```

---

# Part 9: The Frontend - React Application

Now let's examine the React frontend in detail.

## 9.1 Application Entry Point

```tsx
// apps/web/src/main.tsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';

import App from './App';
import { store } from './store';
import { apolloClient } from './lib/apollo';
import './styles/index.css';

// Create a root and render the app
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        {/* Redux store provider */}
        <Provider store={store}>
            {/* Apollo GraphQL provider */}
            <ApolloProvider client={apolloClient}>
                {/* React Router provider */}
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ApolloProvider>
        </Provider>
    </React.StrictMode>
);
```

### What's Happening

1. **ReactDOM.createRoot**: Creates a React application root
2. **Provider (Redux)**: Makes the Redux store available to all components
3. **ApolloProvider**: Makes Apollo Client available for GraphQL
4. **BrowserRouter**: Enables client-side routing

## 9.2 Routing Configuration

```tsx
// apps/web/src/App.tsx

import { Routes, Route } from 'react-router-dom';
import { useAppSelector } from './store/hooks';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import ClubEdit from './pages/ClubEdit';
import Login from './pages/Login';
import Register from './pages/Register';
// ... more imports

function App() {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Routes with layout */}
            <Route element={<Layout />}>
                <Route path="/clubs" element={<Clubs />} />
                <Route path="/clubs/:id" element={<ClubDetail />} />
                <Route path="/institutions" element={<Institutions />} />
                <Route path="/institutions/:slug" element={<InstitutionDetail />} />
                
                {/* Protected routes (require login) */}
                <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/announcements" element={<Announcements />} />
                    <Route path="/clubs/:id/edit" element={<ClubEdit />} />
                    <Route path="/institutions/:slug/admin" element={<InstitutionAdmin />} />
                </Route>
            </Route>
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;
```

### Route Parameters

```tsx
// URL: /clubs/abc-123
<Route path="/clubs/:id" element={<ClubDetail />} />

// In ClubDetail component:
import { useParams } from 'react-router-dom';

function ClubDetail() {
    const { id } = useParams();  // id = "abc-123"
    // ...
}
```

## 9.3 Layout Component

```tsx
// apps/web/src/components/Layout.tsx

import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';

const Layout = () => {
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    
    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };
    
    const isLandingPage = location.pathname === '/';
    
    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            {!isLandingPage && (
                <nav className="fixed top-0 left-0 right-0 bg-primary-600 h-20 z-50">
                    <div className="flex items-center justify-between px-4 h-full">
                        {/* Logo */}
                        <Link to={isAuthenticated ? "/clubs" : "/"}>
                            <img src="/assets/clubsNowLogo.png" alt="Logo" className="h-12" />
                        </Link>
                        
                        {/* Navigation */}
                        <div className="flex items-center gap-4">
                            <Link to="/institutions" className="text-white">Institutions</Link>
                            <Link to="/clubs" className="text-white">Clubs</Link>
                            
                            {isAuthenticated ? (
                                <>
                                    <Link to="/announcements" className="text-white">Announcements</Link>
                                    <Link to="/chat" className="text-white">Messages</Link>
                                    <span className="text-white">Hi, {user?.firstName}</span>
                                    <button onClick={handleLogout} className="text-white">Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-white">Login</Link>
                                    <Link to="/register" className="bg-accent-600 text-white px-4 py-2 rounded">
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>
            )}
            
            {/* Main content - Outlet renders the child route */}
            <main className="flex-grow pt-20">
                <Outlet />
            </main>
            
            {/* Footer */}
            {!isLandingPage && (
                <footer className="bg-gray-900 text-white py-12">
                    <p>© {new Date().getFullYear()} ClubsNow</p>
                </footer>
            )}
        </div>
    );
};

export default Layout;
```

### The Outlet Component

`<Outlet />` is where child routes render:

```
/clubs renders:
Layout
├── Header
├── <Outlet /> ← Clubs component renders here
└── Footer

/clubs/123 renders:
Layout
├── Header
├── <Outlet /> ← ClubDetail component renders here
└── Footer
```

## 9.4 Protected Route Component

```tsx
// apps/web/src/components/ProtectedRoute.tsx

import { Navigate, Outlet } from 'react-router-dom';

interface ProtectedRouteProps {
    isAuthenticated: boolean;
}

const ProtectedRoute = ({ isAuthenticated }: ProtectedRouteProps) => {
    if (!isAuthenticated) {
        // Not logged in, redirect to login
        return <Navigate to="/login" replace />;
    }
    
    // Logged in, render the child routes
    return <Outlet />;
};

export default ProtectedRoute;
```

## 9.5 Page Components

### Clubs List Page

```tsx
// apps/web/src/pages/Clubs.tsx

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_CLUBS } from '../graphql/queries/clubs';

interface Club {
    id: string;
    name: string;
    description: string;
    image: string;
    category: string;
    memberCount: number;
}

export default function Clubs() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    
    // Fetch clubs with GraphQL
    const { data, loading, error } = useQuery(GET_CLUBS, {
        variables: { category: selectedCategory },
    });
    
    const clubs: Club[] = data?.clubs || [];
    
    // Filter by search
    const filteredClubs = clubs.filter(club =>
        club.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin h-8 w-8 border-4 border-primary-600 border-t-transparent rounded-full" />
            </div>
        );
    }
    
    if (error) {
        return <div className="text-red-500 text-center">Error loading clubs</div>;
    }
    
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Search */}
            <div className="max-w-xl mx-auto mb-8">
                <input
                    type="text"
                    placeholder="Search clubs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 border rounded-full"
                />
            </div>
            
            {/* Category filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {['ALL', 'ACADEMIC', 'ARTS', 'SPORTS', 'TECHNOLOGY'].map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat === 'ALL' ? null : cat)}
                        className={`px-4 py-2 rounded-full ${
                            (cat === 'ALL' && !selectedCategory) || cat === selectedCategory
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-200 text-gray-700'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            
            {/* Club grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredClubs.map((club) => (
                    <Link
                        key={club.id}
                        to={`/clubs/${club.id}`}
                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                    >
                        <img
                            src={club.image || '/placeholder.png'}
                            alt={club.name}
                            className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">{club.name}</h3>
                            <p className="text-gray-600 text-sm line-clamp-2">{club.description}</p>
                            <div className="mt-2 flex justify-between text-sm text-gray-500">
                                <span>{club.category}</span>
                                <span>{club.memberCount} members</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            
            {filteredClubs.length === 0 && (
                <p className="text-center text-gray-500">No clubs found</p>
            )}
        </div>
    );
}
```

### Club Detail Page

```tsx
// apps/web/src/pages/ClubDetail.tsx

import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CLUB } from '../graphql/queries/clubs';
import { REQUEST_TO_JOIN_CLUB } from '../graphql/mutations/clubs';
import { useAppSelector } from '../store/hooks';

export default function ClubDetail() {
    // Get club ID from URL
    const { id } = useParams<{ id: string }>();
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    
    // Fetch club data
    const { data, loading, error, refetch } = useQuery(GET_CLUB, {
        variables: { id },
    });
    
    // Join club mutation
    const [requestJoin, { loading: joining }] = useMutation(REQUEST_TO_JOIN_CLUB, {
        onCompleted: () => refetch(),
    });
    
    const club = data?.club;
    
    // Find current user's membership status
    const membership = club?.members?.find(m => m.user.id === user?.id);
    const isMember = membership?.status === 'APPROVED';
    const isPending = membership?.status === 'PENDING';
    const isLeader = membership?.role === 'PRESIDENT' || membership?.role === 'OFFICER';
    
    if (loading) return <div>Loading...</div>;
    if (error || !club) return <div>Club not found</div>;
    
    const handleJoin = async () => {
        try {
            await requestJoin({ variables: { clubId: id } });
        } catch (err) {
            console.error('Failed to join:', err);
        }
    };
    
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="relative h-64 rounded-xl overflow-hidden mb-6">
                <img
                    src={club.image || '/placeholder.png'}
                    alt={club.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-end p-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">{club.name}</h1>
                        <p className="text-white/80">{club.category}</p>
                    </div>
                </div>
            </div>
            
            {/* Actions */}
            <div className="flex gap-4 mb-8">
                {isAuthenticated ? (
                    <>
                        {isMember ? (
                            <span className="px-4 py-2 bg-green-100 text-green-800 rounded">
                                You're a member
                            </span>
                        ) : isPending ? (
                            <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded">
                                Request Pending
                            </span>
                        ) : (
                            <button
                                onClick={handleJoin}
                                disabled={joining}
                                className="px-6 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
                            >
                                {joining ? 'Sending...' : 'Request to Join'}
                            </button>
                        )}
                        
                        {isLeader && (
                            <Link
                                to={`/clubs/${id}/edit`}
                                className="px-6 py-2 bg-gray-200 rounded hover:bg-gray-300"
                            >
                                Edit Club
                            </Link>
                        )}
                    </>
                ) : (
                    <Link to="/login" className="px-6 py-2 bg-primary-600 text-white rounded">
                        Login to Join
                    </Link>
                )}
            </div>
            
            {/* Description */}
            <div className="bg-white rounded-xl shadow p-6 mb-8">
                <h2 className="text-xl font-semibold mb-4">About</h2>
                <p className="text-gray-700">{club.description}</p>
            </div>
            
            {/* Members */}
            <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-semibold mb-4">
                    Members ({club.members?.filter(m => m.status === 'APPROVED').length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {club.members
                        ?.filter(m => m.status === 'APPROVED')
                        .map((member) => (
                            <div key={member.user.id} className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                <div>
                                    <p className="font-medium">{member.user.firstName}</p>
                                    <p className="text-sm text-gray-500">{member.role}</p>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}
```

## 9.6 GraphQL Queries and Mutations

```typescript
// apps/web/src/graphql/queries/clubs.ts

import { gql } from '@apollo/client';

// Fragment: Reusable piece of a query
const CLUB_FIELDS = gql`
    fragment ClubFields on Club {
        id
        name
        description
        image
        category
        meetingTime
        meetingLocation
        createdAt
    }
`;

// Query: Get all clubs
export const GET_CLUBS = gql`
    ${CLUB_FIELDS}
    query GetClubs($category: String, $institutionId: ID) {
        clubs(category: $category, institutionId: $institutionId) {
            ...ClubFields
            memberCount
        }
    }
`;

// Query: Get single club with details
export const GET_CLUB = gql`
    ${CLUB_FIELDS}
    query GetClub($id: ID!) {
        club(id: $id) {
            ...ClubFields
            institution {
                id
                name
                slug
            }
            members {
                user {
                    id
                    firstName
                    lastName
                }
                role
                status
            }
            announcements {
                id
                title
                content
                createdAt
            }
            events {
                id
                title
                startDate
            }
        }
    }
`;

// Query: Search clubs
export const SEARCH_CLUBS = gql`
    ${CLUB_FIELDS}
    query SearchClubs($query: String!, $institutionId: ID) {
        searchClubs(query: $query, institutionId: $institutionId) {
            ...ClubFields
        }
    }
`;
```

```typescript
// apps/web/src/graphql/mutations/clubs.ts

import { gql } from '@apollo/client';

// Mutation: Create a club
export const CREATE_CLUB = gql`
    mutation CreateClub($input: CreateClubInput!) {
        createClub(input: $input) {
            id
            name
        }
    }
`;

// Mutation: Request to join
export const REQUEST_TO_JOIN_CLUB = gql`
    mutation RequestToJoinClub($clubId: ID!) {
        requestToJoinClub(clubId: $clubId) {
            user {
                id
            }
            status
        }
    }
`;

// Mutation: Update club
export const UPDATE_CLUB = gql`
    mutation UpdateClub($id: ID!, $input: UpdateClubInput!) {
        updateClub(id: $id, input: $input) {
            id
            name
            description
        }
    }
`;

// Mutation: Approve member
export const APPROVE_CLUB_MEMBER = gql`
    mutation ApproveClubMember($clubId: ID!, $userId: ID!) {
        approveClubMember(clubId: $clubId, userId: $userId) {
            user {
                id
            }
            status
        }
    }
`;
```

## 9.7 Apollo Client Setup

```typescript
// apps/web/src/lib/apollo.ts

import {
    ApolloClient,
    InMemoryCache,
    HttpLink,
    split,
    from,
} from '@apollo/client';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { getMainDefinition } from '@apollo/client/utilities';
import { onError } from '@apollo/client/link/error';

// HTTP link for queries and mutations
const httpLink = new HttpLink({
    uri: '/graphql',
    credentials: 'include',  // Include cookies
    headers: {
        'apollo-require-preflight': 'true',  // CSRF protection
    },
});

// WebSocket link for subscriptions (real-time)
const wsLink = new GraphQLWsLink(
    createClient({
        url: `ws://${window.location.host}/graphql`,
    })
);

// Split: Use WebSocket for subscriptions, HTTP for everything else
const splitLink = split(
    ({ query }) => {
        const definition = getMainDefinition(query);
        return (
            definition.kind === 'OperationDefinition' &&
            definition.operation === 'subscription'
        );
    },
    wsLink,
    httpLink
);

// Error handling
const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
            console.error(
                `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
            );
        });
    }
    if (networkError) {
        console.error(`[Network error]: ${networkError}`);
    }
});

// Create Apollo Client
export const apolloClient = new ApolloClient({
    link: from([errorLink, splitLink]),
    cache: new InMemoryCache({
        typePolicies: {
            Query: {
                fields: {
                    clubs: {
                        merge(existing, incoming) {
                            return incoming;
                        },
                    },
                },
            },
        },
    }),
    defaultOptions: {
        watchQuery: {
            fetchPolicy: 'cache-and-network',
        },
    },
});
```

---

# Part 10: The Database - MySQL and TypeORM

## 10.1 Understanding Relational Databases

A relational database stores data in tables with relationships between them.

### Tables and Rows

```
users table:
┌──────────────────────────────────────────────────────────────┐
│  id          │  email              │  firstName  │  role     │
├──────────────────────────────────────────────────────────────┤
│  abc-123     │  alice@example.com  │  Alice      │  STUDENT  │
│  def-456     │  bob@example.com    │  Bob        │  STUDENT  │
│  ghi-789     │  carol@example.com  │  Carol      │  ADMIN    │
└──────────────────────────────────────────────────────────────┘

clubs table:
┌────────────────────────────────────────────────────────────┐
│  id          │  name         │  description    │  category │
├────────────────────────────────────────────────────────────┤
│  club-001    │  Chess Club   │  Play chess...  │  ACADEMIC │
│  club-002    │  Drama Club   │  Theater arts   │  ARTS     │
└────────────────────────────────────────────────────────────┘

club_members table (junction/join table):
┌────────────────────────────────────────────────────┐
│  id      │  userId    │  clubId    │  role       │
├────────────────────────────────────────────────────┤
│  mem-1   │  abc-123   │  club-001  │  MEMBER     │
│  mem-2   │  def-456   │  club-001  │  PRESIDENT  │
│  mem-3   │  abc-123   │  club-002  │  MEMBER     │
└────────────────────────────────────────────────────┘
```

### Relationships

**One-to-Many**: One institution has many clubs

```
Institution (1) ──────→ Clubs (Many)

institutions:           clubs:
┌─────┬──────┐          ┌─────┬──────────────┬───────────────┐
│ id  │ name │          │ id  │ name         │ institutionId │
├─────┼──────┤          ├─────┼──────────────┼───────────────┤
│ 1   │ MIT  │ ───────→ │ 101 │ Chess Club   │ 1             │
│     │      │ ───────→ │ 102 │ Drama Club   │ 1             │
│ 2   │ UCLA │ ───────→ │ 201 │ Film Society │ 2             │
└─────┴──────┘          └─────┴──────────────┴───────────────┘
```

**Many-to-Many**: Users belong to many clubs, clubs have many users
(Requires a junction table)

```
User (Many) ←───→ ClubMember (Junction) ←───→ Club (Many)
```

## 10.2 TypeORM Entity Relationships

```typescript
// One-to-Many: Institution has many clubs
// apps/api/src/institutions/institution.entity.ts
@Entity()
export class Institution {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column()
    name: string;
    
    // One institution has many clubs
    @OneToMany(() => Club, club => club.institution)
    clubs: Club[];
}

// apps/api/src/clubs/club.entity.ts
@Entity()
export class Club {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column()
    name: string;
    
    // Each club belongs to one institution
    @ManyToOne(() => Institution, institution => institution.clubs)
    institution: Institution;
    
    @Column()
    institutionId: string;  // Foreign key
}
```

```typescript
// Many-to-Many (through junction table)
// apps/api/src/clubs/club-member.entity.ts
@Entity('club_members')
export class ClubMember {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @ManyToOne(() => User, user => user.clubMemberships)
    user: User;
    
    @Column()
    userId: string;
    
    @ManyToOne(() => Club, club => club.members)
    club: Club;
    
    @Column()
    clubId: string;
    
    @Column({
        type: 'enum',
        enum: ClubMemberRole,
        default: ClubMemberRole.MEMBER,
    })
    role: ClubMemberRole;
    
    @Column({
        type: 'enum',
        enum: MembershipStatus,
        default: MembershipStatus.PENDING,
    })
    status: MembershipStatus;
}
```

## 10.3 Database Migrations vs Synchronize

### Synchronize (Development Only)

```typescript
// In app.module.ts
TypeOrmModule.forRoot({
    // ...
    synchronize: true,  // Auto-creates/updates tables
})
```

**What it does**: Automatically creates tables and columns based on entities.
**Problem**: Can cause data loss. Never use in production!

### Migrations (Production Safe)

```bash
# Generate migration from entity changes
npm run typeorm migration:generate -- -n AddClubCategory

# Run migrations
npm run typeorm migration:run

# Revert last migration
npm run typeorm migration:revert
```

Migration file:
```typescript
// migrations/1234567890-AddClubCategory.ts
export class AddClubCategory1234567890 implements MigrationInterface {
    
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE clubs ADD COLUMN category VARCHAR(50)
        `);
    }
    
    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE clubs DROP COLUMN category
        `);
    }
}
```

## 10.4 TypeORM Query Methods

```typescript
@Injectable()
export class ClubsService {
    constructor(
        @InjectRepository(Club)
        private clubRepo: Repository<Club>,
    ) {}
    
    // Find all
    async findAll(): Promise<Club[]> {
        return this.clubRepo.find();
    }
    
    // Find with relations
    async findAllWithMembers(): Promise<Club[]> {
        return this.clubRepo.find({
            relations: ['members', 'members.user'],
        });
    }
    
    // Find with conditions
    async findByCategory(category: string): Promise<Club[]> {
        return this.clubRepo.find({
            where: { category },
            order: { name: 'ASC' },
        });
    }
    
    // Find one
    async findOne(id: string): Promise<Club | null> {
        return this.clubRepo.findOne({
            where: { id },
        });
    }
    
    // Create
    async create(data: CreateClubDto): Promise<Club> {
        const club = this.clubRepo.create(data);
        return this.clubRepo.save(club);
    }
    
    // Update
    async update(id: string, data: UpdateClubDto): Promise<Club> {
        await this.clubRepo.update(id, data);
        return this.findOne(id);
    }
    
    // Delete
    async delete(id: string): Promise<boolean> {
        const result = await this.clubRepo.delete(id);
        return (result.affected ?? 0) > 0;
    }
    
    // Query Builder (complex queries)
    async search(query: string, institutionId?: string): Promise<Club[]> {
        const qb = this.clubRepo
            .createQueryBuilder('club')
            .leftJoinAndSelect('club.members', 'members')
            .where('club.name LIKE :query', { query: `%${query}%` })
            .orWhere('club.description LIKE :query', { query: `%${query}%` });
        
        if (institutionId) {
            qb.andWhere('club.institutionId = :institutionId', { institutionId });
        }
        
        return qb.orderBy('club.name', 'ASC').getMany();
    }
}
```

---

# Part 11: GraphQL - The API Language

## 11.1 Schema Definition

GraphQL has a strongly-typed schema that defines all available operations:

```graphql
# schema.gql (auto-generated by NestJS)

# Types - define the shape of data
type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    role: UserRole!
    createdAt: DateTime!
}

type Club {
    id: ID!
    name: String!
    description: String!
    category: ClubCategory
    members: [ClubMember!]!
    memberCount: Int!
}

type ClubMember {
    user: User!
    club: Club!
    role: ClubMemberRole!
    status: MembershipStatus!
}

# Enums
enum UserRole {
    STUDENT
    CLUB_LEADER
    INSTITUTION_ADMIN
    SUPER_ADMIN
}

enum ClubMemberRole {
    MEMBER
    OFFICER
    PRESIDENT
}

# Input types - for mutations
input CreateClubInput {
    name: String!
    description: String!
    category: ClubCategory
    institutionId: ID
}

# Queries - read operations
type Query {
    clubs(category: String, institutionId: ID): [Club!]!
    club(id: ID!): Club!
    me: User
}

# Mutations - write operations
type Mutation {
    createClub(input: CreateClubInput!): Club!
    updateClub(id: ID!, input: UpdateClubInput!): Club!
    deleteClub(id: ID!): Boolean!
    requestToJoinClub(clubId: ID!): ClubMember!
}

# Subscriptions - real-time updates
type Subscription {
    messageReceived(chatRoomId: ID!): Message!
}
```

### Type System

| GraphQL Type | Meaning | Example |
|--------------|---------|---------|
| `String` | Text | `"Hello"` |
| `Int` | Integer | `42` |
| `Float` | Decimal | `3.14` |
| `Boolean` | True/false | `true` |
| `ID` | Unique identifier | `"abc-123"` |
| `String!` | Non-null String | Required, cannot be null |
| `[String]` | Array of strings | `["a", "b"]` |
| `[String!]!` | Non-null array of non-null strings | Required array with no nulls |

## 11.2 NestJS GraphQL Decorators

```typescript
// ObjectType - defines a GraphQL type
@ObjectType()
export class Club {
    @Field(() => ID)
    id: string;
    
    @Field()  // String by default
    name: string;
    
    @Field({ nullable: true })  // Optional field
    image?: string;
    
    @Field(() => [ClubMember])  // Array type
    members: ClubMember[];
    
    @Field(() => Int)  // Explicit number type
    memberCount: number;
}

// InputType - defines input for mutations
@InputType()
export class CreateClubInput {
    @Field()
    name: string;
    
    @Field({ nullable: true })
    description?: string;
}

// Resolver - handles queries and mutations
@Resolver(() => Club)
export class ClubsResolver {
    
    @Query(() => [Club])  // Returns array of Club
    clubs() { }
    
    @Query(() => Club, { nullable: true })  // May return null
    club(@Args('id') id: string) { }
    
    @Mutation(() => Club)  // Returns Club
    createClub(@Args('input') input: CreateClubInput) { }
    
    // Field resolver - computed field
    @ResolveField(() => Int)
    memberCount(@Parent() club: Club) {
        return club.members?.length || 0;
    }
}
```

## 11.3 Client-Side Usage

```typescript
// Define the query
const GET_CLUB = gql`
    query GetClub($id: ID!) {
        club(id: $id) {
            id
            name
            description
            members {
                user {
                    firstName
                    lastName
                }
                role
            }
        }
    }
`;

// Use in component
function ClubDetail({ id }) {
    const { data, loading, error } = useQuery(GET_CLUB, {
        variables: { id },
    });
    
    // data.club contains the result
}
```

```typescript
// Define mutation
const CREATE_CLUB = gql`
    mutation CreateClub($input: CreateClubInput!) {
        createClub(input: $input) {
            id
            name
        }
    }
`;

// Use in component
function CreateClubForm() {
    const [createClub, { loading }] = useMutation(CREATE_CLUB, {
        // Refetch clubs list after creating
        refetchQueries: [{ query: GET_CLUBS }],
    });
    
    const handleSubmit = async (data) => {
        await createClub({
            variables: {
                input: {
                    name: data.name,
                    description: data.description,
                }
            }
        });
    };
}
```

---

# Part 12: Authentication and Security

## 12.1 JWT Authentication Flow

```
1. User logs in with email/password
   ┌────────┐     POST /auth/login      ┌────────┐
   │ Client │ ─────────────────────────→ │ Server │
   └────────┘   { email, password }      └────────┘
   
2. Server validates credentials and returns JWT
   ┌────────┐         JWT Token          ┌────────┐
   │ Client │ ←───────────────────────── │ Server │
   └────────┘   { token: "eyJhbG..." }   └────────┘
   
3. Client stores JWT and sends with every request
   ┌────────┐   GET /api/clubs          ┌────────┐
   │ Client │ ─────────────────────────→ │ Server │
   └────────┘   Authorization: Bearer    └────────┘
                eyJhbG...

4. Server validates JWT and returns data
   ┌────────┐         Clubs Data         ┌────────┐
   │ Client │ ←───────────────────────── │ Server │
   └────────┘   [{ name: "Chess" }]      └────────┘
```

## 12.2 JWT Structure

A JWT (JSON Web Token) has three parts:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWV9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ
└────────────────────────────────┘.└───────────────────────────────────────────────────────┘.└──────────────────────────────────────────────┘
         Header (Algorithm)                            Payload (Data)                                  Signature
```

**Header**: Algorithm and token type
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Payload**: User data (claims)
```json
{
  "sub": "user-123",        // Subject (user ID)
  "email": "alice@ex.com",
  "role": "STUDENT",
  "iat": 1516239022,        // Issued at
  "exp": 1516242622         // Expires at
}
```

**Signature**: Verification (server's secret)
```
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  secret
)
```

## 12.3 Backend Authentication Implementation

```typescript
// apps/api/src/auth/auth.service.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}
    
    // Validate user credentials
    async validateUser(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
        
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        
        // Compare password with stored hash
        const isValid = await bcrypt.compare(password, user.passwordHash);
        
        if (!isValid) {
            throw new UnauthorizedException('Invalid credentials');
        }
        
        return user;
    }
    
    // Generate JWT token
    async login(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        
        return {
            accessToken: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        };
    }
    
    // Register new user
    async register(input: RegisterInput) {
        // Check if email exists
        const existing = await this.usersService.findByEmail(input.email);
        if (existing) {
            throw new ConflictException('Email already registered');
        }
        
        // Hash password
        const passwordHash = await bcrypt.hash(input.password, 10);
        
        // Create user
        const user = await this.usersService.create({
            ...input,
            passwordHash,
        });
        
        return this.login(user);
    }
}
```

```typescript
// apps/api/src/auth/strategies/jwt.strategy.ts

import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            // Extract JWT from Authorization header
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET,
        });
    }
    
    // Called after JWT is validated
    // Returns value is attached to request.user
    async validate(payload: any) {
        return {
            id: payload.sub,
            email: payload.email,
            role: payload.role,
        };
    }
}
```

## 12.4 Password Hashing

Never store plain passwords! Use bcrypt:

```typescript
import * as bcrypt from 'bcrypt';

// Hash a password (during registration)
const plainPassword = 'user-password-123';
const saltRounds = 10;  // Higher = more secure but slower
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
// Result: "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3..."

// Verify a password (during login)
const isMatch = await bcrypt.compare('user-password-123', hashedPassword);
// Returns: true or false
```

## 12.5 Frontend Authentication

```typescript
// apps/web/src/store/slices/authSlice.ts

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apolloClient } from '../../lib/apollo';
import { LOGIN, REGISTER } from '../../graphql/mutations/auth';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

// Async action: Login
export const login = createAsyncThunk(
    'auth/login',
    async ({ email, password }: { email: string; password: string }) => {
        const result = await apolloClient.mutate({
            mutation: LOGIN,
            variables: { email, password },
        });
        
        const { accessToken, user } = result.data.login;
        
        // Store token
        localStorage.setItem('token', accessToken);
        
        return user;
    }
);

// Async action: Register
export const register = createAsyncThunk(
    'auth/register',
    async (input: RegisterInput) => {
        const result = await apolloClient.mutate({
            mutation: REGISTER,
            variables: { input },
        });
        
        const { accessToken, user } = result.data.register;
        localStorage.setItem('token', accessToken);
        
        return user;
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
        },
        setUser(state, action) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Login failed';
            });
    },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
```

---

# Part 13: State Management with Redux

## 13.1 Why Redux?

Without Redux:
```
        App
       / | \
      A  B  C
     /|    /|\
    D E   F G H
      |
      I

If I needs data from App, it must pass through E, A, App
If F also needs that data, it must be duplicated
Changing data requires callbacks up and props down
```

With Redux:
```
    ┌─────────────────────┐
    │    Redux Store      │
    │  (Single Source)    │
    └──────────┬──────────┘
               │
    ┌──────────┼──────────┐
    ▼          ▼          ▼
    I          F          Any Component
    
Any component can read from and write to the store directly
```

## 13.2 Redux Concepts

### Store
The single source of truth for app state:

```typescript
// apps/web/src/store/index.ts

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import clubsReducer from './slices/clubsSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,      // state.auth
        clubs: clubsReducer,    // state.clubs
        ui: uiReducer,          // state.ui
    },
});

// TypeScript types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Slices
Logical groups of state with their reducers:

```typescript
// apps/web/src/store/slices/uiSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
    sidebarOpen: boolean;
    theme: 'light' | 'dark';
    notifications: Notification[];
}

const initialState: UIState = {
    sidebarOpen: false,
    theme: 'light',
    notifications: [],
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        // Simple state update
        toggleSidebar(state) {
            state.sidebarOpen = !state.sidebarOpen;
        },
        
        // Update with payload
        setTheme(state, action: PayloadAction<'light' | 'dark'>) {
            state.theme = action.payload;
        },
        
        // Add to array
        addNotification(state, action: PayloadAction<Notification>) {
            state.notifications.push(action.payload);
        },
        
        // Remove from array
        removeNotification(state, action: PayloadAction<string>) {
            state.notifications = state.notifications.filter(
                n => n.id !== action.payload
            );
        },
    },
});

// Export actions
export const {
    toggleSidebar,
    setTheme,
    addNotification,
    removeNotification,
} = uiSlice.actions;

// Export reducer
export default uiSlice.reducer;
```

### Hooks

```typescript
// apps/web/src/store/hooks.ts

import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';

// Typed versions of hooks
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### Using in Components

```tsx
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { toggleSidebar, setTheme } from '../store/slices/uiSlice';

function Header() {
    const dispatch = useAppDispatch();
    
    // Read state
    const { sidebarOpen, theme } = useAppSelector(state => state.ui);
    const { user, isAuthenticated } = useAppSelector(state => state.auth);
    
    // Dispatch actions
    const handleToggleSidebar = () => {
        dispatch(toggleSidebar());
    };
    
    const handleToggleTheme = () => {
        dispatch(setTheme(theme === 'light' ? 'dark' : 'light'));
    };
    
    return (
        <header className={theme === 'dark' ? 'bg-gray-900' : 'bg-white'}>
            <button onClick={handleToggleSidebar}>
                {sidebarOpen ? 'Close' : 'Open'} Menu
            </button>
            
            {isAuthenticated && (
                <span>Welcome, {user.firstName}</span>
            )}
            
            <button onClick={handleToggleTheme}>
                Toggle Theme
            </button>
        </header>
    );
}
```

---

# Part 14: Docker and Containerization

## 14.1 Why Docker?

**The Problem: "Works on my machine"**

```
Developer A's machine:
- Node.js 18.15.0
- MySQL 8.0.31
- Windows 11

Developer B's machine:
- Node.js 20.1.0
- MySQL 8.0.34
- macOS Ventura

Production server:
- Node.js 16.14.0
- MySQL 5.7
- Ubuntu 22.04

Each environment is different, leading to bugs that are hard to reproduce.
```

**The Solution: Containers**

```
All environments run the same container:
┌─────────────────────────────┐
│     Docker Container        │
│  ┌───────────────────────┐  │
│  │  Node.js 20.0.0       │  │
│  │  MySQL 8.0            │  │
│  │  Exact same deps      │  │
│  └───────────────────────┘  │
└─────────────────────────────┘

Same container runs everywhere!
```

## 14.2 Docker Concepts

### Image vs Container

**Image**: A blueprint (like a class)
```
FROM node:20-alpine    # Start from Node.js image
COPY . .               # Copy files
RUN npm install        # Install dependencies
CMD ["npm", "start"]   # Default command
```

**Container**: A running instance (like an object)
```bash
# Create container from image
docker run my-image

# Multiple containers from same image
docker run my-image  # Container 1
docker run my-image  # Container 2
docker run my-image  # Container 3
```

### Dockerfile

Instructions to build an image:

```dockerfile
# docker/Dockerfile.api

# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/

# Install dependencies
RUN npm ci --workspace=@clubsnow/api

# Copy source code
COPY apps/api ./apps/api
COPY packages ./packages

# Build TypeScript
RUN npm run build --workspace=@clubsnow/api

# Stage 2: Production
FROM node:20-alpine AS production

WORKDIR /app

# Copy built files and dependencies
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

# Expose port
EXPOSE 4000

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
    CMD wget -q --spider http://localhost:4000/health || exit 1

# Start the application
CMD ["node", "dist/main.js"]
```

### Multi-Stage Builds

```dockerfile
# Stage 1: Build (large, has dev tools)
FROM node:20-alpine AS builder
# ... install dev dependencies, build

# Stage 2: Production (small, only runtime)
FROM node:20-alpine AS production
COPY --from=builder /app/dist ./dist
# ... only copy what's needed

# Final image is small and secure
```

## 14.3 Docker Compose

Run multiple containers together:

```yaml
# docker/docker-compose.yml

version: '3.8'

services:
  # MySQL Database
  mysql:
    image: mysql:8.0
    container_name: clubsnow-mysql
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
      MYSQL_DATABASE: ${DB_DATABASE}
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql      # Persist data
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5
  
  # Redis Cache
  redis:
    image: redis:7-alpine
    container_name: clubsnow-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
  
  # NestJS API
  api:
    build:
      context: ..
      dockerfile: docker/Dockerfile.api
    container_name: clubsnow-api
    environment:
      NODE_ENV: development
      DB_HOST: mysql                   # Service name = hostname
      DB_PORT: 3306
      DB_USERNAME: root
      DB_PASSWORD: ${DB_PASSWORD}
      DB_DATABASE: ${DB_DATABASE}
      REDIS_HOST: redis
      JWT_SECRET: ${JWT_SECRET}
    ports:
      - "4000:4000"
    depends_on:
      mysql:
        condition: service_healthy     # Wait for MySQL
      redis:
        condition: service_started
    volumes:
      - uploads:/app/uploads           # Persist uploads
  
  # React Frontend
  web:
    build:
      context: ..
      dockerfile: docker/Dockerfile.web
    container_name: clubsnow-web
    ports:
      - "3000:80"
    depends_on:
      - api
  
  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    container_name: clubsnow-nginx
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - api
      - web

# Named volumes (persist data)
volumes:
  mysql_data:
  redis_data:
  uploads:
```

## 14.4 Docker Commands

```bash
# Build images
docker compose build

# Start all services
docker compose up -d

# View logs
docker compose logs -f api

# Stop services
docker compose down

# Stop and remove volumes (fresh start)
docker compose down -v

# Execute command in running container
docker exec -it clubsnow-api sh

# Run one-off command
docker compose exec api npm run seed

# List containers
docker ps

# View resource usage
docker stats
```

## 14.5 Nginx Configuration

Nginx routes requests to the correct service:

```nginx
# docker/nginx.conf

upstream api {
    server api:4000;
}

upstream web {
    server web:80;
}

server {
    listen 80;
    
    # API requests go to NestJS
    location /graphql {
        proxy_pass http://api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    # File uploads
    location /uploads {
        proxy_pass http://api;
    }
    
    # Everything else goes to React
    location / {
        proxy_pass http://web;
        proxy_set_header Host $host;
        
        # Support for SPA routing
        try_files $uri $uri/ /index.html;
    }
}
```

---

# Part 15: File-by-File Transformation Guide

Now let's see exactly how each file from the example becomes part of the real application.

## 15.1 HTML Pages → React Components

| Example File | React Component | Description |
|--------------|-----------------|-------------|
| `index.html` | `pages/Landing.tsx` | Landing page |
| `LogIn.html` | `pages/Login.tsx` | Login form |
| `SignUp.html` | `pages/Register.tsx` | Registration form |
| `schoolClubBrowser.html` | `pages/Clubs.tsx` | Club listing |
| `club.html` | `pages/ClubDetail.tsx` | Club details |
| `announcements.html` | `pages/Announcements.tsx` | Announcements |
| `calendar.html` | `pages/Calendar.tsx` | Events calendar |
| `chat.html` | `pages/Chat.tsx` | Chat interface |

### Example Transformation

**Before (HTML):**
```html
<!-- example/schoolClubBrowser.html -->
<!DOCTYPE html>
<html>
<head>
    <title>Browse Clubs</title>
    <link rel="stylesheet" href="styles/styles.css">
</head>
<body>
    <header>
        <img src="assets/clubsNowLogo.png" alt="Logo">
        <nav>
            <a href="index.html">Home</a>
            <a href="announcements.html">Announcements</a>
        </nav>
    </header>
    
    <main>
        <input type="text" id="search" placeholder="Search...">
        <div id="clubs-container"></div>
    </main>
    
    <script>
        fetch('data/clubDataExamples.json')
            .then(res => res.json())
            .then(clubs => {
                clubs.forEach(club => {
                    document.getElementById('clubs-container').innerHTML += `
                        <div class="club-card">
                            <img src="${club.img}">
                            <h3>${club.name}</h3>
                        </div>
                    `;
                });
            });
    </script>
</body>
</html>
```

**After (React):**
```tsx
// apps/web/src/pages/Clubs.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_CLUBS } from '../graphql/queries/clubs';

export default function Clubs() {
    const [search, setSearch] = useState('');
    const { data, loading } = useQuery(GET_CLUBS);
    
    const clubs = data?.clubs || [];
    const filtered = clubs.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase())
    );
    
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Search - component state instead of DOM manipulation */}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full max-w-md mx-auto mb-8 px-4 py-3 border rounded-full"
            />
            
            {/* Loading state */}
            {loading && <div>Loading...</div>}
            
            {/* Clubs grid - declarative rendering */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filtered.map(club => (
                    <Link key={club.id} to={`/clubs/${club.id}`}>
                        <div className="bg-white rounded-xl shadow p-4">
                            <img src={club.image} alt={club.name} />
                            <h3>{club.name}</h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
```

### Key Differences

| Example | React |
|---------|-------|
| Direct DOM manipulation | Declarative rendering |
| `innerHTML += ` | `map()` over array |
| `fetch()` in `<script>` | `useQuery()` hook |
| Page reload navigation | Client-side routing |
| Global CSS | Tailwind utilities |
| `<a href="...">` | `<Link to="...">` |

## 15.2 CSS Files → Tailwind + CSS Modules

**Before (CSS):**
```css
/* example/styles/styles.css */
.club-card {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 16px;
    transition: transform 0.2s;
}

.club-card:hover {
    transform: translateY(-4px);
}

.club-card img {
    width: 100%;
    height: 150px;
    object-fit: cover;
    border-radius: 8px;
}

.club-card h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: 12px;
}
```

**After (Tailwind):**
```tsx
// No separate CSS file needed!
<div className="bg-white rounded-xl shadow-md p-4 transition hover:-translate-y-1">
    <img className="w-full h-40 object-cover rounded-lg" />
    <h3 className="text-xl font-semibold mt-3" />
</div>
```

**Or CSS Modules for complex styles:**
```css
/* ClubCard.module.css */
.card {
    @apply bg-white rounded-xl shadow-md p-4;
    transition: transform 0.2s ease;
}

.card:hover {
    @apply -translate-y-1 shadow-lg;
}
```

```tsx
import styles from './ClubCard.module.css';

<div className={styles.card}>...</div>
```

## 15.3 JavaScript Files → React Hooks/Components

### Starfield Animation

**Before:**
```javascript
// example/script/stars.js
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
    });
}

function draw() {
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'white';
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
    });
    
    requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize();
draw();
```

**After:**
```tsx
// apps/web/src/components/Starfield.tsx
import { useRef, useEffect } from 'react';

interface Star {
    x: number;
    y: number;
    r: number;
}

export default function Starfield() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const starsRef = useRef<Star[]>([]);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        // Resize handler
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        // Initialize stars
        resize();
        starsRef.current = Array.from({ length: 200 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2,
        }));
        
        // Animation loop
        let animationId: number;
        const draw = () => {
            ctx.fillStyle = '#0a0a1a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = 'white';
            starsRef.current.forEach(star => {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                ctx.fill();
            });
            
            animationId = requestAnimationFrame(draw);
        };
        
        window.addEventListener('resize', resize);
        draw();
        
        // Cleanup on unmount
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
        };
    }, []);
    
    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-10"
        />
    );
}
```

### Form Handling

**Before:**
```javascript
// example/script/login.js
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorDiv = document.getElementById('error');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    errorDiv.textContent = '';
    
    const email = emailInput.value;
    const password = passwordInput.value;
    
    if (!email || !password) {
        errorDiv.textContent = 'Please fill all fields';
        return;
    }
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        
        if (!response.ok) throw new Error('Login failed');
        
        const data = await response.json();
        localStorage.setItem('token', data.token);
        window.location.href = '/dashboard';
    } catch (err) {
        errorDiv.textContent = err.message;
    }
});
```

**After:**
```tsx
// apps/web/src/pages/Login.tsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login } from '../store/slices/authSlice';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading } = useAppSelector(state => state.auth);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (!email || !password) {
            setError('Please fill all fields');
            return;
        }
        
        try {
            await dispatch(login({ email, password })).unwrap();
            navigate('/clubs');
        } catch (err: any) {
            setError(err.message || 'Login failed');
        }
    };
    
    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={handleSubmit} className="w-full max-w-md p-8">
                <h1 className="text-2xl font-bold mb-6">Login</h1>
                
                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
                        {error}
                    </div>
                )}
                
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded"
                    />
                </div>
                
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded"
                    />
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-600 text-white py-2 rounded"
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
                
                <p className="mt-4 text-center">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-accent-600">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
}
```

## 15.4 JSON Data → Database + API

**Before:**
```json
// example/data/clubDataExamples.json
[
    {
        "name": "Chess Club",
        "img": "/assets/chess.png",
        "description": "Learn and play chess"
    }
]
```

**After:**

1. **Database Entity:**
```typescript
// apps/api/src/clubs/club.entity.ts
@Entity('clubs')
export class Club {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    
    @Column()
    name: string;
    
    @Column({ nullable: true })
    image: string;
    
    @Column('text')
    description: string;
}
```

2. **GraphQL Schema (auto-generated):**
```graphql
type Club {
    id: ID!
    name: String!
    image: String
    description: String!
}

type Query {
    clubs: [Club!]!
}
```

3. **Service:**
```typescript
// apps/api/src/clubs/clubs.service.ts
@Injectable()
export class ClubsService {
    findAll() {
        return this.clubRepository.find();
    }
}
```

4. **Resolver:**
```typescript
// apps/api/src/clubs/clubs.resolver.ts
@Resolver()
export class ClubsResolver {
    @Query(() => [Club])
    clubs() {
        return this.clubsService.findAll();
    }
}
```

5. **Frontend Query:**
```typescript
// apps/web/src/graphql/queries/clubs.ts
export const GET_CLUBS = gql`
    query GetClubs {
        clubs {
            id
            name
            image
            description
        }
    }
`;
```

6. **React Component:**
```tsx
const { data } = useQuery(GET_CLUBS);
const clubs = data?.clubs || [];
```

## 15.5 Navigation → React Router

**Before:**
```html
<!-- Every page has its own navigation -->
<nav>
    <a href="index.html">Home</a>
    <a href="schoolClubBrowser.html">Clubs</a>
    <a href="announcements.html">Announcements</a>
</nav>
```

**After:**
```tsx
// apps/web/src/App.tsx
<Routes>
    <Route path="/" element={<Landing />} />
    <Route element={<Layout />}>
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetail />} />
        <Route path="/announcements" element={<Announcements />} />
    </Route>
</Routes>

// apps/web/src/components/Layout.tsx
// Single navigation component used everywhere
<nav>
    <Link to="/">Home</Link>
    <Link to="/clubs">Clubs</Link>
    <Link to="/announcements">Announcements</Link>
</nav>
<Outlet /> {/* Child routes render here */}
```

---

# Part 16: Development Workflow

## 16.1 Setting Up Development Environment

### Prerequisites

1. **Node.js**: JavaScript runtime
   ```bash
   # Check version
   node --version  # Should be 18.x or higher
   
   # Install from https://nodejs.org/
   ```

2. **Docker Desktop**: Container platform
   ```bash
   # Check version
   docker --version
   docker compose version
   
   # Install from https://docker.com/
   ```

3. **Git**: Version control
   ```bash
   git --version
   ```

4. **Code Editor**: VS Code recommended
   - Install extensions: ESLint, Prettier, Tailwind CSS IntelliSense

### Initial Setup

```bash
# 1. Clone repository
git clone <repository-url>
cd clubsnow

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp apps/api/.env.example apps/api/.env
# Edit .env with your values

# 4. Start Docker services
npm run docker:dev

# 5. Seed database with test data
docker exec clubsnow-api npm run seed:prod

# 6. Access the application
# Frontend: http://localhost:3000
# API: http://localhost:4000
# GraphQL Playground: http://localhost:4000/graphql
```

## 16.2 Development Commands

### NPM Scripts

```json
// package.json
{
    "scripts": {
        // Development
        "dev": "npm run dev --workspaces",
        "dev:api": "npm run dev --workspace=@clubsnow/api",
        "dev:web": "npm run dev --workspace=@clubsnow/web",
        
        // Build
        "build": "npm run build --workspaces",
        "build:api": "npm run build --workspace=@clubsnow/api",
        "build:web": "npm run build --workspace=@clubsnow/web",
        
        // Docker
        "docker:dev": "docker compose -f docker/docker-compose.yml up -d",
        "docker:build": "docker compose -f docker/docker-compose.yml build",
        "docker:down": "docker compose -f docker/docker-compose.yml down",
        "docker:logs": "docker compose -f docker/docker-compose.yml logs -f",
        
        // Database
        "seed": "npm run seed --workspace=@clubsnow/api",
        
        // Testing
        "test": "npm run test --workspaces",
        "lint": "npm run lint --workspaces"
    }
}
```

### Common Commands

```bash
# Start development servers
npm run dev

# Only frontend
npm run dev:web

# Only backend
npm run dev:api

# Build for production
npm run build

# Run linter
npm run lint

# Run tests
npm run test

# Docker commands
npm run docker:dev      # Start containers
npm run docker:down     # Stop containers
npm run docker:logs     # View logs

# Database
docker exec clubsnow-api npm run seed:prod
```

## 16.3 Project Structure Recap

```
clubsnow/
├── apps/
│   ├── api/                    # NestJS Backend
│   │   ├── src/
│   │   │   ├── main.ts         # Entry point
│   │   │   ├── app.module.ts   # Root module
│   │   │   ├── auth/           # Authentication
│   │   │   ├── users/          # User management
│   │   │   ├── clubs/          # Club management
│   │   │   ├── institutions/   # Institution management
│   │   │   ├── announcements/  # Announcements
│   │   │   ├── messages/       # Chat
│   │   │   ├── events/         # Calendar events
│   │   │   └── uploads/        # File uploads
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── web/                    # React Frontend
│       ├── src/
│       │   ├── main.tsx        # Entry point
│       │   ├── App.tsx         # Root component
│       │   ├── pages/          # Page components
│       │   ├── components/     # Reusable components
│       │   ├── graphql/        # GraphQL operations
│       │   ├── store/          # Redux store
│       │   ├── lib/            # Utilities
│       │   └── styles/         # Global styles
│       ├── index.html
│       ├── package.json
│       ├── tailwind.config.js
│       └── vite.config.ts
│
├── docker/
│   ├── docker-compose.yml      # Service definitions
│   ├── Dockerfile.api          # API container
│   ├── Dockerfile.web          # Web container
│   └── nginx.conf              # Reverse proxy
│
├── package.json                # Root package.json
├── package-lock.json           # Locked dependencies
└── tsconfig.json               # Root TypeScript config
```

## 16.4 Making Changes

### Adding a New Feature

1. **Plan the feature**
   - What data is needed? (Entity)
   - What operations? (Service, Resolver)
   - What UI? (Components, Pages)

2. **Backend first**
   ```typescript
   // 1. Create entity
   // apps/api/src/features/feature.entity.ts
   
   // 2. Create service
   // apps/api/src/features/features.service.ts
   
   // 3. Create resolver/controller
   // apps/api/src/features/features.resolver.ts
   
   // 4. Create module
   // apps/api/src/features/features.module.ts
   
   // 5. Import in app.module.ts
   ```

3. **Frontend second**
   ```typescript
   // 1. Create GraphQL queries/mutations
   // apps/web/src/graphql/queries/features.ts
   
   // 2. Create page component
   // apps/web/src/pages/Features.tsx
   
   // 3. Add route
   // apps/web/src/App.tsx
   
   // 4. Add navigation link
   // apps/web/src/components/Layout.tsx
   ```

4. **Test the feature**
   - Manual testing in browser
   - GraphQL Playground for API testing
   - Write automated tests

### Debugging Tips

```bash
# View API logs
docker logs -f clubsnow-api

# View all logs
npm run docker:logs

# Access container shell
docker exec -it clubsnow-api sh

# Check database
docker exec -it clubsnow-mysql mysql -u root -p

# Restart a service
docker compose restart api
```

---

# Part 17: Common Patterns and Best Practices

## 17.1 Error Handling

### Backend

```typescript
// Service layer - throw specific exceptions
async findOne(id: string) {
    const club = await this.clubRepo.findOne({ where: { id } });
    
    if (!club) {
        throw new NotFoundException(`Club ${id} not found`);
    }
    
    return club;
}

// NestJS catches exceptions and returns proper HTTP responses:
// NotFoundException → 404
// BadRequestException → 400
// UnauthorizedException → 401
// ForbiddenException → 403
// ConflictException → 409
```

### Frontend

```typescript
// With Apollo Client
const { data, loading, error } = useQuery(GET_CLUB);

if (error) {
    return <ErrorMessage error={error} />;
}

// With mutations
const [createClub] = useMutation(CREATE_CLUB, {
    onError: (error) => {
        setErrorMessage(error.message);
    },
    onCompleted: () => {
        navigate('/clubs');
    },
});

// Try-catch for more control
try {
    await createClub({ variables: { input } });
} catch (error) {
    if (error.message.includes('already exists')) {
        setError('Club name is taken');
    } else {
        setError('Something went wrong');
    }
}
```

## 17.2 Loading States

```tsx
function ClubsList() {
    const { data, loading, error } = useQuery(GET_CLUBS);
    
    // Loading skeleton
    if (loading) {
        return (
            <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="animate-pulse">
                        <div className="h-40 bg-gray-200 rounded" />
                        <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
                    </div>
                ))}
            </div>
        );
    }
    
    if (error) {
        return <ErrorMessage error={error} />;
    }
    
    return (
        <div className="grid grid-cols-3 gap-4">
            {data.clubs.map(club => <ClubCard key={club.id} club={club} />)}
        </div>
    );
}
```

## 17.3 Form Validation

### Frontend (React Hook Form)

```tsx
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// Define validation schema
const clubSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    category: z.enum(['ACADEMIC', 'ARTS', 'SPORTS']),
});

type ClubFormData = z.infer<typeof clubSchema>;

function CreateClubForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ClubFormData>({
        resolver: zodResolver(clubSchema),
    });
    
    const onSubmit = async (data: ClubFormData) => {
        await createClub({ variables: { input: data } });
    };
    
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <input {...register('name')} placeholder="Club Name" />
                {errors.name && (
                    <span className="text-red-500">{errors.name.message}</span>
                )}
            </div>
            
            <div>
                <textarea {...register('description')} placeholder="Description" />
                {errors.description && (
                    <span className="text-red-500">{errors.description.message}</span>
                )}
            </div>
            
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Club'}
            </button>
        </form>
    );
}
```

### Backend (class-validator)

```typescript
// apps/api/src/clubs/dto/create-club.input.ts
import { IsNotEmpty, MinLength, IsEnum, IsOptional } from 'class-validator';

export class CreateClubInput {
    @IsNotEmpty()
    @MinLength(2)
    name: string;
    
    @IsNotEmpty()
    @MinLength(10)
    description: string;
    
    @IsOptional()
    @IsEnum(ClubCategory)
    category?: ClubCategory;
}

// Validation happens automatically via ValidationPipe
```

## 17.4 Authorization Patterns

### Check in Service Layer

```typescript
// apps/api/src/clubs/clubs.service.ts
async updateClub(id: string, input: UpdateClubInput, userId: string) {
    const club = await this.findOne(id);
    
    // Check if user is authorized
    const membership = await this.memberRepo.findOne({
        where: { clubId: id, userId },
    });
    
    if (!membership || membership.role !== ClubMemberRole.PRESIDENT) {
        throw new ForbiddenException('Only the president can update the club');
    }
    
    Object.assign(club, input);
    return this.clubRepo.save(club);
}
```

### Guard + Decorator Pattern

```typescript
// Define roles decorator
export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);

// Use in resolver
@Mutation(() => Boolean)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN, UserRole.INSTITUTION_ADMIN)
async deleteInstitution(@Args('id') id: string) {
    return this.institutionsService.delete(id);
}
```

## 17.5 Optimistic Updates

Update UI immediately, revert if server fails:

```tsx
const [likePost] = useMutation(LIKE_POST, {
    // Optimistic response
    optimisticResponse: {
        likePost: {
            __typename: 'Post',
            id: postId,
            likesCount: post.likesCount + 1,
            isLikedByMe: true,
        },
    },
    // Update cache
    update: (cache, { data }) => {
        cache.modify({
            id: cache.identify(post),
            fields: {
                likesCount: () => data.likePost.likesCount,
                isLikedByMe: () => data.likePost.isLikedByMe,
            },
        });
    },
});
```

## 17.6 Code Organization

### Feature-Based Structure

```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   └── RegisterForm.tsx
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── services/
│   │   │   └── authService.ts
│   │   └── index.ts
│   │
│   ├── clubs/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── index.ts
│   │
│   └── institutions/
│       └── ...
│
├── shared/
│   ├── components/
│   │   ├── Button.tsx
│   │   └── Modal.tsx
│   ├── hooks/
│   │   └── useDebounce.ts
│   └── utils/
│       └── formatDate.ts
│
└── app/
    ├── App.tsx
    ├── routes.tsx
    └── store.ts
```

### Barrel Exports

```typescript
// features/clubs/index.ts
export { default as ClubsList } from './components/ClubsList';
export { default as ClubCard } from './components/ClubCard';
export { useClubs } from './hooks/useClubs';
export * from './types';

// Usage in other files
import { ClubsList, useClubs } from '@/features/clubs';
```

---

# Appendix A: Glossary of Terms

| Term | Definition |
|------|------------|
| **API** | Application Programming Interface - a way for programs to communicate |
| **Apollo** | GraphQL client/server library |
| **Authentication** | Verifying who a user is (login) |
| **Authorization** | Verifying what a user can do (permissions) |
| **Backend** | Server-side code that processes requests |
| **Build** | Converting source code to production-ready code |
| **CORS** | Cross-Origin Resource Sharing - browser security policy |
| **CRUD** | Create, Read, Update, Delete operations |
| **CSS** | Cascading Style Sheets - styling language |
| **DTO** | Data Transfer Object - defines data shape for APIs |
| **Docker** | Platform for running applications in containers |
| **DOM** | Document Object Model - browser's representation of HTML |
| **Entity** | Database table definition in TypeORM |
| **Environment Variables** | Configuration values stored outside code |
| **Frontend** | Client-side code that runs in browsers |
| **GraphQL** | Query language for APIs |
| **Guard** | NestJS middleware for route protection |
| **Hook** | React function for state and side effects |
| **HTML** | HyperText Markup Language - structure of web pages |
| **HTTP** | Protocol for web communication |
| **JavaScript** | Programming language for web browsers |
| **JWT** | JSON Web Token - authentication token |
| **Migration** | Database schema change script |
| **Module** | NestJS organizational unit |
| **Monorepo** | Single repository with multiple projects |
| **Mutation** | GraphQL write operation |
| **Node.js** | JavaScript runtime for servers |
| **NPM** | Node Package Manager |
| **ORM** | Object-Relational Mapping |
| **Query** | GraphQL read operation |
| **React** | JavaScript library for building UIs |
| **Redux** | State management library |
| **Resolver** | NestJS GraphQL handler |
| **REST** | Representational State Transfer - API style |
| **Route** | URL path mapped to a page/handler |
| **SPA** | Single Page Application |
| **SQL** | Structured Query Language |
| **State** | Data that changes over time in an app |
| **Subscription** | GraphQL real-time operation |
| **Tailwind** | Utility-first CSS framework |
| **TypeORM** | TypeScript ORM for databases |
| **TypeScript** | JavaScript with types |
| **Vite** | Fast build tool |
| **WebSocket** | Protocol for real-time communication |

---

# Appendix B: Command Reference

## NPM Commands

```bash
npm install [package]          # Install a package
npm install                    # Install all dependencies
npm uninstall [package]        # Remove a package
npm run [script]               # Run a script from package.json
npm run dev                    # Start development server
npm run build                  # Build for production
npm run test                   # Run tests
npm run lint                   # Check code style
```

## Docker Commands

```bash
docker compose up -d           # Start containers in background
docker compose down            # Stop containers
docker compose down -v         # Stop and remove volumes
docker compose build           # Build images
docker compose logs -f         # Follow logs
docker compose ps              # List containers
docker exec -it [name] sh      # Shell into container
docker compose restart [name]  # Restart a service
```

## Git Commands

```bash
git clone [url]                # Clone a repository
git status                     # Check status
git add .                      # Stage all changes
git commit -m "message"        # Commit changes
git push                       # Push to remote
git pull                       # Pull from remote
git branch [name]              # Create branch
git checkout [name]            # Switch branch
git merge [name]               # Merge branch
```

## TypeORM CLI

```bash
npm run typeorm migration:generate -- -n Name  # Generate migration
npm run typeorm migration:run                   # Run migrations
npm run typeorm migration:revert                # Revert last migration
npm run typeorm schema:sync                     # Sync schema (dev only)
```

---

# Appendix C: Troubleshooting Guide

## Common Issues

### Docker Issues

**Error: "Docker daemon not running"**
```bash
# Solution: Start Docker Desktop application
```

**Error: "Port already in use"**
```bash
# Find what's using the port
netstat -ano | findstr :3000

# Stop Docker and restart
docker compose down
docker compose up -d
```

**Error: "Container keeps restarting"**
```bash
# Check logs for error
docker logs clubsnow-api

# Common causes:
# - Database not ready yet (wait and retry)
# - Environment variables missing
# - Build error
```

### Database Issues

**Error: "Table doesn't exist"**
```bash
# Ensure synchronize: true in development
# Or run migrations
docker exec clubsnow-api npm run typeorm migration:run
```

**Error: "Access denied"**
```bash
# Reset database volumes
docker compose down -v
docker compose up -d
```

### API Issues

**Error: "CORS blocked"**
```typescript
// In main.ts, enable CORS
app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true,
});
```

**Error: "JWT malformed"**
```bash
# Clear browser localStorage
# Login again to get new token
```

### Frontend Issues

**Error: "Module not found"**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

**Error: "Hydration mismatch"**
```tsx
// Use client-only rendering for dynamic content
const [isClient, setIsClient] = useState(false);
useEffect(() => setIsClient(true), []);
if (!isClient) return null;
```

### Build Issues

**Error: "TypeScript error"**
```bash
# Check and fix type errors
npm run typecheck

# If it's a third-party type issue
npm install @types/[package-name]
```

**Error: "Out of memory"**
```bash
# Increase Node.js memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

---

# Conclusion

This guide covered the complete transformation from a simple HTML/CSS/JavaScript website to a modern full-stack application. Here's what we've learned:

1. **Web Fundamentals**: How the internet works, HTTP, and the client-server model

2. **HTML/CSS/JavaScript**: The foundation all websites are built on

3. **The Problem with Static Sites**: Why we need backends, databases, and authentication

4. **Modern Architecture**: Three-tier architecture, SPAs, and APIs

5. **The Technology Stack**:
   - Node.js for server-side JavaScript
   - TypeScript for type safety
   - React for building user interfaces
   - NestJS for backend structure
   - TypeORM for database access
   - GraphQL for flexible APIs
   - Redux for state management
   - Tailwind CSS for styling
   - Docker for containerization

6. **File Transformation**: How each example file becomes part of the real application

7. **Development Workflow**: How to set up, develop, and debug the application

8. **Best Practices**: Patterns for error handling, validation, and code organization

The key insight is that modern web applications separate concerns:
- **Data** lives in the database
- **Business logic** lives on the server
- **User interface** lives in the browser
- **Communication** happens through APIs

This separation allows for:
- Multiple frontends (web, mobile, desktop)
- Scalability (add more servers)
- Security (server controls access)
- Maintainability (change one part without affecting others)

The journey from `example/` to `clubsnow/` represents a fundamental shift in how we think about web applications - from static documents to dynamic, data-driven experiences.

---

# PART II: COMPLETE SOURCE CODE REFERENCE

The following sections contain the complete source code for every file in the ClubsNow project. This allows you to understand exactly what each file does and how to recreate the entire application from scratch.

---

# Part 18: The Example Files (Starting Point)

These are the key files from the `example` folder that serve as the starting point. Understanding these helps you see what we're transforming FROM.

## 18.1 example/index.html - Landing Page

This is the main landing page with the hero section and 3D monitor preview.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./styles/landing.css">
    <script src="https://unpkg.com/lenis@1.3.15/dist/lenis.min.js"></script> 
    <script src="./script/stars.js" defer></script>
    <script src="./script/sampleClubDisplay.js" defer></script>
    <script src="./script/monitorRotation.js" defer></script>
    <title>Document</title>
</head>
<body>
    <div class="header"> 
        <div class="leftHeader">
            <img id="logo" src="./assets/clubsNowLogo.png" alt="Logo">
            <div class="headerButtons">
                <a href="./announcements.html" style="color: white; text-decoration: none">
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="svg-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
                        </svg>
                        <span id="announcementsText">Announcements</span>
                    </button>
                </a>
                <a href="./calendar.html" style="color: white; text-decoration: none">
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="svg-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        <span id="calandarText">Calendar</span>
                    </button>
                </a>
                <a href="./chat.html" style="color: white; text-decoration: none">
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="svg-icon">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                        </svg>
                        <span id="messageText">Messages</span>
                    </button>
                </a>
            </div>
        </div>
        <div class="rightHeader">
            <div class="headerButtons">
                <a href="./LogIn.html" style="color: white; text-decoration: none">
                    <button class="loginButton">
                        <span id="loginText">Log in</span>
                    </button>
                </a>
                <a href="./SignUp.html" style="color: white; text-decoration: none">
                    <button id = "registerButton">
                        <span id="Register">Register</span>
                    </button>
                </a>
            </div>
        </div>
    </div>
    <div class="main">
        <div class = "intro-container">
            <div class = "intro">
                <h1>The #1 place to find your community</h1>
                <button>
                    <span>Get Started</span>
                </button>
            </div>
        </div>
        <div class="black-bg"></div>
            <div class="computer-container">
                <div class="computer-monitor">
                    <div class="embeddedHeader"> 
                    <div class="leftHeader">
                        <img id="sampleLogo" src="./assets/clubsNowLogo.png" alt="Logo">
                        <div class="headerButtons">
                            <div class="sampleHeaderButton">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="svg-sample-icon">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
                                </svg>
                                <span class = "sampleButtonSpan">Announcements</span>
                            </div>
                            <div class="sampleHeaderButton">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="svg-sample-icon">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg>
                                <span class = "sampleButtonSpan">Calandar</span>
                            </div>
                            <div class="sampleHeaderButton">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="svg-sample-icon">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                </svg>
                                <span class = "sampleButtonSpan">Messages</span>
                            </div>
                        </div>
                    </div>
                    <div class="rightHeader">
                        <div class="headerButtons">
                            <button class="loginButton">
                                <span id="loginText">Log in</span>
                            </button>
                            <button id = "registerButton">
                                <span id="Register">Register</span>
                            </button>
                        </div>
                    </div>
                </div>
                    <div class = "clubs" data-clubs-container>
                        <template data-club-card>
                            <button class = "clubCard">
                                <div class="image" data-image></div>
                                <div class="name" data-name></div>
                                <div class="description" data-description></div>
                            </button>
                        </template>
                    </div>
                </div>
                <div class="computer-monitor-shadow"></div>
                <div class="computer-base"> </div>
                <div class="computer-base-shadow"></div>
        </div>
    </div>    
    </div>
</body>
</html>
```

**Key observations:**
- Uses `<script>` tags with `defer` to load JavaScript after HTML parses
- Navigation uses `<a href="...">` for page-to-page navigation (full reloads)
- Uses `<template>` element for club card template (cloned by JavaScript)
- Header is duplicated in both the page and the embedded monitor preview
- No component reusability - header HTML is copy-pasted

## 18.2 example/schoolClubBrowser.html - Club Listing

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles.css">
    <script src="search.js" defer></script>
    <title>Document</title>
</head>
<body>
    <div class="header"> 
        <img id="logo" src="./assets/lthsLogo.png" alt="lthsLogo">

        <div class="headerButton">
            <button>
                <img id = "announcementIcon" src="./assets/megaphone.svg" alt="megaphone">
                <span id="announcementsText">Announcements</span>
            </button>
            <button>
                <img id = "calandarIcon" src="./assets/megaphone.svg" alt="calandar">
                <span id="calandarText">Calandar</span>
            </button>
            <button>
                <img id = "messageIcon" src="./assets/megaphone.svg" alt="messages">
                <span id="messageText">Messages</span>
            </button>
            <button class="push">
                <span id="loginText">Log in</span>
            </button>
            <button id = "registerButton">
                <span id="Register">Register</span>
            </button>
        </div>
    </div>
    <div class= "middleRow">
        <input class = "searchBar" type="text" placeholder="Search.." data-search>
        <button class="filter">
            <img src="./assets/filterIcon.svg" alt="filter">
        </button>
    </div>
    <div class = "clubs" data-clubs-container>
        <template data-club-card>
            <button class = "clubCard">
                <div class="image" data-image></div>
                <div class="name" data-name></div>
                <div class="description" data-description></div>
            </button>
        </template>
    </div>
</body>
</html>
```

**Key observations:**
- Header is completely different from index.html (inconsistent)
- Search uses `data-search` attribute for JavaScript selection
- Same template pattern for club cards
- No loading states or error handling

## 18.3 example/LogIn.html - Login Form

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./styles/SignUp.css">
    <title>Document</title>
</head>
<body>
    <main>
        <div class="Login">
            <div class="loginbox">
                <h1>Clubs 😁</h1>
                <p>All fields are required</p>
                <div class="flex-container">
                    <label for="username"></label>
                    <input type="text" id="usernameInput" name="username" placeholder="Username">
                    <div id = "PasswordDiv">
                        <label for="password"></label>
                        <input type="password" id="passwordInput" name="password" minlength="8" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}" placeholder="Password">
                        <input type="checkbox" id = "checkbox" onclick="myFunction()">
                    </div>
                    <button type="submit" style="background-color: rgb(236, 208, 208);" id = "submitButton"class = "rounded-button">Login</button>
                </div>
            </div>
            <img id = "Diddler" src = "./assets/Clubs_Now.png">
        </div>
    <script src = "./script/login.js"></script>
    </main>
</body>
</html>
```

## 18.4 example/SignUp.html - Registration Form

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./styles/SignUp.css">
    <title>Document</title>
</head>
<body>
    <main>
        <div class="Login">
            <div class="loginbox">
                <h1>Clubs 😁</h1>
                <p>All fields are required</p>
                <form id="myForm">
                    <div class="flex-container">
                        <label for="username"></label>
                        <input type="text" id="firstNameInput" name="username" placeholder="First Name">
                        <input type="text" id="lastNameInput" name="username" placeholder="Last Name">
                        <label for="emailInput"></label>
                        <input type="email" id="emailInput" name="userEmail" required placeholder="Email">
                        <label for="birthday"></label>
                        <input type="date" id="birthday" name="birthday">
                        <div id = "PasswordDiv">
                            <label for="password"></label>
                            <input type="password" id="passwordInput" name="password" minlength="12" placeholder="Password">
                            <input type="checkbox" id = "checkbox" onclick="showPass()">
                        </div>
                        <button type="submit" style="background-color: rgb(236, 208, 208);" id = "submitButton"class = "rounded-button" onclick = 'DaddyDayDay()'>Sign Up</button>
                        <p id="errorMessage" class="errorMessage" style="font-family: 'Times New Roman', serif; font-size: 12px; color: black;"></p> 
                    </div>
                </form>
                <div id="output"></div>
            </div>
            <div id="ImageRight">
                
                <img id = "Diddler" src = "./assets/clubsNowLogo.png">
            </div>
        </div>
    <script src = "./script/signIn.js"></script>
    </main>
</body>
</html>
```

**Key observations for both auth pages:**
- No backend - form submission doesn't actually authenticate
- Inline styles mixed with CSS classes
- Password validation pattern in HTML (client-side only)
- No security - passwords visible in form, no hashing

## 18.5 example/styles/landing.css - Main Styles

```css
:root {
  --step--2: clamp(0.6944rem, 0.6874rem + 0.0352vw, 0.8rem);
  --step--1: clamp(0.8333rem, 0.8222rem + 0.0556vw, 1rem);
  --step-0: clamp(1rem, 0.9833rem + 0.0833vw, 1.25rem);
  --step-1: clamp(1.2rem, 1.1758rem + 0.1208vw, 1.5625rem);
  --step-2: clamp(1.44rem, 1.4058rem + 0.171vw, 1.9531rem);
  --step-3: clamp(1.728rem, 1.6804rem + 0.2378vw, 2.4414rem);
  --step-4: clamp(2.0736rem, 2.0084rem + 0.3261vw, 3.0518rem);
  --step-5: clamp(2.4883rem, 2.3999rem + 0.4421vw, 3.8147rem);
    --star-bg: radial-gradient(ellipse at bottom, #8F8F8F 0%, #FFF 100%);
  }
  
  html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px; 
}

* {
  scroll-behavior: smooth;
}

  body{
    margin: 0;
    display: flex;
    flex-direction: column;
    height: 400vh;
    overflow-x: hidden;
    overscroll-behavior-y: none;
    -webkit-overflow-scrolling: touch;
  }
  
  .header {
    position:fixed;
    background-color: #B80003;
    display: flex;
    flex:none;
    align-items: center;
    justify-content: space-between;
    height: 80px;
    z-index: 5;
    width: 100%;
  }
  
  #logo {
    height: 60px;
    margin: 10px 0px 10px 10px;
  }

  .headerButtons {
    position:relative;
    padding: 0;
    display: flex;
    margin: 0px 15px;
  }

  .leftHeader {
    display: flex;
  }

  .rightHeader {
    display: flex;
  }
  
  .headerButtons button {
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    color: #FDFFFC;
    font-family: sohne-var;
    transition: background-color 0.5s linear;
    cursor: pointer;
  }
  .headerButtons a {
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    color: #FDFFFC;
    font-family: sohne-var;
    transition: background-color 0.5s linear;
  }
  
  .headerButtons span{
    font-weight: normal;
    font-size: 24px;
    padding-left: 5px;
    display: inline-block;
    transition: color 0.5s linear;
  }

  .headerButtons svg{
    width: 24px;
    height: 24px;
  }

  .headerButtons button:hover .svg-icon{
    animation: slope 1s linear infinite;
    color: #EBEBEB;
  }

    @keyframes slope {
    0% {
    }

    50% {
      transform: rotate(10deg);
    }

    100% {
    }
  }
  .leftHeader a:hover{
    background-color: #A30003;
    color: #EBEBEB;
  }

  

  #registerButton {
    background-color: #2C6BC9;
    border-radius: 16.5px;
  }

  .main{
    display: flex;
    align-items: center;
    flex-direction: column;
    background: var(--star-bg);
    flex: 1;
    min-height: 200vh;
    position: relative;
    z-index: 3;
  }
  
  .intro-container{
    display: flex;
    flex-direction: column; 
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 20px;
    width: 100%;
    height: 80vh;
    padding-top: 0px;
  }
  

  .intro button{
    background-color: #2C6BC9;
    border-radius: 16.5px;
    border: none;
    height: 35px;
    width: 125px;
    color:#FDFFFC;
  }

.computer-container {
  margin-top: 250px;
  display: flex;
  flex-direction: column; 
  align-items: center;
  width: 100%;
  min-height: 200vh;
  overflow-y: visible;
  padding-top: 120px;
  justify-content: flex-start;
  z-index: 10;
}

.computer-monitor { 
  z-index: 10 !important;
  margin: 0 !important;
  width: 70vw !important;
  aspect-ratio: 16/9 !important;
  border: 12px solid #1a1a1a !important;
  border-radius: 40px !important;
  background-color: white !important;
  overflow: hidden !important;
  transform-style: preserve-3d !important;
  box-shadow: 
    0 0 0 2px #333,
    0 0 0 4px #000,
    inset 0 0 20px rgba(0,0,0,0.3),
    0 0 #0000004d, 
    0 9px 20px #0000004a, 
    0 37px 37px #00000042, 
    0 84px 50px #00000026, 
    0 149px 60px #0000000a, 
    0 233px 65px #00000003 !important;
}

.computer-monitor-shadow {
  position: absolute;
  top: calc(120px + 12px);
  width: calc(70vw + 24px);
  height: 0px;
  transform-style: preserve-3d;
  z-index: 9;
}

.computer-base {
  border-bottom: 50px solid #1a1a1a;
  border-left: 25px solid transparent;
  border-right: 25px solid transparent;
  height: 0;
  width: 20vw;
  filter: drop-shadow(0 5px 10px rgba(0,0,0,0.3));
  z-index: 9;
}

.computer-base-shadow {
  background-color: #1a1a1a;
  height: 0px;
  width: calc(20vw + 50px);
  z-index: 8;
  position: absolute;
  transform-style: preserve-3d;
  top: 50px;
  left: 50%;
  transform: translateX(-50%);
}

.embeddedHeader {
    height: 60px;
    background-color: #B80003;
    border-radius: 0;
    display: flex;
    align-items: center;
    padding-left: 15px;
    color: white;
    font-family: sohne-var;
    justify-content: space-between;

}

#sampleLogo {
    height: 30px;
    margin-right: 3px;
}

.sampleHeaderButton {
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    color: #FDFFFC;
    font-family: sohne-var;
    transition: background-color 0.5s linear;
    margin: 0px;
    position: relative;
    padding-right: 11px;
}

.embeddedHeader .svg-sample-icon {
    width: 15px;
    height: 15px;
}

.embeddedHeader .sampleButtonSpan {  
    font-size: 18px;
    padding-left: 3px;
}

.clubs {
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 220px));
  padding: 10px;
  row-gap: 20px;
  justify-content: space-evenly;
  align-items: stretch;
  overflow-y: auto;
  scroll-behavior: smooth;
}

.clubs button{
  display:flex;
  border: 2px solid rgb(0, 0, 0);
  flex-direction: column;
  background: radial-gradient(ellipse at center 25%, #b0bada, #676ec9);
  height: 310px;
}

.clubs button img {
  margin-top: 2px;
  width:100%;
  height:100%;
  object-fit: cover;
  flex: 1;
  flex-shrink: 0;
}

.name{
  font-weight: bold;
  font-size: var(--step--1);
  margin-top: 5px;
}

.description{
  font-size: var(--step--2);
  margin-top: 2px;
  padding: 0px;
  text-align: center;
  overflow: hidden;
  flex-grow: 1;
}

  
  .stars-background {
    position: fixed;
    top: -100px;
    left: -100px;
    width: calc(100% + 200px);
    height: calc(180vh + 200px);
    overflow: hidden;
    background: var(--star-bg);
    z-index: -1;
  }
  
  .stars-background .pointer-events-none {
    pointer-events: none;
  }
  
  .star-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
  }
  
  .star-layer .star {
    position: absolute;
    background: transparent;
    border-radius: 50%;
  }
  
  .star-layer .star.top {
    top: 2000px;
  }

  .black-bg {
    position: absolute;
    top: calc(100vh + 80px);
    left: -100px;
    width: calc(100% + 200px);
    height: 80vh;
    overflow: hidden;
    background: #1F1F1F;
    z-index: 2;
  }

  @keyframes move-stars {
    0% {
      transform: translateY(0);
    }
    100% {
      transform: translateY(-2000px);
    }
  }
```

**Key observations:**
- Uses CSS custom properties for fluid typography
- No CSS preprocessor (Sass/Less)
- All styles in one file (no modularity)
- Heavy use of `!important` (indicates specificity issues)
- Complex 3D transforms for monitor effect

## 18.6 example/script/stars.js - Starfield Animation

```javascript
function generateStars(count, starColor) {
  const shadows = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 4000) - 2000;
    const y = Math.floor(Math.random() * 4000) - 2000;
    shadows.push(`${x}px ${y}px ${starColor}`);
  }
  return shadows.join(', ');
}

function createStarLayer({ count, size, starColor, duration }) {
  const layer = document.createElement('div');
  layer.className = 'star-layer';
  layer.style.animation = `move-stars ${duration}s linear infinite`;

  const star = document.createElement('div');
  star.className = 'star';
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.boxShadow = generateStars(count, starColor);

  const starTop = star.cloneNode();
  starTop.classList.add('top');

  layer.appendChild(star);
  layer.appendChild(starTop);

  return layer;
}

function createStarsBackground({
  factor = 0.05,
  speed = 50,
  starColor = '#000',
  pointerEvents = true,
}) {
  const background = document.createElement('div');
  background.className = 'stars-background';
  if (!pointerEvents) background.classList.add('pointer-events-none');

  const handleMouseMove = (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const maxOffset = 50;
    const offsetX = Math.min(maxOffset, -(e.clientX - centerX) * factor);
    const offsetY = Math.min(maxOffset, -(e.clientY - centerY) * factor);
    background.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  };

  document.addEventListener('mousemove', handleMouseMove);

  const layer1 = createStarLayer({
    count: 1000,
    size: 1,
    starColor,
    duration: speed,
  });
  const layer2 = createStarLayer({
    count: 400,
    size: 2,
    starColor,
    duration: speed * 2,
  });
  const layer3 = createStarLayer({
    count: 200,
    size: 3,
    starColor,
    duration: speed * 3,
  });

  background.appendChild(layer1);
  background.appendChild(layer2);
  background.appendChild(layer3);

  return background;
}

document.addEventListener('DOMContentLoaded', () => {
  const mainContainer = document.querySelector('.main');
  if (mainContainer) {
    mainContainer.appendChild(
      createStarsBackground({ factor: 0.05, speed: 50, starColor: '#000' })
    );
  }
});
```

**Key observations:**
- Uses `box-shadow` trick for many stars (CSS-based particles)
- Creates DOM elements programmatically
- No cleanup (event listener never removed)
- Uses parallax effect on mouse move

## 18.7 example/script/sampleClubDisplay.js - Club Card Rendering

```javascript
const clubCardContainer= document.querySelector("[data-clubs-container]");
const clubCardTemplate = document.querySelector("[data-club-card]");

fetch(`../data/clubDataExamples.json`)
    .then(data => data.json())
    .then(clubCardData => {
        clubs = clubCardData.map(clubCard => {
            const card = clubCardTemplate.content.cloneNode(true);
            const buttonElement = card.querySelector("button");
            const clubImage = document.createElement('img')
            const imageContainer = card.querySelector("[data-image]")
            clubImage.src = clubCard.img;
            console.log(clubImage.src)
            imageContainer.append(clubImage)
            const name = card.querySelector("[data-name]");
            const description = card.querySelector("[data-description]");
            name.textContent = clubCard.name;
            description.textContent = clubCard.description;
            clubCardContainer.append(card);
            return { name: clubCard.name, description: clubCard.description, element: buttonElement};
        })
        console.log("clubs was made:", clubs);
    })
```

**Key observations:**
- Uses `<template>` element and cloneNode for card creation
- Fetches from local JSON file (no real API)
- No error handling for fetch
- Global variable `clubs` (implicit global - bug)
- Console.log statements left in production code

## 18.8 example/data/clubDataExamples.json - Sample Data

```json
[
  {
    "name": "Chess Club",
    "img": "assets/chess.png",
    "description": "Sharpen your mind through strategy and competition. Whether you're a beginner learning openings or an advanced player preparing for tournaments, join us to master the game of kings."
  },
  {
    "name": "Model UN",
    "img": "assets/modelUN.png",
    "description": "Represent nations, debate world issues, and craft resolutions in a simulated UN environment. Build public speaking, research, and leadership skills while learning global diplomacy."
  },
  {
    "name": "DECA",
    "img": "assets/deca.png",
    "description": "Explore marketing, finance, and entrepreneurship through hands-on projects and competitions. Gain leadership experience, network with peers, and compete at regional and state events."
  },
  {
    "name": "CyberPatriots",
    "img": "assets/cyberpatriot.png",
    "description": "Learn cybersecurity by defending virtual systems from attacks. Work in teams to find vulnerabilities, secure networks, and compete nationally for scholarships and recognition."
  },
  {
    "name": "Gay-Straight Alliance",
    "img": "assets/GSA.png",
    "description": "A safe and inclusive space for LGBTQ+ students and allies to connect, support one another, and promote acceptance through open discussion, education, and community-building events."
  },
  {
    "name": "Farming Club",
    "img": "assets/eminem.png",
    "description": "Get your hands dirty while learning sustainable growing, gardening, and composting. Together, we cultivate our school garden, share harvests, and promote local food awareness."
  },
  {
    "name": "Girls Who Code",
    "img": "assets/GirlsWhoCode.jpg",
    "description": "Empower girls through coding and community. Learn to program, design websites, and solve real-world problems in a collaborative environment that supports creativity and leadership."
  },
  {
    "name": "Art History Club",
    "img": "assets/artHistoryClub.jpg",
    "description": "Discover how art shapes and reflects history. Explore famous artists and movements, discuss visual culture, and take museum trips to experience masterpieces up close."
  },
  {
    "name": "Photography Club",
    "img": "assets/photography.png",
    "description": "Capture life through your lens. Learn photography techniques, editing tools, and composition styles while building a creative portfolio through workshops and photo walks."
  },
  {
    "name": "Ceramics Club",
    "img": "assets/ceramicsClub.jpg",
    "description": "Shape, mold, and glaze! Develop pottery skills using both wheel and hand-building methods. Create mugs, bowls, and sculptures while exploring the art and science of ceramics."
  },
  {
    "name": "Literary Magazine Club",
    "img": "assets/literaryMagazineClub.jpg",
    "description": "Write, edit, and publish your creative work. Collaborate to design our annual student literary magazine featuring poetry, short stories, photography, and visual art submissions."
  },
  {
    "name": "Drama Club",
    "img": "assets/drama.png",
    "description": "Take the stage! Learn acting, improv, and stagecraft while preparing for school productions. Gain confidence, creativity, and friendships both on and off the stage."
  },
  {
    "name": "Robotics Club",
    "img": "assets/robotics.png",
    "description": "Design, build, and code robots to solve engineering challenges. Compete in robotics tournaments while learning teamwork, innovation, and the principles of automation."
  },
  {
    "name": "Science Olympiad",
    "img": "assets/scienceOlympiad.png",
    "description": "Explore science through competition! Test your knowledge in biology, physics, chemistry, and engineering events while working collaboratively to win medals and trophies."
  },
  {
    "name": "Math Club",
    "img": "assets/mathClub.png",
    "description": "Tackle challenging problems, puzzles, and competitions that push your logical thinking. From AMC prep to team contests, discover the beauty and creativity of mathematics."
  },
  {
    "name": "Environmental Club",
    "img": "assets/environmentalClub.png",
    "description": "Take action for our planet! Learn about sustainability, organize campus cleanups, start recycling initiatives, and work together to make our school more eco-friendly."
  },
  {
    "name": "Debate Club",
    "img": "assets/debateClub.png",
    "description": "Develop your voice through structured argumentation. Compete in tournaments, refine critical thinking, and master persuasive speaking while engaging with current issues."
  },
  {
    "name": "Creative Writing Club",
    "img": "assets/creativeWriting.png",
    "description": "Express yourself through poetry, short stories, and scripts. Receive feedback from peers, participate in writing challenges, and share your work at open mic events."
  },
  {
    "name": "Astronomy Club",
    "img": "assets/astronomyClub.png",
    "description": "Explore the universe beyond Earth! Use telescopes, track constellations, and learn about galaxies, planets, and space exploration through night sky observations and activities."
  },
  {
    "name": "Coding Club",
    "img": "assets/codingClub.png",
    "description": "Learn programming languages like Python and JavaScript, build creative projects, and collaborate on coding challenges that bring your ideas to life."
  },
  {
    "name": "Music Production Club",
    "img": "assets/musicProd.png",
    "description": "Mix beats, record tracks, and produce original songs using digital audio tools. Whether you're a beginner or experienced musician, explore creativity through sound."
  },
  {
    "name": "Film Club",
    "img": "assets/filmClub.png",
    "description": "Watch, analyze, and create films! Explore cinematography, screenwriting, and directing while collaborating on short films and discussing classic and modern movies."
  },
  {
    "name": "Esports Club",
    "img": "assets/esports.png",
    "description": "Compete in your favorite video games at school and regional levels. Build teamwork, strategy, and sportsmanship while gaming with purpose and professionalism."
  },
  {
    "name": "Cooking Club",
    "img": "assets/cookingClub.png",
    "description": "Experiment in the kitchen with new recipes and cooking techniques. Learn about nutrition, cultural cuisine, and teamwork while sharing delicious creations."
  },
  {
    "name": "History Club",
    "img": "assets/historyClub.png",
    "description": "Explore the past through discussions, films, and research projects. Connect historic events to today's world and share your passion for learning from history."
  },
  {
    "name": "Volunteer Club",
    "img": "assets/volunteerClub.png",
    "description": "Make a difference through service projects, fundraisers, and community outreach. Join a team of students committed to helping others and creating positive change."
  },
  {
    "name": "3D Printing Club",
    "img": "assets/3dprinting.png",
    "description": "Design 3D models, learn CAD software, and print real-world creations. Turn your ideas into tangible objects while exploring the future of digital manufacturing."
  },
  {
    "name": "Aviation Club",
    "img": "assets/aviationClub.png",
    "description": "Learn the science of flight, operate simulators, and study aviation technology. Discover careers in aerospace and participate in field trips to local airports."
  },
  {
    "name": "Fashion Club",
    "img": "assets/fashionClub.png",
    "description": "Express yourself through design and creativity! Learn about trends, sewing, and styling while working on fashion shows, upcycling projects, and photo shoots."
  },
  {
    "name": "Language Exchange Club",
    "img": "assets/languageClub.png",
    "description": "Practice speaking new languages, share cultures, and make global connections. Learn conversational skills while exploring traditions from around the world."
  },
  {
    "name": "Psychology Club",
    "img": "assets/psychologyClub.png",
    "description": "Dive into the study of the human mind and behavior. Discuss topics like memory, dreams, and personality while exploring real-world psychology applications."
  },
  {
    "name": "Yearbook Club",
    "img": "assets/yearbookClub.png",
    "description": "Capture memories by designing the yearbook. Take photos, write captions, and collaborate on layouts that tell the story of our school year creatively."
  },
  {
    "name": "Game Design Club",
    "img": "assets/gameDesign.png",
    "description": "Design, code, and test original video games. Learn about storytelling, graphics, and user experience while building playable projects with your peers."
  }
]
```

**Key observations:**
- Static JSON file (data can't be modified)
- No IDs for clubs (can't reference specific clubs)
- No metadata (creation date, member count, etc.)
- Image paths are relative

---

# Part 19: Configuration Files (Complete)

These configuration files define how the project is structured, built, and deployed.

## 19.1 Root package.json - Monorepo Configuration

This is the root package.json that configures NPM workspaces for the monorepo.

```json
{
  "name": "clubsnow",
  "version": "1.0.0",
  "private": true,
  "description": "ClubsNow - School Clubs Management Platform",
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "npm run dev --workspaces --if-present",
    "dev:api": "npm run dev --workspace=apps/api",
    "dev:web": "npm run dev --workspace=apps/web",
    "build": "npm run build --workspaces --if-present",
    "build:api": "npm run build --workspace=apps/api",
    "build:web": "npm run build --workspace=apps/web",
    "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
    "lint:fix": "eslint . --ext .ts,.tsx,.js,.jsx --fix",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,css,scss,md}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,js,jsx,json,css,scss,md}\"",
    "test": "npm run test --workspaces --if-present",
    "docker:dev": "docker-compose -f docker/docker-compose.yml up --build",
    "docker:down": "docker-compose -f docker/docker-compose.yml down"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint": "^8.57.0",
    "eslint-config-prettier": "^9.1.0",
    "eslint-plugin-react": "^7.34.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "prettier": "^3.2.0",
    "typescript": "^5.4.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  }
}
```

**Key concepts:**
- `workspaces`: Defines which folders contain packages
- `--workspaces`: Runs command in all workspaces
- `--workspace=apps/api`: Runs command in specific workspace
- `engines`: Specifies required Node.js version

## 19.2 Root tsconfig.json - Base TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "allowSyntheticDefaultImports": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  },
  "exclude": ["node_modules", "dist", "build", "coverage"]
}
```

**Key compiler options:**
- `strict`: Enable all strict type checking
- `experimentalDecorators`: Required for NestJS decorators
- `emitDecoratorMetadata`: Required for NestJS dependency injection
- `esModuleInterop`: Better CommonJS/ESM interoperability

## 19.3 apps/api/package.json - Backend Dependencies

```json
{
  "name": "@clubsnow/api",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "nest build",
    "dev": "nest start --watch",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "typeorm": "typeorm-ts-node-commonjs",
    "migration:generate": "npm run typeorm -- migration:generate -d src/database/data-source.ts",
    "migration:run": "npm run typeorm -- migration:run -d src/database/data-source.ts",
    "migration:revert": "npm run typeorm -- migration:revert -d src/database/data-source.ts",
    "seed": "ts-node src/database/seeds/run-seed.ts",
    "seed:prod": "node dist/database/seeds/run-seed.js"
  },
  "dependencies": {
    "@apollo/server": "^4.10.0",
    "@nestjs/apollo": "^12.1.0",
    "@nestjs/common": "^10.3.0",
    "@nestjs/config": "^3.2.0",
    "@nestjs/core": "^10.3.0",
    "@nestjs/graphql": "^12.1.0",
    "@nestjs/jwt": "^10.2.0",
    "@nestjs/passport": "^10.0.3",
    "@nestjs/platform-express": "^10.3.0",
    "@nestjs/typeorm": "^10.0.2",
    "apollo-server-express": "^3.13.0",
    "bcrypt": "^5.1.1",
    "class-transformer": "^0.5.1",
    "class-validator": "^0.14.1",
    "graphql": "^16.8.0",
    "graphql-subscriptions": "^2.0.0",
    "mysql2": "^3.9.0",
    "passport": "^0.7.0",
    "passport-google-oauth20": "^2.0.0",
    "passport-jwt": "^4.0.1",
    "passport-local": "^1.0.0",
    "reflect-metadata": "^0.2.1",
    "rxjs": "^7.8.1",
    "@clubsnow/shared": "*"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.3.0",
    "@nestjs/schematics": "^10.1.0",
    "@nestjs/testing": "^10.3.0",
    "@types/bcrypt": "^5.0.2",
    "@types/express": "^4.17.21",
    "@types/multer": "^1.4.11",
    "@types/jest": "^29.5.12",
    "@types/node": "^20.11.0",
    "@types/passport-google-oauth20": "^2.0.14",
    "@types/passport-jwt": "^4.0.1",
    "@types/passport-local": "^1.0.38",
    "jest": "^29.7.0",
    "source-map-support": "^0.5.21",
    "ts-jest": "^29.1.2",
    "ts-loader": "^9.5.1",
    "ts-node": "^10.9.2",
    "tsconfig-paths": "^4.2.0",
    "typescript": "^5.4.0"
  },
  "jest": {
    "moduleFileExtensions": ["js", "json", "ts"],
    "rootDir": "src",
    "testRegex": ".*\\.spec\\.ts$",
    "transform": {
      "^.+\\.(t|j)s$": "ts-jest"
    },
    "collectCoverageFrom": ["**/*.(t|j)s"],
    "coverageDirectory": "../coverage",
    "testEnvironment": "node"
  }
}
```

## 19.4 apps/api/tsconfig.json - API TypeScript Configuration

```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "target": "ES2021",
    "baseUrl": "./",
    "paths": {
      "@/*": ["src/*"]
    },
    "strictPropertyInitialization": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "test"]
}
```

**Notable overrides:**
- `strictPropertyInitialization: false` - TypeORM entities use decorators, not constructors
- `module: CommonJS` - NestJS requires CommonJS modules

## 19.5 apps/api/nest-cli.json - NestJS CLI Configuration

```json
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true
  }
}
```

## 19.6 apps/api/.env.example - Environment Variables Template

```bash
# Application
NODE_ENV=development
PORT=4000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=clubsnow

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_REFRESH_EXPIRES_IN=30d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:4000/auth/google/callback

# Redis (optional, for caching)
REDIS_HOST=localhost
REDIS_PORT=6379

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

## 19.7 apps/web/package.json - Frontend Dependencies

```json
{
  "name": "@clubsnow/web",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "@apollo/client": "^3.9.0",
    "@reduxjs/toolkit": "^2.2.0",
    "graphql": "^16.8.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-redux": "^9.1.0",
    "react-router-dom": "^6.22.0",
    "@clubsnow/shared": "*"
  },
  "devDependencies": {
    "@types/node": "^20.11.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "sass": "^1.71.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.4.0",
    "vite": "^5.1.0"
  }
}
```

**Key dependencies:**
- `@apollo/client`: GraphQL client for React
- `@reduxjs/toolkit`: State management
- `react-router-dom`: Client-side routing
- `vite`: Build tool and dev server
- `tailwindcss`: Utility-first CSS framework

## 19.8 apps/web/tsconfig.json - Frontend TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

## 19.9 apps/web/vite.config.ts - Vite Build Configuration

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/graphql': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`,
      },
    },
  },
});
```

**Key settings:**
- `alias`: Allows `@/` imports for cleaner paths
- `proxy`: Routes API calls to backend during development
- `scss.additionalData`: Auto-imports variables into all SCSS files

## 19.10 apps/web/tailwind.config.js - Tailwind CSS Configuration

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary red from example - #B80003
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#dc2626',
          600: '#B80003',
          700: '#9a0003',
          800: '#7c0002',
          900: '#5e0002',
        },
        // Accent blue from example - #2C6BC9
        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2C6BC9',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'icon-rotate': 'iconRotate 1s linear infinite',
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        iconRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(15deg)' },
          '75%': { transform: 'rotate(-15deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      perspective: {
        '1000': '1000px',
        '2000': '2000px',
      },
    },
  },
  plugins: [],
}
```

## 19.11 apps/web/postcss.config.js - PostCSS Configuration

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## 19.12 apps/web/index.html - HTML Entry Point

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="ClubsNow - Discover and join clubs at your institution" />
    <title>ClubsNow - School Clubs Platform</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**Key differences from example:**
- Single `<div id="root">` - React mounts here
- `type="module"` - ESM module loading
- Preconnect to Google Fonts for performance

## 19.13 docker/docker-compose.yml - Container Orchestration

```yaml
version: '3.8'

services:
  # MySQL Database
  mysql:
    image: mysql:8.0
    container_name: clubsnow-mysql
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD:-password}
      MYSQL_DATABASE: ${DB_DATABASE:-clubsnow}
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Redis Cache
  redis:
    image: redis:7-alpine
    container_name: clubsnow-redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  # NestJS API
  api:
    build:
      context: ..
      dockerfile: docker/Dockerfile.api
    container_name: clubsnow-api
    restart: unless-stopped
    environment:
      NODE_ENV: development
      PORT: 4000
      DB_HOST: mysql
      DB_PORT: 3306
      DB_USERNAME: root
      DB_PASSWORD: ${DB_PASSWORD:-password}
      DB_DATABASE: ${DB_DATABASE:-clubsnow}
      JWT_SECRET: ${JWT_SECRET:-your-super-secret-jwt-key}
      JWT_EXPIRES_IN: 7d
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET:-your-refresh-secret}
      JWT_REFRESH_EXPIRES_IN: 30d
      REDIS_HOST: redis
      REDIS_PORT: 6379
      FRONTEND_URL: ${FRONTEND_URL:-http://localhost:3000}
      GOOGLE_CLIENT_ID: ${GOOGLE_CLIENT_ID}
      GOOGLE_CLIENT_SECRET: ${GOOGLE_CLIENT_SECRET}
      GOOGLE_CALLBACK_URL: ${GOOGLE_CALLBACK_URL:-http://localhost:4000/auth/google/callback}
    ports:
      - "4000:4000"
    depends_on:
      mysql:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - api_uploads:/app/uploads

  # React Web App
  web:
    build:
      context: ..
      dockerfile: docker/Dockerfile.web
    container_name: clubsnow-web
    restart: unless-stopped
    ports:
      - "3000:80"
    depends_on:
      - api

  # Nginx Reverse Proxy (optional for production)
  nginx:
    image: nginx:alpine
    container_name: clubsnow-nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - api
      - web
    profiles:
      - production

volumes:
  mysql_data:
  redis_data:
  api_uploads:

networks:
  default:
    name: clubsnow-network
```

## 19.14 docker/Dockerfile.api - API Container Build

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/shared/package*.json ./packages/shared/

# Install dependencies
RUN npm ci --workspace=@clubsnow/shared --workspace=@clubsnow/api

# Copy source code
COPY packages/shared ./packages/shared
COPY apps/api ./apps/api
COPY tsconfig.json ./

# Build shared package
RUN npm run build --workspace=@clubsnow/shared

# Build API
RUN npm run build --workspace=@clubsnow/api

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/shared/package*.json ./packages/shared/

# Install production dependencies only
RUN npm ci --workspace=@clubsnow/shared --workspace=@clubsnow/api --omit=dev

# Copy built files
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/api/dist ./apps/api/dist

# Create uploads directory
RUN mkdir -p /app/uploads

# Set environment
ENV NODE_ENV=production
ENV PORT=4000

EXPOSE 4000

# Start the application
CMD ["node", "apps/api/dist/main.js"]
```

**Multi-stage build:**
1. `builder` stage - Install all deps, compile TypeScript
2. `production` stage - Only production deps and compiled JS

## 19.15 docker/Dockerfile.web - Frontend Container Build

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/web/package*.json ./apps/web/
COPY packages/shared/package*.json ./packages/shared/

# Install dependencies
RUN npm ci --workspace=@clubsnow/shared --workspace=@clubsnow/web

# Copy source code
COPY packages/shared ./packages/shared
COPY apps/web ./apps/web
COPY tsconfig.json ./

# Build shared package
RUN npm run build --workspace=@clubsnow/shared

# Build web app
RUN npm run build --workspace=@clubsnow/web

# Production stage - Nginx
FROM nginx:alpine AS production

# Copy built files to nginx
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html

# Copy nginx configuration
COPY docker/nginx-web.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

## 19.16 docker/nginx.conf - Main Reverse Proxy Configuration

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log;

    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/xml+rss application/atom+xml image/svg+xml;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

    # Upstream servers
    upstream api_backend {
        server api:4000;
    }

    upstream web_frontend {
        server web:80;
    }

    server {
        listen 80;
        server_name localhost;

        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;

        # API routes
        location /api {
            limit_req zone=api_limit burst=20 nodelay;
            proxy_pass http://api_backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
            proxy_read_timeout 300;
            proxy_connect_timeout 300;
        }

        # GraphQL endpoint
        location /graphql {
            limit_req zone=api_limit burst=50 nodelay;
            proxy_pass http://api_backend/graphql;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_read_timeout 86400;
        }

        # Auth routes
        location /auth {
            proxy_pass http://api_backend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Frontend
        location / {
            proxy_pass http://web_frontend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

## 19.17 docker/nginx-web.conf - Web Container Nginx Configuration

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Proxy API requests to the backend
    location /api {
        proxy_pass http://api:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Proxy GraphQL requests
    location /graphql {
        proxy_pass http://api:4000/graphql;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Content-Type $content_type;
        proxy_cache_bypass $http_upgrade;
        proxy_buffering off;
        proxy_request_buffering off;
    }

    # Handle WebSocket connections for subscriptions
    location /graphql/ws {
        proxy_pass http://api:4000/graphql;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_read_timeout 86400;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA fallback - serve index.html for all routes
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Key SPA setting:** `try_files $uri $uri/ /index.html;` - This makes client-side routing work.

## 19.18 docker/init.sql - Database Initialization

```sql
-- Create database if not exists
CREATE DATABASE IF NOT EXISTS clubsnow;
USE clubsnow;

-- Grant permissions
GRANT ALL PRIVILEGES ON clubsnow.* TO 'root'@'%';
FLUSH PRIVILEGES;
```

## 19.19 packages/shared/package.json - Shared Package Configuration

```json
{
  "name": "@clubsnow/shared",
  "version": "1.0.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.js"
    },
    "./types": {
      "types": "./dist/types/index.d.ts",
      "import": "./dist/types/index.js",
      "require": "./dist/types/index.js"
    }
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.4.0"
  }
}
```

## 19.20 packages/shared/tsconfig.json - Shared Package TypeScript Configuration

```json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "module": "NodeNext",
    "moduleResolution": "NodeNext"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

# Part 20: Backend API - Complete Source Code with Explanations

This section contains the complete source code for all 64 files in the NestJS backend, with detailed explanations of what each part does and why.

## 20.1 Understanding NestJS Application Structure

Before diving into code, let's understand how NestJS works:

### NestJS Core Concepts

1. **Modules** - Organizational units that group related functionality
2. **Controllers** - Handle incoming HTTP requests (REST endpoints)
3. **Resolvers** - Handle GraphQL queries/mutations (like Controllers for GraphQL)
4. **Services** - Contain business logic (called by Controllers/Resolvers)
5. **Entities** - Define database table structures
6. **DTOs** - Define the shape of data for input/output
7. **Guards** - Protect routes (authentication/authorization)
8. **Decorators** - Add metadata to classes/methods

### Dependency Injection (DI)

NestJS uses DI heavily. Instead of manually creating objects:

```typescript
// Without DI (bad)
class UserController {
  private userService: UserService;
  
  constructor() {
    this.userService = new UserService(new UserRepository(new DatabaseConnection()));
  }
}
```

NestJS creates and injects dependencies automatically:

```typescript
// With DI (NestJS way)
@Controller('users')
class UserController {
  constructor(private userService: UserService) {} // NestJS injects this
}
```

---

## 20.2 Entry Files

### apps/api/src/main.ts - Application Entry Point

This is where the NestJS application starts. Every request to the backend passes through here first.

```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // Enable CORS
  app.enableCors({
    origin: configService.get('FRONTEND_URL') || 'http://localhost:3000',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global prefix for REST endpoints (GraphQL is at /graphql)
  app.setGlobalPrefix('api', {
    exclude: ['graphql', 'health'],
  });

  const port = configService.get('PORT') || 4000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📊 GraphQL Playground: http://localhost:${port}/graphql`);
}

bootstrap();
```

**Line-by-Line Explanation:**

```typescript
import { NestFactory } from '@nestjs/core';
```
`NestFactory` is the factory that creates NestJS application instances.

```typescript
const app = await NestFactory.create(AppModule);
```
Creates the application from the root module. `AppModule` defines what modules are loaded, which determines what features are available.

```typescript
const configService = app.get(ConfigService);
```
Gets the ConfigService from the DI container. This service provides access to environment variables.

```typescript
app.enableCors({
  origin: configService.get('FRONTEND_URL') || 'http://localhost:3000',
  credentials: true,
});
```
**What is CORS?**
Cross-Origin Resource Sharing. Browsers block requests from one domain to another by default (security). CORS headers tell the browser "it's okay for this origin to access my API."
- `origin` - Which domains can access the API
- `credentials: true` - Allow cookies/auth headers

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }),
);
```
**What is a Validation Pipe?**
A pipe transforms/validates data before it reaches your handlers.
- `whitelist: true` - Strip any properties not defined in the DTO
- `transform: true` - Automatically convert types (string "123" → number 123)
- `forbidNonWhitelisted: true` - Throw error if unknown properties are sent
- `enableImplicitConversion: true` - Convert based on TypeScript types

**Why This Matters:**
Without validation, malicious users could send any data:
```json
{"email": "test@test.com", "password": "123", "role": "ADMIN"}
```
The whitelist strips the `role` field if it's not in the DTO.

```typescript
app.setGlobalPrefix('api', {
  exclude: ['graphql', 'health'],
});
```
All REST endpoints get `/api/` prefix (e.g., `/api/uploads`), except GraphQL and health check.

---

### apps/api/src/app.module.ts - Root Module

The root module is like the "table of contents" for your application. It declares all the modules, which tells NestJS what features to load.

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { Request, Response } from 'express';

// Feature modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClubsModule } from './clubs/clubs.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { MessagesModule } from './messages/messages.module';
import { EventsModule } from './events/events.module';
import { InstitutionsModule } from './institutions/institutions.module';
import { UploadsModule } from './uploads/uploads.module';

// Controllers
import { HealthController } from './health.controller';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 3306),
        username: configService.get('DB_USERNAME', 'root'),
        password: configService.get('DB_PASSWORD', 'password'),
        database: configService.get('DB_DATABASE', 'clubsnow'),
        entities: [join(__dirname, '**', '*.entity.{ts,js}')],
        synchronize: configService.get('NODE_ENV') === 'development',
        logging: configService.get('NODE_ENV') === 'development',
      }),
    }),

    // GraphQL
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
        sortSchema: true,
        playground: configService.get('NODE_ENV') === 'development',
        introspection: configService.get('NODE_ENV') === 'development',
        csrfPrevention: false, // Disable CSRF for API - authentication handles security
        context: ({ req, res }: { req: Request; res: Response }) => ({ req, res }),
        subscriptions: {
          'graphql-ws': true,
          'subscriptions-transport-ws': true,
        },
      }),
    }),

    // Feature modules
    AuthModule,
    UsersModule,
    ClubsModule,
    AnnouncementsModule,
    MessagesModule,
    EventsModule,
    InstitutionsModule,
    UploadsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
```

**Understanding the @Module Decorator:**

```typescript
@Module({
  imports: [...],    // Other modules this module depends on
  controllers: [...], // REST controllers defined in this module
  providers: [...],  // Services available in this module
  exports: [...],    // Services to expose to other modules
})
```

**Detailed Breakdown:**

### Configuration Module

```typescript
ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
}),
```
- `forRoot()` - Configure a module with options (vs `forFeature()` for feature-specific config)
- `isGlobal: true` - Makes ConfigService available everywhere without importing ConfigModule in each feature module
- `envFilePath: '.env'` - Load environment variables from `.env` file

### TypeORM (Database) Configuration

```typescript
TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: 'mysql',
    host: configService.get('DB_HOST', 'localhost'),
    // ...
  }),
}),
```
- `forRootAsync` - Configure asynchronously (needed because we need ConfigService)
- `imports: [ConfigModule]` - Import ConfigModule so ConfigService is available
- `inject: [ConfigService]` - Tell NestJS to inject ConfigService
- `useFactory` - Function that returns the configuration object

**TypeORM Options Explained:**
- `type: 'mysql'` - Database type (could be 'postgres', 'sqlite', etc.)
- `host, port, username, password, database` - Connection details
- `entities: [join(__dirname, '**', '*.entity.{ts,js}')]` - Find all entity files automatically
- `synchronize: true` - Auto-update database schema (DANGEROUS in production!)
- `logging: true` - Log SQL queries (helpful for debugging)

### GraphQL Configuration

```typescript
GraphQLModule.forRootAsync<ApolloDriverConfig>({
  driver: ApolloDriver,
  // ...
  useFactory: (configService: ConfigService) => ({
    autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    sortSchema: true,
    playground: configService.get('NODE_ENV') === 'development',
    introspection: configService.get('NODE_ENV') === 'development',
    csrfPrevention: false,
    context: ({ req, res }) => ({ req, res }),
    subscriptions: {
      'graphql-ws': true,
      'subscriptions-transport-ws': true,
    },
  }),
}),
```

**GraphQL Options Explained:**
- `driver: ApolloDriver` - Use Apollo Server as the GraphQL implementation
- `autoSchemaFile` - Automatically generate schema.gql from your TypeScript code
- `sortSchema: true` - Sort types alphabetically in generated schema
- `playground: true` - Enable GraphQL Playground UI (interactive query editor)
- `introspection: true` - Allow clients to query the schema (needed for tooling)
- `csrfPrevention: false` - Disabled because we handle auth via JWT
- `context: ({ req, res }) => ({ req, res })` - Make request/response available in resolvers (needed for auth)
- `subscriptions` - Enable WebSocket subscriptions with both protocols for compatibility

### Feature Modules

```typescript
AuthModule,
UsersModule,
ClubsModule,
// ...
```
Each of these is a self-contained feature with its own:
- Entity (database table)
- Service (business logic)
- Resolver (GraphQL handlers)
- DTOs (input/output types)

### apps/api/src/health.controller.ts - Health Check Endpoint

```typescript
import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'clubsnow-api',
    };
  }
}
```

---

## 20.3 Auth Module - Complete Authentication System

The Auth module handles everything related to user authentication:
- Login (email/password and Google OAuth)
- Registration
- JWT token generation and validation
- Route protection (guards)

### Understanding JWT Authentication

**What is JWT?**
JSON Web Token - a string that encodes user information, signed by the server.

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.   <- Header (algorithm)
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6..   <- Payload (user data)
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQs  <- Signature (verification)
```

**The Flow:**
1. User logs in with email/password
2. Server validates credentials
3. Server creates JWT with user ID, email, role
4. Server sends JWT to client
5. Client stores JWT in localStorage
6. Client sends JWT with every request
7. Server verifies JWT signature before processing requests

### Understanding Passport.js

Passport is a middleware that handles authentication strategies:
- **LocalStrategy** - Email/password login
- **JwtStrategy** - Validate JWT tokens
- **GoogleStrategy** - Google OAuth login

### apps/api/src/auth/auth.module.ts

```typescript
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { GoogleStrategy } from './strategies/google.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { RolesGuard } from './guards/roles.guard';

// Conditionally include GoogleStrategy only if credentials are configured
const googleStrategyProvider = {
  provide: GoogleStrategy,
  useFactory: (configService: ConfigService, authService: AuthService) => {
    const clientId = configService.get('GOOGLE_CLIENT_ID');
    if (clientId) {
      return new GoogleStrategy(configService, authService);
    }
    return null;
  },
  inject: [ConfigService, AuthService],
};

@Module({
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET', 'your-secret-key'),
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRES_IN', '7d'),
        },
      }),
    }),
  ],
  providers: [
    AuthService,
    AuthResolver,
    LocalStrategy,
    JwtStrategy,
    googleStrategyProvider,
    JwtAuthGuard,
    LocalAuthGuard,
    GoogleAuthGuard,
    RolesGuard,
  ],
  controllers: [AuthController],
  exports: [AuthService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
```

**Key Components Explained:**

```typescript
PassportModule.register({ defaultStrategy: 'jwt' }),
```
Registers Passport with JWT as the default strategy. When you use `@UseGuards(AuthGuard())` without specifying a strategy, it uses JWT.

```typescript
JwtModule.registerAsync({
  useFactory: (configService: ConfigService) => ({
    secret: configService.get('JWT_SECRET', 'your-secret-key'),
    signOptions: {
      expiresIn: configService.get('JWT_EXPIRES_IN', '7d'),
    },
  }),
}),
```
Configures the JWT module:
- `secret` - The key used to sign tokens (KEEP THIS SECRET!)
- `expiresIn: '7d'` - Access tokens expire in 7 days

```typescript
exports: [AuthService, JwtAuthGuard, RolesGuard],
```
Makes these available to other modules that import AuthModule.

---

### apps/api/src/auth/auth.service.ts - Business Logic

The AuthService contains all authentication business logic. Services are where you put code that multiple controllers/resolvers might need.

```typescript
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AuthPayload } from './dto/auth-payload.output';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await this.usersService.validatePassword(user, password))) {
      return user;
    }
    return null;
  }

  async login(loginInput: LoginInput): Promise<AuthPayload> {
    const user = await this.validateUser(loginInput.email, loginInput.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.generateTokens(user);
  }

  async register(registerInput: RegisterInput): Promise<AuthPayload> {
    const user = await this.usersService.create(registerInput);
    return this.generateTokens(user);
  }

  async validateGoogleUser(profile: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  }): Promise<User> {
    // Check if user exists by Google ID
    let user = await this.usersService.findByGoogleId(profile.googleId);
    if (user) {
      return user;
    }

    // Check if user exists by email
    user = await this.usersService.findByEmail(profile.email);
    if (user) {
      // Link Google account to existing user
      return this.usersService.update(user.id, { googleId: profile.googleId } as any);
    }

    // Create new user
    return this.usersService.createGoogleUser(profile);
  }

  async googleLogin(user: User): Promise<AuthPayload> {
    return this.generateTokens(user);
  }

  async refreshToken(refreshToken: string): Promise<AuthPayload> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      const user = await this.usersService.findOne(payload.sub);
      return this.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateTokens(user: User): AuthPayload {
    const payload = { sub: user.id, email: user.email, role: user.role };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '30d'),
    });

    return {
      accessToken,
      refreshToken,
      user,
    };
  }

  async validateToken(token: string): Promise<User | null> {
    try {
      const payload = this.jwtService.verify(token);
      return this.usersService.findOne(payload.sub);
    } catch {
      return null;
    }
  }
}
```

**Method-by-Method Explanation:**

```typescript
@Injectable()
export class AuthService {
```
`@Injectable()` marks this class as a provider that can be injected into other classes.

```typescript
constructor(
  private readonly usersService: UsersService,
  private readonly jwtService: JwtService,
  private readonly configService: ConfigService,
) {}
```
NestJS automatically injects these dependencies:
- `UsersService` - For user database operations
- `JwtService` - For creating/verifying JWTs
- `ConfigService` - For environment variables

**validateUser Method:**
```typescript
async validateUser(email: string, password: string): Promise<User | null> {
  const user = await this.usersService.findByEmail(email);
  if (user && (await this.usersService.validatePassword(user, password))) {
    return user;
  }
  return null;
}
```
- Finds user by email
- Validates password against hashed password in database
- Returns user if valid, null if not
- Used by LocalStrategy (email/password login)

**login Method:**
```typescript
async login(loginInput: LoginInput): Promise<AuthPayload> {
  const user = await this.validateUser(loginInput.email, loginInput.password);
  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }
  return this.generateTokens(user);
}
```
- Validates credentials
- Throws 401 Unauthorized if invalid
- Generates and returns JWT tokens if valid

**generateTokens Method:**
```typescript
private generateTokens(user: User): AuthPayload {
  const payload = { sub: user.id, email: user.email, role: user.role };

  const accessToken = this.jwtService.sign(payload);
  const refreshToken = this.jwtService.sign(payload, {
    secret: this.configService.get('JWT_REFRESH_SECRET'),
    expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '30d'),
  });

  return {
    accessToken,
    refreshToken,
    user,
  };
}
```
**Why Two Tokens?**
- **Access Token** - Short-lived (7 days), used for API requests
- **Refresh Token** - Long-lived (30 days), used to get new access tokens

This is more secure because:
1. If access token is stolen, it expires quickly
2. Refresh tokens can be revoked server-side
3. Access tokens don't need database lookups (faster)

**JWT Payload:**
```typescript
const payload = { sub: user.id, email: user.email, role: user.role };
```
- `sub` - "Subject" (standard JWT claim for user ID)
- `email` - User's email
- `role` - User's role (for authorization checks)

---

### apps/api/src/auth/auth.resolver.ts - GraphQL Handlers

A Resolver is like a Controller but for GraphQL. Each method handles a specific GraphQL query or mutation.

```typescript
import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AuthPayload } from './dto/auth-payload.output';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthPayload)
  login(@Args('input') loginInput: LoginInput) {
    return this.authService.login(loginInput);
  }

  @Mutation(() => AuthPayload)
  register(@Args('input') registerInput: RegisterInput) {
    return this.authService.register(registerInput);
  }

  @Mutation(() => AuthPayload)
  refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }

  @Query(() => User)
  @UseGuards(JwtAuthGuard)
  currentUser(@CurrentUser() user: User) {
    return user;
  }
}
```

**Understanding Resolver Decorators:**

```typescript
@Resolver()
export class AuthResolver {
```
`@Resolver()` marks this class as a GraphQL resolver. You can optionally specify a type: `@Resolver(() => User)` for field resolvers.

```typescript
@Mutation(() => AuthPayload)
login(@Args('input') loginInput: LoginInput) {
```
- `@Mutation(() => AuthPayload)` - This is a GraphQL mutation that returns `AuthPayload`
- `@Args('input')` - Gets the `input` argument from the GraphQL request
- The method name `login` becomes the mutation name in the schema

**This generates GraphQL schema:**
```graphql
type Mutation {
  login(input: LoginInput!): AuthPayload!
  register(input: RegisterInput!): AuthPayload!
  refreshToken(refreshToken: String!): AuthPayload!
}

type Query {
  currentUser: User!
}
```

**Understanding @UseGuards:**

```typescript
@Query(() => User)
@UseGuards(JwtAuthGuard)
currentUser(@CurrentUser() user: User) {
  return user;
}
```

`@UseGuards(JwtAuthGuard)` applies authentication:
1. Request comes in with JWT in Authorization header
2. `JwtAuthGuard` validates the token
3. If valid, extracts user from token and attaches to request
4. If invalid, throws 401 Unauthorized (request never reaches resolver)

**Understanding @CurrentUser:**

```typescript
@CurrentUser() user: User
```
`@CurrentUser()` is a custom decorator (we'll see its implementation) that extracts the authenticated user from the request context. The guard must run first to attach the user.

### apps/api/src/auth/auth.controller.ts

```typescript
import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleAuth() {
    // Guard handles redirect to Google
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleAuthCallback(@Req() req: any, @Res() res: Response) {
    const { accessToken, refreshToken } = await this.authService.googleLogin(req.user);
    const frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:3000');

    // Redirect to frontend with tokens
    res.redirect(
      `${frontendUrl}/auth/callback?accessToken=${accessToken}&refreshToken=${refreshToken}`,
    );
  }
}
```

### apps/api/src/auth/strategies/jwt.strategy.ts

```typescript
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET', 'your-secret-key'),
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.usersService.findOne(payload.sub);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
}
```

### apps/api/src/auth/strategies/local.strategy.ts

```typescript
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'email',
    });
  }

  async validate(email: string, password: string): Promise<any> {
    const user = await this.authService.validateUser(email, password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return user;
  }
}
```

### apps/api/src/auth/strategies/google.strategy.ts

```typescript
import { Injectable, Optional } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback, Profile } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private readonly configService: ConfigService,
    @Optional() private readonly authService: AuthService,
  ) {
    const clientID = configService.get('GOOGLE_CLIENT_ID');
    // Use placeholder values if Google OAuth is not configured
    // This prevents the strategy from failing at startup
    super({
      clientID: clientID || 'not-configured',
      clientSecret: configService.get('GOOGLE_CLIENT_SECRET') || 'not-configured',
      callbackURL: configService.get(
        'GOOGLE_CALLBACK_URL',
        'http://localhost:4000/auth/google/callback',
      ),
      scope: ['email', 'profile'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): Promise<any> {
    const { id, name, emails, photos } = profile;

    const user = await this.authService.validateGoogleUser({
      googleId: id,
      email: emails?.[0]?.value || '',
      firstName: name?.givenName || '',
      lastName: name?.familyName || '',
      avatar: photos?.[0]?.value,
    });

    done(null, user);
  }
}
```

---

### Understanding Guards - Route Protection

Guards are NestJS's way of protecting routes. They run BEFORE your resolver/controller and can block access.

**The Flow:**
```
Request → Guard.canActivate() → if true → Handler → Response
                              → if false → 401/403 Error
```

**Guard Types in Our App:**
1. `JwtAuthGuard` - Validates JWT tokens (authentication)
2. `LocalAuthGuard` - Validates email/password (login)
3. `GoogleAuthGuard` - Handles Google OAuth flow
4. `RolesGuard` - Checks user roles (authorization)

### apps/api/src/auth/guards/jwt-auth.guard.ts

```typescript
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const gqlReq = ctx.getContext().req;
    
    // If it's a GraphQL context, return the request from there
    if (gqlReq) {
      return gqlReq;
    }
    
    // Otherwise, it's a REST context
    return context.switchToHttp().getRequest();
  }
}
```

**How JwtAuthGuard Works:**

1. `AuthGuard('jwt')` - Uses the 'jwt' Passport strategy
2. `getRequest()` - Tells Passport where to find the request (different for REST vs GraphQL)
3. Passport reads Authorization header, extracts JWT, validates signature
4. If valid, attaches `user` to request object
5. If invalid, throws UnauthorizedException

**Usage:**
```typescript
@UseGuards(JwtAuthGuard)
@Query(() => User)
currentUser(@CurrentUser() user: User) {
  return user; // Only reaches here if JWT is valid
}
```

### apps/api/src/auth/guards/local-auth.guard.ts

```typescript
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}
```

Uses LocalStrategy to validate email/password. Used for login endpoints.

### apps/api/src/auth/guards/google-auth.guard.ts

```typescript
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') {}
```

Triggers Google OAuth redirect and handles callback.

---

### apps/api/src/auth/guards/roles.guard.ts - Authorization

Authentication = "Who are you?" (handled by JwtAuthGuard)
Authorization = "What can you do?" (handled by RolesGuard)

```typescript
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { UserRole } from '../../users/user.entity';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    // Handle both REST and GraphQL contexts
    let user;
    const contextType = context.getType();
    
    if (contextType === 'http') {
      const request = context.switchToHttp().getRequest();
      user = request.user;
    } else {
      const ctx = GqlExecutionContext.create(context);
      user = ctx.getContext().req?.user;
    }

    if (!user) {
      return false;
    }

    // SUPER_ADMIN has access to everything
    if (user.role === UserRole.SUPER_ADMIN) {
      return true;
    }

    return requiredRoles.some((role) => user.role === role);
  }
}
```

---

### Understanding Custom Decorators

Decorators in TypeScript are functions that modify classes, methods, or parameters. NestJS uses them extensively.

### apps/api/src/auth/decorators/current-user.decorator.ts

This decorator extracts the authenticated user from the request, so you don't have to write the same code in every resolver.

```typescript
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    const ctx = GqlExecutionContext.create(context);
    const gqlReq = ctx.getContext().req;
    
    // If it's a GraphQL context
    if (gqlReq) {
      return gqlReq.user;
    }
    
    // Otherwise, it's a REST context
    return context.switchToHttp().getRequest().user;
  },
);
```

**How It Works:**

`createParamDecorator` creates a parameter decorator. The function receives:
- `data` - Any data passed to the decorator (unused here)
- `context` - The execution context (request info)

**Usage:**
```typescript
// Without decorator (verbose)
@Query(() => User)
@UseGuards(JwtAuthGuard)
async currentUser(@Context() ctx: any) {
  const request = ctx.req;
  return request.user;
}

// With decorator (clean)
@Query(() => User)
@UseGuards(JwtAuthGuard)
async currentUser(@CurrentUser() user: User) {
  return user;
}
```

---

### apps/api/src/auth/decorators/roles.decorator.ts

This decorator marks routes with required roles. RolesGuard reads this metadata to decide access.

```typescript
import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/user.entity';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
```

**How It Works:**

`SetMetadata` attaches metadata to a class or method. The `Reflector` (used by RolesGuard) can read this metadata.

**Usage:**
```typescript
@Mutation(() => Boolean)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)  // Only SUPER_ADMIN can access
deleteUser(@Args('id') id: string) {
  return this.usersService.delete(id);
}

@Mutation(() => Club)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CLUB_LEADER, UserRole.INSTITUTION_ADMIN)  // Multiple roles
createClub(@Args('input') input: CreateClubInput) {
  return this.clubsService.create(input);
}
```

**The Complete Flow:**
1. Request arrives with JWT
2. JwtAuthGuard validates token, attaches user to request
3. RolesGuard uses Reflector to read `@Roles()` metadata
4. Compares user's role against required roles
5. Allows or denies access

---

### Understanding DTOs (Data Transfer Objects)

DTOs define the shape of data coming INTO your API. They serve two purposes:
1. **GraphQL Input Types** - Define what fields the client can send
2. **Validation** - Ensure data is valid before processing

### apps/api/src/auth/dto/login.input.ts

```typescript
import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty } from 'class-validator';

@InputType()
export class LoginInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsNotEmpty()
  password: string;
}
```

**Understanding the Decorators:**

```typescript
@InputType()
```
GraphQL: "This is an input type" (for mutations). Different from `@ObjectType()` which is for outputs.

```typescript
@Field()
@IsEmail()
email: string;
```
- `@Field()` - GraphQL: "This field exists on the input"
- `@IsEmail()` - Validation: "Must be valid email format"

```typescript
@Field()
@IsNotEmpty()
password: string;
```
- `@IsNotEmpty()` - Validation: "Cannot be empty string or missing"

**How Validation Works:**

1. Client sends GraphQL mutation:
```graphql
mutation {
  login(input: { email: "not-an-email", password: "" }) {
    accessToken
  }
}
```

2. ValidationPipe (configured in main.ts) runs class-validator decorators
3. Validation fails, returns error BEFORE reaching your code:
```json
{
  "errors": [
    { "message": "email must be an email" },
    { "message": "password should not be empty" }
  ]
}
```

**Common Validators from class-validator:**

| Decorator | Purpose |
|-----------|---------|
| `@IsEmail()` | Valid email format |
| `@IsNotEmpty()` | Not empty string |
| `@MinLength(n)` | At least n characters |
| `@MaxLength(n)` | At most n characters |
| `@IsString()` | Must be string |
| `@IsNumber()` | Must be number |
| `@IsEnum(EnumType)` | Must be enum value |
| `@IsOptional()` | Field is optional |
| `@IsUUID()` | Valid UUID format |
| `@IsDate()` | Valid date |
| `@IsArray()` | Must be array |
| `@ValidateNested()` | Validate nested objects |

### apps/api/src/auth/dto/register.input.ts

```typescript
import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsNotEmpty()
  firstName: string;

  @Field()
  @IsNotEmpty()
  lastName: string;

  @Field()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @Field({ nullable: true })
  @IsOptional()
  avatar?: string;
}
```

### apps/api/src/auth/dto/auth-payload.output.ts

```typescript
import { ObjectType, Field } from '@nestjs/graphql';
import { User } from '../../users/user.entity';

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() => User)
  user: User;
}
```

---

## 20.4 Users Module - TypeORM Entities and Relations

The User entity is central to the application. It demonstrates how to create database tables with TypeORM while also exposing data through GraphQL.

### Understanding Entity Files

An entity file serves TWO purposes:
1. **TypeORM** - Defines the database table structure
2. **GraphQL** - Defines the GraphQL type (via NestJS GraphQL decorators)

### apps/api/src/users/user.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { ClubMember } from '../clubs/club-member.entity';
import { Message } from '../messages/message.entity';
import { Announcement } from '../announcements/announcement.entity';
import { Event } from '../events/event.entity';
import { InstitutionMember } from '../institutions/institution-member.entity';

export enum UserRole {
  STUDENT = 'STUDENT',
  CLUB_LEADER = 'CLUB_LEADER',
  INSTITUTION_ADMIN = 'INSTITUTION_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

registerEnumType(UserRole, {
  name: 'UserRole',
  description: 'User role in the system',
});

@ObjectType()
@Entity('users')
export class User {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  email: string;

  @Field()
  @Column()
  firstName: string;

  @Field()
  @Column()
  lastName: string;

  @Column({ select: false })
  passwordHash: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  avatar?: string;

  @Field(() => UserRole)
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: UserRole;

  @Field({ nullable: true })
  @Column({ nullable: true })
  googleId?: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => ClubMember, (member) => member.user)
  clubMemberships: ClubMember[];

  @OneToMany(() => InstitutionMember, (member) => member.user)
  institutionMemberships: InstitutionMember[];

  @OneToMany(() => Message, (message) => message.sender)
  messages: Message[];

  @OneToMany(() => Announcement, (announcement) => announcement.author)
  announcements: Announcement[];

  @OneToMany(() => Event, (event) => event.createdBy)
  createdEvents: Event[];

  @ManyToMany(() => Event, (event) => event.attendees)
  attendingEvents: Event[];

  // Computed field
  @Field()
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
```

**Understanding Each Decorator:**

### Class-Level Decorators

```typescript
@ObjectType()
@Entity('users')
export class User {
```
- `@ObjectType()` - GraphQL: "This class is a GraphQL type"
- `@Entity('users')` - TypeORM: "This class maps to the 'users' table"

### Field Decorators

```typescript
@Field(() => ID)
@PrimaryGeneratedColumn('uuid')
id: string;
```
- `@Field(() => ID)` - GraphQL: "Expose this field as type ID"
- `@PrimaryGeneratedColumn('uuid')` - TypeORM: "This is the primary key, auto-generate UUIDs"

```typescript
@Field()
@Column({ unique: true })
email: string;
```
- `@Field()` - GraphQL: "Expose this field" (type inferred from TypeScript)
- `@Column({ unique: true })` - TypeORM: "This is a column with unique constraint"

### Security: Hiding Sensitive Fields

```typescript
@Column({ select: false })
passwordHash: string;
```
Notice there's NO `@Field()` decorator:
- **Not exposed in GraphQL** - Client can never query `passwordHash`
- `select: false` - TypeORM won't include this field by default (must explicitly request)

### Nullable Fields

```typescript
@Field(() => String, { nullable: true })
@Column({ nullable: true })
avatar?: string;
```
- `nullable: true` in GraphQL - Field can be null
- `nullable: true` in TypeORM - Column can be NULL in database
- `?:` in TypeScript - Property is optional

### Enum Columns

```typescript
export enum UserRole {
  STUDENT = 'STUDENT',
  CLUB_LEADER = 'CLUB_LEADER',
  INSTITUTION_ADMIN = 'INSTITUTION_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

registerEnumType(UserRole, {
  name: 'UserRole',
  description: 'User role in the system',
});

@Field(() => UserRole)
@Column({
  type: 'enum',
  enum: UserRole,
  default: UserRole.STUDENT,
})
role: UserRole;
```
- `registerEnumType` - Registers the TypeScript enum with GraphQL
- `type: 'enum'` - MySQL native ENUM type
- `default: UserRole.STUDENT` - Default value for new users

### Automatic Timestamps

```typescript
@Field()
@CreateDateColumn()
createdAt: Date;

@Field()
@UpdateDateColumn()
updatedAt: Date;
```
- `@CreateDateColumn()` - Auto-sets to current timestamp on INSERT
- `@UpdateDateColumn()` - Auto-updates to current timestamp on UPDATE

### Understanding Relations

```typescript
@OneToMany(() => ClubMember, (member) => member.user)
clubMemberships: ClubMember[];
```

**TypeORM Relations:**

- `@OneToMany` - User has MANY ClubMemberships
- `@ManyToOne` - ClubMember belongs to ONE User
- `@ManyToMany` - Users can attend MANY Events, Events have MANY attendees
- `@OneToOne` - Not used here, but for 1:1 relationships

**The arrow function syntax:**
```typescript
@OneToMany(() => ClubMember, (member) => member.user)
```
- `() => ClubMember` - Returns the related entity class
- `(member) => member.user` - Points back to this entity

**Why arrow functions?** TypeScript loads classes at compile time. If ClubMember imports User and User imports ClubMember, you get a circular dependency. Arrow functions defer the resolution.

### Computed/Virtual Fields

```typescript
@Field()
get fullName(): string {
  return `${this.firstName} ${this.lastName}`;
}
```
- `@Field()` - Exposes in GraphQL
- `get` - TypeScript getter (not stored in database)
- Computed on-the-fly when queried

### apps/api/src/users/users.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { UsersResolver } from './users.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
})
export class UsersModule {}
```

### apps/api/src/users/users.service.ts

```typescript
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      relations: ['clubMemberships', 'clubMemberships.club'],
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['clubMemberships', 'clubMemberships.club'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      select: ['id', 'email', 'firstName', 'lastName', 'passwordHash', 'role', 'avatar'],
    });
  }

  async findByGoogleId(googleId: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { googleId },
    });
  }

  async create(createUserInput: CreateUserInput): Promise<User> {
    const existingUser = await this.findByEmail(createUserInput.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(createUserInput.password, 10);

    const user = this.userRepository.create({
      ...createUserInput,
      passwordHash,
    });

    return this.userRepository.save(user);
  }

  async createGoogleUser(profile: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  }): Promise<User> {
    const user = this.userRepository.create({
      ...profile,
      passwordHash: '', // No password for Google users
    });
    return this.userRepository.save(user);
  }

  async update(id: string, updateUserInput: UpdateUserInput): Promise<User> {
    const user = await this.findOne(id);

    if (updateUserInput.password) {
      updateUserInput.password = await bcrypt.hash(updateUserInput.password, 10);
    }

    Object.assign(user, updateUserInput);
    return this.userRepository.save(user);
  }

  async remove(id: string): Promise<boolean> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
    return true;
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }
}
```

### apps/api/src/users/users.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { UpdateUserInput } from './dto/update-user.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  @UseGuards(JwtAuthGuard)
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.usersService.findOne(id);
  }

  @Query(() => User, { name: 'me' })
  @UseGuards(JwtAuthGuard)
  me(@CurrentUser() user: User) {
    return this.usersService.findOne(user.id);
  }

  @Mutation(() => User)
  @UseGuards(JwtAuthGuard)
  updateUser(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateUserInput: UpdateUserInput,
  ) {
    return this.usersService.update(id, updateUserInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeUser(@Args('id', { type: () => ID }) id: string) {
    return this.usersService.remove(id);
  }
}
```

### apps/api/src/users/dto/create-user.input.ts

```typescript
import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

@InputType()
export class CreateUserInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsNotEmpty()
  firstName: string;

  @Field()
  @IsNotEmpty()
  lastName: string;

  @Field()
  @MinLength(8)
  password: string;

  @Field({ nullable: true })
  @IsOptional()
  avatar?: string;
}
```

### apps/api/src/users/dto/update-user.input.ts

```typescript
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateUserInput } from './create-user.input';

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field({ nullable: true })
  avatar?: string;

  @Field({ nullable: true })
  password?: string;
}
```

## 20.4 Clubs Module

### apps/api/src/clubs/club.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { ClubMember } from './club-member.entity';
import { Announcement } from '../announcements/announcement.entity';
import { Event } from '../events/event.entity';
import { ChatRoom } from '../messages/chat-room.entity';
import { Institution } from '../institutions/institution.entity';
import { ClubMedia } from './club-media.entity';

export enum ClubCategory {
  ACADEMIC = 'ACADEMIC',
  ARTS = 'ARTS',
  SPORTS = 'SPORTS',
  TECHNOLOGY = 'TECHNOLOGY',
  COMMUNITY = 'COMMUNITY',
  OTHER = 'OTHER',
}

registerEnumType(ClubCategory, {
  name: 'ClubCategory',
  description: 'Category of the club',
});

@ObjectType()
@Entity('clubs')
export class Club {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  name: string;

  @Field()
  @Column('text')
  description: string;

  @Field()
  @Column()
  image: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  logo?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  meetingTime?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  meetingLocation?: string;

  @Field(() => ClubCategory)
  @Column({
    type: 'enum',
    enum: ClubCategory,
    default: ClubCategory.OTHER,
  })
  category: ClubCategory;

  @Field()
  @Column({ default: true })
  isActive: boolean;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @Field(() => Institution, { nullable: true })
  @ManyToOne(() => Institution, (institution) => institution.clubs, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'institutionId' })
  institution?: Institution;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  institutionId?: string;

  @Field(() => [ClubMember])
  @OneToMany(() => ClubMember, (member) => member.club, { cascade: true })
  members: ClubMember[];

  @Field(() => [ClubMedia])
  @OneToMany(() => ClubMedia, (media) => media.club, { cascade: true })
  media: ClubMedia[];

  @Field(() => [Announcement])
  @OneToMany(() => Announcement, (announcement) => announcement.club)
  announcements: Announcement[];

  @Field(() => [Event])
  @OneToMany(() => Event, (event) => event.club)
  events: Event[];

  @OneToOne(() => ChatRoom, (chatRoom) => chatRoom.club)
  @JoinColumn()
  chatRoom: ChatRoom;

  // Computed field
  @Field(() => Number)
  get memberCount(): number {
    return this.members?.length || 0;
  }
}
```

### apps/api/src/clubs/club-member.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { Club } from './club.entity';
import { MembershipStatus } from '../institutions/institution-member.entity';

export enum ClubMemberRole {
  MEMBER = 'MEMBER',
  OFFICER = 'OFFICER',
  PRESIDENT = 'PRESIDENT',
}

registerEnumType(ClubMemberRole, {
  name: 'ClubMemberRole',
  description: 'Role of the member in the club',
});

@ObjectType()
@Entity('club_members')
@Unique(['user', 'club'])
export class ClubMember {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ClubMemberRole)
  @Column({
    type: 'enum',
    enum: ClubMemberRole,
    default: ClubMemberRole.MEMBER,
  })
  role: ClubMemberRole;

  @Field(() => MembershipStatus)
  @Column({
    type: 'enum',
    enum: MembershipStatus,
    default: MembershipStatus.PENDING,
  })
  status: MembershipStatus;

  @Field()
  @CreateDateColumn()
  requestedAt: Date;

  @Field(() => Date, { nullable: true })
  @Column({ nullable: true })
  approvedAt?: Date;

  // Legacy field - keeping for backward compatibility
  @Field()
  get joinedAt(): Date {
    return this.approvedAt || this.requestedAt;
  }

  // Relations
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.clubMemberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;
}
```

### apps/api/src/clubs/club-media.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Club } from './club.entity';
import { User } from '../users/user.entity';

export enum ClubMediaType {
  LOGO = 'LOGO',
  COVER = 'COVER',
  GALLERY = 'GALLERY',
}

registerEnumType(ClubMediaType, {
  name: 'ClubMediaType',
  description: 'Type of club media',
});

@ObjectType()
@Entity('club_media')
export class ClubMedia {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  url: string;

  @Field(() => ClubMediaType)
  @Column({
    type: 'enum',
    enum: ClubMediaType,
    default: ClubMediaType.GALLERY,
  })
  type: ClubMediaType;

  @Field()
  @Column({ default: false })
  isPrimary: boolean;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  caption?: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.media, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;

  @Field(() => User, { nullable: true })
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'uploadedById' })
  uploadedBy?: User;

  @Column({ nullable: true })
  uploadedById?: string;
}
```

### apps/api/src/clubs/clubs.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Club } from './club.entity';
import { ClubMember } from './club-member.entity';
import { ClubMedia } from './club-media.entity';
import { ClubsService } from './clubs.service';
import { ClubsResolver } from './clubs.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Club, ClubMember, ClubMedia])],
  providers: [ClubsService, ClubsResolver],
  exports: [ClubsService],
})
export class ClubsModule {}
```

### apps/api/src/clubs/clubs.service.ts

```typescript
import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club, ClubCategory } from './club.entity';
import { ClubMember, ClubMemberRole } from './club-member.entity';
import { ClubMedia, ClubMediaType } from './club-media.entity';
import { MembershipStatus } from '../institutions/institution-member.entity';
import { CreateClubInput } from './dto/create-club.input';
import { UpdateClubInput } from './dto/update-club.input';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private readonly clubRepository: Repository<Club>,
    @InjectRepository(ClubMember)
    private readonly clubMemberRepository: Repository<ClubMember>,
    @InjectRepository(ClubMedia)
    private readonly clubMediaRepository: Repository<ClubMedia>,
  ) {}

  async findAll(category?: ClubCategory, institutionId?: string): Promise<Club[]> {
    const query = this.clubRepository
      .createQueryBuilder('club')
      .leftJoinAndSelect('club.members', 'members', 'members.status = :approved', { approved: MembershipStatus.APPROVED })
      .leftJoinAndSelect('members.user', 'user')
      .leftJoinAndSelect('club.institution', 'institution')
      .where('club.isActive = :isActive', { isActive: true });

    if (category) {
      query.andWhere('club.category = :category', { category });
    }

    if (institutionId) {
      query.andWhere('club.institutionId = :institutionId', { institutionId });
    }

    return query.orderBy('club.name', 'ASC').getMany();
  }

  async findOne(id: string): Promise<Club> {
    const club = await this.clubRepository.findOne({
      where: { id },
      relations: ['members', 'members.user', 'announcements', 'events', 'institution', 'media'],
    });
    if (!club) {
      throw new NotFoundException(`Club with ID ${id} not found`);
    }
    return club;
  }

  async findByName(name: string): Promise<Club | null> {
    return this.clubRepository.findOne({ where: { name } });
  }

  async search(query: string, institutionId?: string): Promise<Club[]> {
    const qb = this.clubRepository
      .createQueryBuilder('club')
      .leftJoinAndSelect('club.members', 'members', 'members.status = :approved', { approved: MembershipStatus.APPROVED })
      .leftJoinAndSelect('club.institution', 'institution')
      .where('club.isActive = :isActive', { isActive: true })
      .andWhere('(club.name LIKE :query OR club.description LIKE :query)', {
        query: `%${query}%`,
      });

    if (institutionId) {
      qb.andWhere('club.institutionId = :institutionId', { institutionId });
    }

    return qb.orderBy('club.name', 'ASC').getMany();
  }

  async create(createClubInput: CreateClubInput, creatorId: string): Promise<Club> {
    const existingClub = await this.findByName(createClubInput.name);
    if (existingClub) {
      throw new ConflictException('Club with this name already exists');
    }

    const club = this.clubRepository.create(createClubInput);
    const savedClub = await this.clubRepository.save(club);

    // Add creator as president with auto-approved status
    await this.addMember(savedClub.id, creatorId, ClubMemberRole.PRESIDENT, true);

    return this.findOne(savedClub.id);
  }

  async update(id: string, updateClubInput: UpdateClubInput, userId: string): Promise<Club> {
    const club = await this.findOne(id);
    
    // Check if user has permission to update (must be president or officer)
    await this.checkLeaderPermission(id, userId);
    
    Object.assign(club, updateClubInput);
    return this.clubRepository.save(club);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    // Only president can delete
    const memberRole = await this.getMemberRole(id, userId);
    if (memberRole !== ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Only the club president can delete the club');
    }
    
    const club = await this.findOne(id);
    await this.clubRepository.remove(club);
    return true;
  }

  // Membership Management
  async requestToJoin(clubId: string, userId: string): Promise<ClubMember> {
    const existingMember = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });
    
    if (existingMember) {
      if (existingMember.status === MembershipStatus.APPROVED) {
        throw new ConflictException('You are already a member of this club');
      }
      if (existingMember.status === MembershipStatus.PENDING) {
        throw new ConflictException('You already have a pending request to join this club');
      }
      // If rejected, allow them to request again
      existingMember.status = MembershipStatus.PENDING;
      existingMember.requestedAt = new Date();
      return this.clubMemberRepository.save(existingMember);
    }

    const member = this.clubMemberRepository.create({
      clubId,
      userId,
      role: ClubMemberRole.MEMBER,
      status: MembershipStatus.PENDING,
    });
    return this.clubMemberRepository.save(member);
  }

  async addMember(
    clubId: string,
    userId: string,
    role: ClubMemberRole = ClubMemberRole.MEMBER,
    autoApprove: boolean = false,
  ): Promise<ClubMember> {
    const existingMember = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });
    if (existingMember) {
      throw new ConflictException('User is already a member of this club');
    }

    const member = this.clubMemberRepository.create({
      clubId,
      userId,
      role,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.clubMemberRepository.save(member);
  }

  async approveMember(clubId: string, targetUserId: string, adminUserId: string): Promise<ClubMember> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const membership = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    if (membership.status === MembershipStatus.APPROVED) {
      throw new ConflictException('User is already approved');
    }

    membership.status = MembershipStatus.APPROVED;
    membership.approvedAt = new Date();
    return this.clubMemberRepository.save(membership);
  }

  async rejectMember(clubId: string, targetUserId: string, adminUserId: string): Promise<ClubMember> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const membership = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    membership.status = MembershipStatus.REJECTED;
    return this.clubMemberRepository.save(membership);
  }

  async removeMember(clubId: string, targetUserId: string, adminUserId: string): Promise<boolean> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
    });
    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    // Cannot remove the president
    if (member.role === ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Cannot remove the club president');
    }

    await this.clubMemberRepository.remove(member);
    return true;
  }

  async leaveClub(clubId: string, userId: string): Promise<boolean> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });
    if (!member) {
      throw new NotFoundException('You are not a member of this club');
    }

    // President cannot leave - must transfer presidency first
    if (member.role === ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('President cannot leave. Transfer presidency first.');
    }

    await this.clubMemberRepository.remove(member);
    return true;
  }

  async updateMemberRole(
    clubId: string,
    targetUserId: string,
    role: ClubMemberRole,
    adminUserId: string,
  ): Promise<ClubMember> {
    // Only president can change roles
    const adminRole = await this.getMemberRole(clubId, adminUserId);
    if (adminRole !== ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Only the president can change member roles');
    }

    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });
    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    // Handle transferring presidency
    if (role === ClubMemberRole.PRESIDENT && member.role !== ClubMemberRole.PRESIDENT) {
      // Demote current president to officer
      const currentPresident = await this.clubMemberRepository.findOne({
        where: { clubId, role: ClubMemberRole.PRESIDENT },
      });
      if (currentPresident) {
        currentPresident.role = ClubMemberRole.OFFICER;
        await this.clubMemberRepository.save(currentPresident);
      }
    }

    member.role = role;
    return this.clubMemberRepository.save(member);
  }

  async getPendingRequests(clubId: string, adminUserId: string): Promise<ClubMember[]> {
    await this.checkLeaderPermission(clubId, adminUserId);

    return this.clubMemberRepository.find({
      where: { clubId, status: MembershipStatus.PENDING },
      relations: ['user'],
      order: { requestedAt: 'ASC' },
    });
  }

  // Media Management
  async addMedia(
    clubId: string,
    url: string,
    type: ClubMediaType,
    userId: string,
    caption?: string,
  ): Promise<ClubMedia> {
    await this.checkLeaderPermission(clubId, userId);

    // If adding a logo or cover, unset any existing primary
    if (type === ClubMediaType.LOGO || type === ClubMediaType.COVER) {
      await this.clubMediaRepository.update(
        { clubId, type, isPrimary: true },
        { isPrimary: false },
      );
    }

    const media = this.clubMediaRepository.create({
      clubId,
      url,
      type,
      caption,
      uploadedById: userId,
      isPrimary: type !== ClubMediaType.GALLERY,
    });
    return this.clubMediaRepository.save(media);
  }

  async removeMedia(mediaId: string, userId: string): Promise<boolean> {
    const media = await this.clubMediaRepository.findOne({
      where: { id: mediaId },
      relations: ['club'],
    });
    if (!media) {
      throw new NotFoundException('Media not found');
    }

    await this.checkLeaderPermission(media.clubId, userId);
    await this.clubMediaRepository.remove(media);
    return true;
  }

  // Helper methods
  async isMember(clubId: string, userId: string): Promise<boolean> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId, status: MembershipStatus.APPROVED },
    });
    return !!member;
  }

  async getMemberRole(clubId: string, userId: string): Promise<ClubMemberRole | null> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId, status: MembershipStatus.APPROVED },
    });
    return member?.role || null;
  }

  async isLeader(clubId: string, userId: string): Promise<boolean> {
    const role = await this.getMemberRole(clubId, userId);
    return role === ClubMemberRole.PRESIDENT || role === ClubMemberRole.OFFICER;
  }

  private async checkLeaderPermission(clubId: string, userId: string): Promise<void> {
    const isLeader = await this.isLeader(clubId, userId);
    if (!isLeader) {
      throw new ForbiddenException('You do not have permission to perform this action');
    }
  }
}
```

### apps/api/src/clubs/clubs.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Club, ClubCategory } from './club.entity';
import { ClubMember, ClubMemberRole } from './club-member.entity';
import { ClubMedia, ClubMediaType } from './club-media.entity';
import { ClubsService } from './clubs.service';
import { CreateClubInput } from './dto/create-club.input';
import { UpdateClubInput } from './dto/update-club.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Club)
export class ClubsResolver {
  constructor(private readonly clubsService: ClubsService) {}

  @Query(() => [Club], { name: 'clubs' })
  findAll(
    @Args('category', { type: () => ClubCategory, nullable: true }) category?: ClubCategory,
    @Args('institutionId', { type: () => ID, nullable: true }) institutionId?: string,
  ) {
    return this.clubsService.findAll(category, institutionId);
  }

  @Query(() => Club, { name: 'club' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.clubsService.findOne(id);
  }

  @Query(() => [Club], { name: 'searchClubs' })
  search(
    @Args('query') query: string,
    @Args('institutionId', { type: () => ID, nullable: true }) institutionId?: string,
  ) {
    return this.clubsService.search(query, institutionId);
  }

  @Query(() => [ClubMember])
  @UseGuards(JwtAuthGuard)
  pendingClubRequests(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.getPendingRequests(clubId, user.id);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  createClub(
    @Args('input') createClubInput: CreateClubInput,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.create(createClubInput, user.id);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  updateClub(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateClubInput: UpdateClubInput,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.update(id, updateClubInput, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClub(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.remove(id, user.id);
  }

  // Membership mutations
  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  requestToJoinClub(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.requestToJoin(clubId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  approveClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.approveMember(clubId, userId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  rejectClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.rejectMember(clubId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.removeMember(clubId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  leaveClub(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.leaveClub(clubId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  updateClubMemberRole(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @Args('role', { type: () => ClubMemberRole }) role: ClubMemberRole,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.updateMemberRole(clubId, userId, role, user.id);
  }

  // Media mutations
  @Mutation(() => ClubMedia)
  @UseGuards(JwtAuthGuard)
  addClubMedia(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('url') url: string,
    @Args('type', { type: () => ClubMediaType }) type: ClubMediaType,
    @Args('caption', { nullable: true }) caption: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.addMedia(clubId, url, type, user.id, caption);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClubMedia(
    @Args('mediaId', { type: () => ID }) mediaId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.removeMedia(mediaId, user.id);
  }
}
```

### apps/api/src/clubs/dto/create-club.input.ts

```typescript
import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ClubCategory } from '../club.entity';

@InputType()
export class CreateClubInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field({ nullable: true })
  @IsOptional()
  image?: string;

  @Field({ nullable: true })
  @IsOptional()
  logo?: string;

  @Field({ nullable: true })
  @IsOptional()
  meetingTime?: string;

  @Field({ nullable: true })
  @IsOptional()
  meetingLocation?: string;

  @Field(() => ClubCategory, { nullable: true })
  @IsOptional()
  @IsEnum(ClubCategory)
  category?: ClubCategory;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsUUID()
  institutionId?: string;
}
```

### apps/api/src/clubs/dto/update-club.input.ts

```typescript
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateClubInput } from './create-club.input';

@InputType()
export class UpdateClubInput extends PartialType(CreateClubInput) {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  image?: string;

  @Field({ nullable: true })
  meetingTime?: string;

  @Field({ nullable: true })
  meetingLocation?: string;

  @Field({ nullable: true })
  isActive?: boolean;
}
```

## 20.5 Institutions Module

### apps/api/src/institutions/institution.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { InstitutionMember } from './institution-member.entity';
import { Club } from '../clubs/club.entity';

@ObjectType()
@Entity('institutions')
export class Institution {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  name: string;

  @Field()
  @Column({ unique: true })
  slug: string;

  @Field()
  @Column('text')
  description: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  logo?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  domain?: string;

  @Field()
  @Column({ default: true })
  isActive: boolean;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @Field(() => [InstitutionMember])
  @OneToMany(() => InstitutionMember, (member) => member.institution, { cascade: true })
  members: InstitutionMember[];

  @Field(() => [Club])
  @OneToMany(() => Club, (club) => club.institution)
  clubs: Club[];

  // Computed fields
  @Field(() => Number)
  get memberCount(): number {
    return this.members?.filter(m => m.status === 'APPROVED').length || 0;
  }

  @Field(() => Number)
  get clubCount(): number {
    return this.clubs?.length || 0;
  }
}
```

### apps/api/src/institutions/institution-member.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { Institution } from './institution.entity';

export enum InstitutionMemberRole {
  MEMBER = 'MEMBER',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
}

export enum MembershipStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

registerEnumType(InstitutionMemberRole, {
  name: 'InstitutionMemberRole',
  description: 'Role of the member in the institution',
});

registerEnumType(MembershipStatus, {
  name: 'MembershipStatus',
  description: 'Status of membership request',
});

@ObjectType()
@Entity('institution_members')
@Unique(['user', 'institution'])
export class InstitutionMember {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => InstitutionMemberRole)
  @Column({
    type: 'enum',
    enum: InstitutionMemberRole,
    default: InstitutionMemberRole.MEMBER,
  })
  role: InstitutionMemberRole;

  @Field(() => MembershipStatus)
  @Column({
    type: 'enum',
    enum: MembershipStatus,
    default: MembershipStatus.PENDING,
  })
  status: MembershipStatus;

  @Field()
  @CreateDateColumn()
  requestedAt: Date;

  @Field(() => Date, { nullable: true })
  @Column({ nullable: true })
  approvedAt?: Date;

  // Relations
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.institutionMemberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Field(() => Institution)
  @ManyToOne(() => Institution, (institution) => institution.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'institutionId' })
  institution: Institution;

  @Column()
  institutionId: string;
}
```

### apps/api/src/institutions/institutions.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Institution } from './institution.entity';
import { InstitutionMember } from './institution-member.entity';
import { InstitutionsService } from './institutions.service';
import { InstitutionsResolver } from './institutions.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Institution, InstitutionMember])],
  providers: [InstitutionsService, InstitutionsResolver],
  exports: [InstitutionsService],
})
export class InstitutionsModule {}
```

### apps/api/src/institutions/institutions.service.ts

```typescript
import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Institution } from './institution.entity';
import { InstitutionMember, InstitutionMemberRole, MembershipStatus } from './institution-member.entity';
import { CreateInstitutionInput } from './dto/create-institution.input';
import { UpdateInstitutionInput } from './dto/update-institution.input';

@Injectable()
export class InstitutionsService {
  constructor(
    @InjectRepository(Institution)
    private institutionRepository: Repository<Institution>,
    @InjectRepository(InstitutionMember)
    private memberRepository: Repository<InstitutionMember>,
  ) {}

  async findAll(): Promise<Institution[]> {
    return this.institutionRepository.find({
      where: { isActive: true },
      relations: ['members', 'members.user', 'clubs'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Institution> {
    const institution = await this.institutionRepository.findOne({
      where: { id },
      relations: ['members', 'members.user', 'clubs', 'clubs.members'],
    });
    if (!institution) {
      throw new NotFoundException(`Institution with ID ${id} not found`);
    }
    return institution;
  }

  async findBySlug(slug: string): Promise<Institution> {
    const institution = await this.institutionRepository.findOne({
      where: { slug },
      relations: ['members', 'members.user', 'clubs'],
    });
    if (!institution) {
      throw new NotFoundException(`Institution with slug ${slug} not found`);
    }
    return institution;
  }

  async findUserInstitutions(userId: string): Promise<Institution[]> {
    const memberships = await this.memberRepository.find({
      where: { userId, status: MembershipStatus.APPROVED },
      relations: ['institution', 'institution.clubs'],
    });
    return memberships.map((m) => m.institution);
  }

  async create(input: CreateInstitutionInput, creatorId: string): Promise<Institution> {
    const existingSlug = await this.institutionRepository.findOne({ where: { slug: input.slug } });
    if (existingSlug) {
      throw new ConflictException('An institution with this slug already exists');
    }

    const existingName = await this.institutionRepository.findOne({ where: { name: input.name } });
    if (existingName) {
      throw new ConflictException('An institution with this name already exists');
    }

    const institution = this.institutionRepository.create(input);
    const savedInstitution = await this.institutionRepository.save(institution);

    await this.addMember(savedInstitution.id, creatorId, InstitutionMemberRole.OWNER, true);

    return this.findOne(savedInstitution.id);
  }

  async update(input: UpdateInstitutionInput, userId: string): Promise<Institution> {
    const institution = await this.findOne(input.id);
    await this.checkAdminPermission(input.id, userId);

    if (input.slug && input.slug !== institution.slug) {
      const existingSlug = await this.institutionRepository.findOne({ where: { slug: input.slug } });
      if (existingSlug) {
        throw new ConflictException('An institution with this slug already exists');
      }
    }

    Object.assign(institution, input);
    return this.institutionRepository.save(institution);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(id, userId);
    if (!membership || membership.role !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Only the owner can delete this institution');
    }

    const result = await this.institutionRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  async requestToJoin(institutionId: string, userId: string): Promise<InstitutionMember> {
    const existing = await this.memberRepository.findOne({
      where: { institutionId, userId },
    });
    
    if (existing) {
      if (existing.status === MembershipStatus.APPROVED) {
        throw new ConflictException('You are already a member of this institution');
      }
      if (existing.status === MembershipStatus.PENDING) {
        throw new ConflictException('You already have a pending request');
      }
      existing.status = MembershipStatus.PENDING;
      existing.requestedAt = new Date();
      return this.memberRepository.save(existing);
    }

    const member = this.memberRepository.create({
      institutionId,
      userId,
      role: InstitutionMemberRole.MEMBER,
      status: MembershipStatus.PENDING,
    });
    return this.memberRepository.save(member);
  }

  async addMember(
    institutionId: string,
    userId: string,
    role: InstitutionMemberRole = InstitutionMemberRole.MEMBER,
    autoApprove: boolean = false,
  ): Promise<InstitutionMember> {
    const existing = await this.memberRepository.findOne({
      where: { institutionId, userId },
    });
    
    if (existing) {
      throw new ConflictException('User is already a member');
    }

    const member = this.memberRepository.create({
      institutionId,
      userId,
      role,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.memberRepository.save(member);
  }

  async approveMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<InstitutionMember> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    if (membership.status === MembershipStatus.APPROVED) {
      throw new ConflictException('User is already approved');
    }

    membership.status = MembershipStatus.APPROVED;
    membership.approvedAt = new Date();
    return this.memberRepository.save(membership);
  }

  async rejectMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<InstitutionMember> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    membership.status = MembershipStatus.REJECTED;
    return this.memberRepository.save(membership);
  }

  async updateMemberRole(
    institutionId: string,
    targetUserId: string,
    newRole: InstitutionMemberRole,
    adminUserId: string,
  ): Promise<InstitutionMember> {
    const adminMembership = await this.getMembership(institutionId, adminUserId);
    if (!adminMembership || adminMembership.role !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Only the owner can change member roles');
    }

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Member not found');
    }

    if (membership.role === InstitutionMemberRole.OWNER && newRole !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Cannot demote the owner');
    }

    membership.role = newRole;
    return this.memberRepository.save(membership);
  }

  async removeMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<boolean> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.getMembership(institutionId, targetUserId);
    if (!membership) {
      throw new NotFoundException('Member not found');
    }

    if (membership.role === InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Cannot remove the owner');
    }

    const result = await this.memberRepository.delete({ institutionId, userId: targetUserId });
    return (result.affected ?? 0) > 0;
  }

  async leaveInstitution(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    if (!membership) {
      throw new NotFoundException('You are not a member');
    }

    if (membership.role === InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Owner cannot leave. Transfer ownership first.');
    }

    const result = await this.memberRepository.delete({ institutionId, userId });
    return (result.affected ?? 0) > 0;
  }

  async getPendingRequests(institutionId: string, adminUserId: string): Promise<InstitutionMember[]> {
    await this.checkAdminPermission(institutionId, adminUserId);

    return this.memberRepository.find({
      where: { institutionId, status: MembershipStatus.PENDING },
      relations: ['user'],
      order: { requestedAt: 'ASC' },
    });
  }

  async getMembership(institutionId: string, userId: string): Promise<InstitutionMember | null> {
    return this.memberRepository.findOne({
      where: { institutionId, userId },
      relations: ['user', 'institution'],
    });
  }

  async isMember(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    return membership?.status === MembershipStatus.APPROVED;
  }

  async isAdmin(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    if (!membership || membership.status !== MembershipStatus.APPROVED) {
      return false;
    }
    return [InstitutionMemberRole.ADMIN, InstitutionMemberRole.OWNER].includes(membership.role);
  }

  private async checkAdminPermission(institutionId: string, userId: string): Promise<void> {
    const isAdmin = await this.isAdmin(institutionId, userId);
    if (!isAdmin) {
      throw new ForbiddenException('You do not have permission');
    }
  }
}
```

### apps/api/src/institutions/institutions.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Institution } from './institution.entity';
import { InstitutionMember, InstitutionMemberRole } from './institution-member.entity';
import { InstitutionsService } from './institutions.service';
import { CreateInstitutionInput } from './dto/create-institution.input';
import { UpdateInstitutionInput } from './dto/update-institution.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Institution)
export class InstitutionsResolver {
  constructor(private readonly institutionsService: InstitutionsService) {}

  @Query(() => [Institution])
  async institutions(): Promise<Institution[]> {
    return this.institutionsService.findAll();
  }

  @Query(() => Institution)
  async institution(@Args('id', { type: () => ID }) id: string): Promise<Institution> {
    return this.institutionsService.findOne(id);
  }

  @Query(() => Institution)
  async institutionBySlug(@Args('slug') slug: string): Promise<Institution> {
    return this.institutionsService.findBySlug(slug);
  }

  @Query(() => [Institution])
  @UseGuards(JwtAuthGuard)
  async myInstitutions(@CurrentUser() user: User): Promise<Institution[]> {
    return this.institutionsService.findUserInstitutions(user.id);
  }

  @Query(() => [InstitutionMember])
  @UseGuards(JwtAuthGuard)
  async pendingInstitutionRequests(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember[]> {
    return this.institutionsService.getPendingRequests(institutionId, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async createInstitution(
    @Args('input') input: CreateInstitutionInput,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    return this.institutionsService.create(input, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async updateInstitution(
    @Args('input') input: UpdateInstitutionInput,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    return this.institutionsService.update(input, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async deleteInstitution(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.remove(id, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async requestToJoinInstitution(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.requestToJoin(institutionId, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async approveInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.approveMember(institutionId, userId, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async rejectInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.rejectMember(institutionId, userId, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async updateInstitutionMemberRole(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @Args('role', { type: () => InstitutionMemberRole }) role: InstitutionMemberRole,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.updateMemberRole(institutionId, userId, role, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async removeInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.removeMember(institutionId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async leaveInstitution(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.leaveInstitution(institutionId, user.id);
  }
}
```

### apps/api/src/institutions/dto/create-institution.input.ts

```typescript
import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsOptional, MinLength, MaxLength, Matches } from 'class-validator';

@InputType()
export class CreateInstitutionInput {
  @Field()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @Field()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @Matches(/^[a-z0-9-]+$/, { message: 'Slug must contain only lowercase letters, numbers, and hyphens' })
  slug: string;

  @Field()
  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  description: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  logo?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  domain?: string;
}
```

### apps/api/src/institutions/dto/update-institution.input.ts

```typescript
import { InputType, Field, PartialType, ID } from '@nestjs/graphql';
import { CreateInstitutionInput } from './create-institution.input';

@InputType()
export class UpdateInstitutionInput extends PartialType(CreateInstitutionInput) {
  @Field(() => ID)
  id: string;
}
```

## 20.6 Announcements Module

### apps/api/src/announcements/announcement.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { Club } from '../clubs/club.entity';

@ObjectType()
@Entity('announcements')
export class Announcement {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  title: string;

  @Field()
  @Column('text')
  content: string;

  @Field()
  @Column({ default: false })
  pinned: boolean;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.announcements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'authorId' })
  author: User;

  @Column()
  authorId: string;

  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.announcements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;
}
```

### apps/api/src/announcements/announcements.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Announcement } from './announcement.entity';
import { AnnouncementsService } from './announcements.service';
import { AnnouncementsResolver } from './announcements.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Announcement])],
  providers: [AnnouncementsService, AnnouncementsResolver],
  exports: [AnnouncementsService],
})
export class AnnouncementsModule {}
```

### apps/api/src/announcements/announcements.service.ts

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from './announcement.entity';
import { CreateAnnouncementInput } from './dto/create-announcement.input';
import { UpdateAnnouncementInput } from './dto/update-announcement.input';

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private readonly announcementRepository: Repository<Announcement>,
  ) {}

  async findAll(clubId?: string): Promise<Announcement[]> {
    const query = this.announcementRepository
      .createQueryBuilder('announcement')
      .leftJoinAndSelect('announcement.author', 'author')
      .leftJoinAndSelect('announcement.club', 'club')
      .orderBy('announcement.pinned', 'DESC')
      .addOrderBy('announcement.createdAt', 'DESC');

    if (clubId) {
      query.where('announcement.clubId = :clubId', { clubId });
    }

    return query.getMany();
  }

  async findOne(id: string): Promise<Announcement> {
    const announcement = await this.announcementRepository.findOne({
      where: { id },
      relations: ['author', 'club'],
    });
    if (!announcement) {
      throw new NotFoundException(`Announcement with ID ${id} not found`);
    }
    return announcement;
  }

  async create(input: CreateAnnouncementInput, authorId: string): Promise<Announcement> {
    const announcement = this.announcementRepository.create({ ...input, authorId });
    const saved = await this.announcementRepository.save(announcement);
    return this.findOne(saved.id);
  }

  async update(id: string, input: UpdateAnnouncementInput): Promise<Announcement> {
    const announcement = await this.findOne(id);
    Object.assign(announcement, input);
    return this.announcementRepository.save(announcement);
  }

  async remove(id: string): Promise<boolean> {
    const announcement = await this.findOne(id);
    await this.announcementRepository.remove(announcement);
    return true;
  }

  async togglePin(id: string): Promise<Announcement> {
    const announcement = await this.findOne(id);
    announcement.pinned = !announcement.pinned;
    return this.announcementRepository.save(announcement);
  }
}
```

### apps/api/src/announcements/announcements.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID, Subscription } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { Announcement } from './announcement.entity';
import { AnnouncementsService } from './announcements.service';
import { CreateAnnouncementInput } from './dto/create-announcement.input';
import { UpdateAnnouncementInput } from './dto/update-announcement.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

const pubSub = new PubSub();

@Resolver(() => Announcement)
export class AnnouncementsResolver {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Query(() => [Announcement], { name: 'announcements' })
  findAll(@Args('clubId', { type: () => ID, nullable: true }) clubId?: string) {
    return this.announcementsService.findAll(clubId);
  }

  @Query(() => Announcement, { name: 'announcement' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.findOne(id);
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  async createAnnouncement(
    @Args('input') input: CreateAnnouncementInput,
    @CurrentUser() user: User,
  ) {
    const announcement = await this.announcementsService.create(input, user.id);
    pubSub.publish('announcementCreated', { announcementCreated: announcement });
    return announcement;
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  updateAnnouncement(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateAnnouncementInput,
  ) {
    return this.announcementsService.update(id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeAnnouncement(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.remove(id);
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  toggleAnnouncementPin(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.togglePin(id);
  }

  @Subscription(() => Announcement, {
    filter: (payload, variables) =>
      !variables.clubId || payload.announcementCreated.clubId === variables.clubId,
  })
  announcementCreated(@Args('clubId', { type: () => ID, nullable: true }) clubId?: string) {
    return pubSub.asyncIterator('announcementCreated');
  }
}
```

### apps/api/src/announcements/dto/create-announcement.input.ts

```typescript
import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';

@InputType()
export class CreateAnnouncementInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsNotEmpty()
  content: string;

  @Field(() => ID)
  @IsNotEmpty()
  clubId: string;

  @Field({ nullable: true, defaultValue: false })
  @IsOptional()
  @IsBoolean()
  pinned?: boolean;
}
```

### apps/api/src/announcements/dto/update-announcement.input.ts

```typescript
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateAnnouncementInput } from './create-announcement.input';

@InputType()
export class UpdateAnnouncementInput extends PartialType(CreateAnnouncementInput) {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  content?: string;

  @Field({ nullable: true })
  pinned?: boolean;
}
```

## 20.7 Events Module

### apps/api/src/events/event.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { Club } from '../clubs/club.entity';

@ObjectType()
@Entity('events')
export class Event {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  title: string;

  @Field()
  @Column('text')
  description: string;

  @Field()
  @Column()
  startDate: Date;

  @Field()
  @Column()
  endDate: Date;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  location?: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.events, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.createdEvents, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @Column()
  createdById: string;

  @Field(() => [User])
  @ManyToMany(() => User, (user) => user.attendingEvents)
  @JoinTable({
    name: 'event_attendees',
    joinColumn: { name: 'eventId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'userId', referencedColumnName: 'id' },
  })
  attendees: User[];

  @Field(() => Number)
  get attendeeCount(): number {
    return this.attendees?.length || 0;
  }
}
```

### apps/api/src/events/events.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './event.entity';
import { EventsService } from './events.service';
import { EventsResolver } from './events.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Event])],
  providers: [EventsService, EventsResolver],
  exports: [EventsService],
})
export class EventsModule {}
```

### apps/api/src/events/events.service.ts

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Event } from './event.entity';
import { CreateEventInput } from './dto/create-event.input';
import { UpdateEventInput } from './dto/update-event.input';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  async findAll(clubId?: string): Promise<Event[]> {
    const query = this.eventRepository
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.club', 'club')
      .leftJoinAndSelect('event.createdBy', 'createdBy')
      .leftJoinAndSelect('event.attendees', 'attendees')
      .orderBy('event.startDate', 'ASC');

    if (clubId) {
      query.where('event.clubId = :clubId', { clubId });
    }

    return query.getMany();
  }

  async findUpcoming(limit = 10): Promise<Event[]> {
    return this.eventRepository.find({
      where: { startDate: MoreThanOrEqual(new Date()) },
      relations: ['club', 'createdBy', 'attendees'],
      order: { startDate: 'ASC' },
      take: limit,
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
    return this.eventRepository.find({
      where: [
        { startDate: Between(startDate, endDate) },
        { endDate: Between(startDate, endDate) },
        { startDate: LessThanOrEqual(startDate), endDate: MoreThanOrEqual(endDate) },
      ],
      relations: ['club', 'createdBy', 'attendees'],
      order: { startDate: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['club', 'createdBy', 'attendees'],
    });
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  async create(input: CreateEventInput, createdById: string): Promise<Event> {
    const event = this.eventRepository.create({ ...input, createdById });
    const saved = await this.eventRepository.save(event);
    return this.findOne(saved.id);
  }

  async update(id: string, input: UpdateEventInput): Promise<Event> {
    const event = await this.findOne(id);
    Object.assign(event, input);
    return this.eventRepository.save(event);
  }

  async remove(id: string): Promise<boolean> {
    const event = await this.findOne(id);
    await this.eventRepository.remove(event);
    return true;
  }

  async rsvp(eventId: string, userId: string): Promise<Event> {
    await this.eventRepository.createQueryBuilder()
      .relation(Event, 'attendees').of(eventId).add(userId);
    return this.findOne(eventId);
  }

  async cancelRsvp(eventId: string, userId: string): Promise<Event> {
    await this.eventRepository.createQueryBuilder()
      .relation(Event, 'attendees').of(eventId).remove(userId);
    return this.findOne(eventId);
  }
}
```

### apps/api/src/events/events.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Event } from './event.entity';
import { EventsService } from './events.service';
import { CreateEventInput } from './dto/create-event.input';
import { UpdateEventInput } from './dto/update-event.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Event)
export class EventsResolver {
  constructor(private readonly eventsService: EventsService) {}

  @Query(() => [Event], { name: 'events' })
  findAll(@Args('clubId', { type: () => ID, nullable: true }) clubId?: string) {
    return this.eventsService.findAll(clubId);
  }

  @Query(() => [Event], { name: 'upcomingEvents' })
  findUpcoming(@Args('limit', { nullable: true, defaultValue: 10 }) limit: number) {
    return this.eventsService.findUpcoming(limit);
  }

  @Query(() => Event, { name: 'event' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.eventsService.findOne(id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  createEvent(@Args('input') input: CreateEventInput, @CurrentUser() user: User) {
    return this.eventsService.create(input, user.id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  updateEvent(@Args('id', { type: () => ID }) id: string, @Args('input') input: UpdateEventInput) {
    return this.eventsService.update(id, input);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeEvent(@Args('id', { type: () => ID }) id: string) {
    return this.eventsService.remove(id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  rsvpToEvent(@Args('eventId', { type: () => ID }) eventId: string, @CurrentUser() user: User) {
    return this.eventsService.rsvp(eventId, user.id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  cancelEventRsvp(@Args('eventId', { type: () => ID }) eventId: string, @CurrentUser() user: User) {
    return this.eventsService.cancelRsvp(eventId, user.id);
  }
}
```

### apps/api/src/events/dto/create-event.input.ts

```typescript
import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

@InputType()
export class CreateEventInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @Field()
  @IsDate()
  @Type(() => Date)
  endDate: Date;

  @Field({ nullable: true })
  @IsOptional()
  location?: string;

  @Field(() => ID)
  @IsNotEmpty()
  clubId: string;
}
```

### apps/api/src/events/dto/update-event.input.ts

```typescript
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateEventInput } from './create-event.input';

@InputType()
export class UpdateEventInput extends PartialType(CreateEventInput) {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  startDate?: Date;

  @Field({ nullable: true })
  endDate?: Date;

  @Field({ nullable: true })
  location?: string;
}
```

## 20.8 Messages Module

### apps/api/src/messages/message.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { ChatRoom } from './chat-room.entity';

@ObjectType()
@Entity('messages')
export class Message {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column('text')
  content: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field(() => User)
  @ManyToOne(() => User, (user) => user.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'senderId' })
  sender: User;

  @Column()
  senderId: string;

  @Field(() => ChatRoom)
  @ManyToOne(() => ChatRoom, (chatRoom) => chatRoom.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'chatRoomId' })
  chatRoom: ChatRoom;

  @Column()
  chatRoomId: string;
}
```

### apps/api/src/messages/chat-room.entity.ts

```typescript
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  OneToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Message } from './message.entity';
import { User } from '../users/user.entity';
import { Club } from '../clubs/club.entity';

export enum ChatRoomType {
  CLUB = 'CLUB',
  DIRECT = 'DIRECT',
  GROUP = 'GROUP',
}

registerEnumType(ChatRoomType, {
  name: 'ChatRoomType',
  description: 'Type of chat room',
});

@ObjectType()
@Entity('chat_rooms')
export class ChatRoom {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  name: string;

  @Field(() => ChatRoomType)
  @Column({ type: 'enum', enum: ChatRoomType, default: ChatRoomType.GROUP })
  type: ChatRoomType;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field(() => [Message])
  @OneToMany(() => Message, (message) => message.chatRoom)
  messages: Message[];

  @Field(() => [User])
  @ManyToMany(() => User)
  @JoinTable({
    name: 'chat_room_participants',
    joinColumn: { name: 'chatRoomId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'userId', referencedColumnName: 'id' },
  })
  participants: User[];

  @Field(() => Club, { nullable: true })
  @OneToOne(() => Club, (club) => club.chatRoom, { nullable: true })
  club?: Club;
}
```

### apps/api/src/messages/messages.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { ChatRoom } from './chat-room.entity';
import { MessagesService } from './messages.service';
import { MessagesResolver } from './messages.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Message, ChatRoom])],
  providers: [MessagesService, MessagesResolver],
  exports: [MessagesService],
})
export class MessagesModule {}
```

### apps/api/src/messages/messages.service.ts

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { ChatRoom, ChatRoomType } from './chat-room.entity';
import { SendMessageInput } from './dto/send-message.input';
import { CreateChatRoomInput } from './dto/create-chat-room.input';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(ChatRoom)
    private readonly chatRoomRepository: Repository<ChatRoom>,
  ) {}

  async findAllChatRooms(userId: string): Promise<ChatRoom[]> {
    return this.chatRoomRepository.createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.participants', 'participants')
      .leftJoinAndSelect('chatRoom.club', 'club')
      .where('participants.id = :userId', { userId })
      .orderBy('chatRoom.createdAt', 'DESC')
      .getMany();
  }

  async findChatRoom(id: string): Promise<ChatRoom> {
    const chatRoom = await this.chatRoomRepository.findOne({
      where: { id },
      relations: ['participants', 'club', 'messages', 'messages.sender'],
    });
    if (!chatRoom) {
      throw new NotFoundException(`Chat room with ID ${id} not found`);
    }
    return chatRoom;
  }

  async createChatRoom(input: CreateChatRoomInput, creatorId: string): Promise<ChatRoom> {
    const chatRoom = this.chatRoomRepository.create({
      name: input.name,
      type: input.type || ChatRoomType.GROUP,
    });
    const saved = await this.chatRoomRepository.save(chatRoom);
    await this.addParticipant(saved.id, creatorId);
    if (input.participantIds) {
      for (const participantId of input.participantIds) {
        await this.addParticipant(saved.id, participantId);
      }
    }
    return this.findChatRoom(saved.id);
  }

  async findOrCreateDirectChat(userId1: string, userId2: string): Promise<ChatRoom> {
    const existingChat = await this.chatRoomRepository.createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.participants', 'participants')
      .where('chatRoom.type = :type', { type: ChatRoomType.DIRECT })
      .andWhere(`chatRoom.id IN (
        SELECT cr.id FROM chat_rooms cr
        INNER JOIN chat_room_participants crp1 ON cr.id = crp1.chatRoomId
        INNER JOIN chat_room_participants crp2 ON cr.id = crp2.chatRoomId
        WHERE crp1.userId = :userId1 AND crp2.userId = :userId2
      )`, { userId1, userId2 })
      .getOne();

    if (existingChat) return existingChat;

    return this.createChatRoom({
      name: 'Direct Message',
      type: ChatRoomType.DIRECT,
      participantIds: [userId2],
    }, userId1);
  }

  async addParticipant(chatRoomId: string, userId: string): Promise<ChatRoom> {
    await this.chatRoomRepository.createQueryBuilder()
      .relation(ChatRoom, 'participants').of(chatRoomId).add(userId);
    return this.findChatRoom(chatRoomId);
  }

  async removeParticipant(chatRoomId: string, userId: string): Promise<boolean> {
    await this.chatRoomRepository.createQueryBuilder()
      .relation(ChatRoom, 'participants').of(chatRoomId).remove(userId);
    return true;
  }

  async findMessages(chatRoomId: string, limit = 50, offset = 0): Promise<Message[]> {
    return this.messageRepository.find({
      where: { chatRoomId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });
  }

  async sendMessage(input: SendMessageInput, senderId: string): Promise<Message> {
    const message = this.messageRepository.create({ ...input, senderId });
    const saved = await this.messageRepository.save(message);
    return this.messageRepository.findOne({
      where: { id: saved.id },
      relations: ['sender', 'chatRoom'],
    }) as Promise<Message>;
  }

  async deleteMessage(id: string): Promise<boolean> {
    const message = await this.messageRepository.findOne({ where: { id } });
    if (!message) throw new NotFoundException(`Message not found`);
    await this.messageRepository.remove(message);
    return true;
  }
}
```

### apps/api/src/messages/messages.resolver.ts

```typescript
import { Resolver, Query, Mutation, Args, ID, Subscription } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { Message } from './message.entity';
import { ChatRoom } from './chat-room.entity';
import { MessagesService } from './messages.service';
import { SendMessageInput } from './dto/send-message.input';
import { CreateChatRoomInput } from './dto/create-chat-room.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

const pubSub = new PubSub();

@Resolver(() => Message)
export class MessagesResolver {
  constructor(private readonly messagesService: MessagesService) {}

  @Query(() => [ChatRoom], { name: 'myChatRooms' })
  @UseGuards(JwtAuthGuard)
  findMyChatRooms(@CurrentUser() user: User) {
    return this.messagesService.findAllChatRooms(user.id);
  }

  @Query(() => ChatRoom, { name: 'chatRoom' })
  @UseGuards(JwtAuthGuard)
  findChatRoom(@Args('id', { type: () => ID }) id: string) {
    return this.messagesService.findChatRoom(id);
  }

  @Query(() => [Message], { name: 'messages' })
  @UseGuards(JwtAuthGuard)
  findMessages(
    @Args('chatRoomId', { type: () => ID }) chatRoomId: string,
    @Args('limit', { nullable: true, defaultValue: 50 }) limit: number,
    @Args('offset', { nullable: true, defaultValue: 0 }) offset: number,
  ) {
    return this.messagesService.findMessages(chatRoomId, limit, offset);
  }

  @Mutation(() => ChatRoom)
  @UseGuards(JwtAuthGuard)
  createChatRoom(@Args('input') input: CreateChatRoomInput, @CurrentUser() user: User) {
    return this.messagesService.createChatRoom(input, user.id);
  }

  @Mutation(() => ChatRoom)
  @UseGuards(JwtAuthGuard)
  getOrCreateDirectChat(
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.messagesService.findOrCreateDirectChat(currentUser.id, userId);
  }

  @Mutation(() => Message)
  @UseGuards(JwtAuthGuard)
  async sendMessage(@Args('input') input: SendMessageInput, @CurrentUser() user: User) {
    const message = await this.messagesService.sendMessage(input, user.id);
    pubSub.publish('messageReceived', { messageReceived: message });
    return message;
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  deleteMessage(@Args('id', { type: () => ID }) id: string) {
    return this.messagesService.deleteMessage(id);
  }

  @Subscription(() => Message, {
    filter: (payload, variables) =>
      payload.messageReceived.chatRoomId === variables.chatRoomId,
  })
  messageReceived(@Args('chatRoomId', { type: () => ID }) chatRoomId: string) {
    return pubSub.asyncIterator('messageReceived');
  }
}
```

### apps/api/src/messages/dto/send-message.input.ts

```typescript
import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class SendMessageInput {
  @Field()
  @IsNotEmpty()
  content: string;

  @Field(() => ID)
  @IsNotEmpty()
  chatRoomId: string;
}
```

### apps/api/src/messages/dto/create-chat-room.input.ts

```typescript
import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsEnum, IsArray } from 'class-validator';
import { ChatRoomType } from '../chat-room.entity';

@InputType()
export class CreateChatRoomInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field(() => ChatRoomType, { nullable: true })
  @IsOptional()
  @IsEnum(ChatRoomType)
  type?: ChatRoomType;

  @Field(() => [ID], { nullable: true })
  @IsOptional()
  @IsArray()
  participantIds?: string[];
}
```

## 20.9 Uploads Module

### apps/api/src/uploads/uploads.module.ts

```typescript
import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { diskStorage, StorageEngine } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';
import { UploadsController } from './uploads.controller';
import { UploadsService } from './uploads.service';

@Module({
  imports: [
    MulterModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        storage: diskStorage({
          destination: configService.get('UPLOAD_PATH', './uploads'),
          filename: (_req: any, file: Express.Multer.File, callback: (error: Error | null, filename: string) => void) => {
            const uniqueName = `${randomUUID()}${extname(file.originalname)}`;
            callback(null, uniqueName);
          },
        }) as StorageEngine,
        fileFilter: (_req: any, file: Express.Multer.File, callback: (error: Error | null, acceptFile: boolean) => void) => {
          const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
          if (allowedMimes.includes(file.mimetype)) {
            callback(null, true);
          } else {
            callback(new Error('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.'), false);
          }
        },
        limits: { fileSize: 5 * 1024 * 1024 },
      }),
    }),
  ],
  controllers: [UploadsController],
  providers: [UploadsService],
  exports: [UploadsService],
})
export class UploadsModule {}
```

### apps/api/src/uploads/uploads.controller.ts

```typescript
import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  UseGuards,
  BadRequestException,
  Get,
  Param,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import * as path from 'path';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UploadsService } from './uploads.service';

@Controller('uploads')
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post('institution-logo')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadInstitutionLogo(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    return { url: this.uploadsService.getFileUrl(file.filename), filename: file.filename };
  }

  @Post('club-logo')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadClubLogo(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    return { url: this.uploadsService.getFileUrl(file.filename), filename: file.filename };
  }

  @Post('club-media')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadClubMedia(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    return { url: this.uploadsService.getFileUrl(file.filename), filename: file.filename };
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadAvatar(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    return { url: this.uploadsService.getFileUrl(file.filename), filename: file.filename };
  }

  @Get(':filename')
  serveFile(@Param('filename') filename: string, @Res() res: Response) {
    const filePath = path.join(this.uploadsService.getUploadPath(), filename);
    return res.sendFile(filePath, { root: '.' });
  }
}
```

### apps/api/src/uploads/uploads.service.ts

```typescript
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class UploadsService {
  constructor(private configService: ConfigService) {}

  getUploadPath(): string {
    return this.configService.get('UPLOAD_PATH', './uploads');
  }

  getFileUrl(filename: string): string {
    const baseUrl = this.configService.get('API_URL', 'http://localhost:4000');
    return `${baseUrl}/uploads/${filename}`;
  }

  deleteFile(filename: string): boolean {
    try {
      const filePath = path.join(this.getUploadPath(), filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting file:', error);
      return false;
    }
  }

  extractFilename(url: string): string | null {
    try {
      const urlObj = new URL(url);
      const parts = urlObj.pathname.split('/');
      return parts[parts.length - 1];
    } catch {
      return url.split('/').pop() || null;
    }
  }
}
```

## 20.10 Database Files

### apps/api/src/database/data-source.ts

```typescript
import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';

config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_DATABASE || 'clubsnow',
  entities: [join(__dirname, '..', '**', '*.entity.{ts,js}')],
  migrations: [join(__dirname, 'migrations', '*.{ts,js}')],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
});
```

### apps/api/src/database/seeds/run-seed.ts

This file contains the complete database seeding logic with test users, institutions, clubs, memberships, announcements, and events. It creates sample data for testing the multi-tenancy system.

The seed script creates:
- 3 institutions (Lake Travis HS, Westlake HS, Austin Community College)
- 15+ clubs distributed across institutions
- Multiple test users with different roles (Super Admin, Institution Owner/Admin/Moderator, Club President/Officer, Student)
- Sample announcements and events
- Club and institution memberships with various statuses

Test accounts created by the seed:
- Super Admin: `superadmin@clubsnow.net` / `Super123!`
- LTHS Owner: `lths.owner@test.com` / `Owner123!`
- LTHS Admin: `lths.admin@test.com` / `Admin123!`
- Chess Club President: `chess.president@test.com` / `Pres1234!`
- Regular Student: `student@test.com` / `Student1!`
- Demo User (no institution): `demo@clubsnow.net` / `Demo1234!`

Run the seed with: `docker exec clubsnow-api npm run seed:prod`

---

# Part 21: Frontend (React/Vite) - Comprehensive Guide

This section covers the entire frontend application, explaining each concept in detail so you can understand not just WHAT the code does, but WHY it's structured this way and HOW all the pieces connect together.

## 21.1 Understanding the Frontend Architecture

Before diving into code, let's understand the big picture of how a modern React frontend works:

### What is React?
React is a JavaScript library for building user interfaces. Unlike traditional web pages where you write HTML and sprinkle JavaScript, React takes a "component-based" approach where you:
1. Build small, reusable pieces (components)
2. Compose them together like building blocks
3. React handles updating the browser's DOM efficiently

### What is Vite?
Vite is a "build tool" that:
- Serves your code during development with hot module replacement (HMR) - when you save a file, the browser instantly updates
- Bundles your code for production into optimized files
- Handles TypeScript, CSS, and other file transformations

### The Provider Pattern
React applications often wrap the entire app in "providers" - components that make data available to all child components without passing props down manually. Our app uses three providers:

1. **Provider (Redux)** - Global state management
2. **ApolloProvider** - GraphQL client for API calls
3. **BrowserRouter** - URL routing

## 21.2 Entry Point: main.tsx

The entry point is where React "mounts" (attaches) to the HTML page.

### apps/web/src/main.tsx

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import { apolloClient } from './lib/apollo';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  </React.StrictMode>
);
```

**Line-by-Line Explanation:**

```typescript
import React from 'react';
```
Imports the React library. Even though we don't explicitly use `React` in this file (with modern JSX transforms), it's good practice to import it in the entry file.

```typescript
import ReactDOM from 'react-dom/client';
```
`ReactDOM` is the "bridge" between React and the browser's DOM. The `/client` import is for React 18's concurrent features.

```typescript
import { Provider } from 'react-redux';
```
The Redux `Provider` component makes the Redux store available to all components. Any component can then "connect" to the store to read or update state.

```typescript
import { ApolloProvider } from '@apollo/client';
```
Apollo's `Provider` does the same thing for GraphQL - it makes the Apollo Client available so any component can make GraphQL queries/mutations.

```typescript
import { BrowserRouter } from 'react-router-dom';
```
The `BrowserRouter` enables client-side routing. Instead of the browser loading new HTML pages from the server when you click a link, React Router intercepts the navigation and renders different components.

```typescript
import { store } from './store';
import { apolloClient } from './lib/apollo';
import App from './App';
import './styles/index.css';
```
These import our configured store (Redux), Apollo client, main App component, and global styles. The CSS import has a side effect - it adds the styles to the page.

```typescript
ReactDOM.createRoot(document.getElementById('root')!).render(
```
This finds the HTML element with `id="root"` in your `index.html` and creates a React "root" - the container where React will render everything. The `!` is TypeScript's non-null assertion operator (we're telling TypeScript "trust me, this element exists").

```typescript
  <React.StrictMode>
```
`StrictMode` is a development tool that helps find potential problems. It intentionally double-renders components to help catch bugs related to side effects. It doesn't affect production builds.

```typescript
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
```
This is "provider nesting" - each provider wraps its children, making its context available. The order matters somewhat:
- Redux `Provider` is outermost because Apollo operations might dispatch Redux actions
- `ApolloProvider` is next because routing might trigger GraphQL queries
- `BrowserRouter` is innermost because the `App` component uses routing

---

## 21.3 Application Routing: App.tsx

The `App` component defines what content appears at each URL.

### apps/web/src/App.tsx

```typescript
import { Routes, Route } from 'react-router-dom';
import { useAppSelector } from './store/hooks';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Chat from './pages/Chat';
import Announcements from './pages/Announcements';
import Calendar from './pages/Calendar';
import Login from './pages/Login';
import Register from './pages/Register';
import AuthCallback from './pages/AuthCallback';
import NotFound from './pages/NotFound';
import Institutions from './pages/Institutions';
import InstitutionDetail from './pages/InstitutionDetail';
import InstitutionAdmin from './pages/InstitutionAdmin';
import ClubEdit from './pages/ClubEdit';

function App() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/auth/callback" element={<AuthCallback />} />

      {/* Routes with layout */}
      <Route element={<Layout />}>
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetail />} />
        <Route path="/institutions" element={<Institutions />} />
        <Route path="/institutions/:slug" element={<InstitutionDetail />} />
        
        {/* Protected routes */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/chat" element={<Chat />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/institutions/:slug/admin" element={<InstitutionAdmin />} />
          <Route path="/clubs/:id/edit" element={<ClubEdit />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
```

**Detailed Explanation:**

### Understanding React Router Concepts

```typescript
import { Routes, Route } from 'react-router-dom';
```
- `Routes` is a container that holds all your routes and ensures only one route matches at a time
- `Route` defines a single route mapping (URL pattern → component)

```typescript
const { isAuthenticated } = useAppSelector((state) => state.auth);
```
This is a Redux hook call. Let's break it down:
- `useAppSelector` is a typed version of Redux's `useSelector` hook
- `(state) => state.auth` is a "selector function" that extracts just the `auth` slice from the entire Redux store
- `{ isAuthenticated }` uses destructuring to get just the `isAuthenticated` boolean
- Whenever `isAuthenticated` changes in Redux, this component re-renders

### Route Types Explained

**Public Routes:**
```typescript
<Route path="/" element={<Landing />} />
<Route path="/login" element={<Login />} />
```
These routes are accessible to anyone. When the URL matches `/login`, React Router renders the `<Login />` component.

**Layout Routes:**
```typescript
<Route element={<Layout />}>
  <Route path="/clubs" element={<Clubs />} />
  ...
</Route>
```
This is a "layout route" - a route without a `path`. The `<Layout />` component renders for ALL child routes, providing shared UI (header, footer). Child routes render inside the `<Outlet />` component within Layout.

**Route Parameters:**
```typescript
<Route path="/clubs/:id" element={<ClubDetail />} />
```
The `:id` is a URL parameter. When you visit `/clubs/abc123`, the `ClubDetail` component can access `"abc123"` using the `useParams()` hook:
```typescript
const { id } = useParams(); // id === "abc123"
```

**Protected Routes:**
```typescript
<Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
  <Route path="/chat" element={<Chat />} />
  ...
</Route>
```
This nests another layout route (`ProtectedRoute`) inside `Layout`. Routes inside here require authentication.

**Catch-All Route:**
```typescript
<Route path="*" element={<NotFound />} />
```
The `*` matches any URL that hasn't matched a previous route - it's your 404 page.

---

## 21.4 Protected Route Component

This pattern ensures only authenticated users access certain pages.

### apps/web/src/components/ProtectedRoute.tsx

```typescript
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  isAuthenticated: boolean;
}

const ProtectedRoute = ({ isAuthenticated }: ProtectedRouteProps) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
```

**Line-by-Line Explanation:**

```typescript
import { Navigate, Outlet, useLocation } from 'react-router-dom';
```
- `Navigate` is a component that redirects to another route when rendered
- `Outlet` is where child routes render (like a placeholder)
- `useLocation` is a hook that returns the current URL information

```typescript
interface ProtectedRouteProps {
  isAuthenticated: boolean;
}
```
TypeScript interface defining that this component expects an `isAuthenticated` boolean prop.

```typescript
const location = useLocation();
```
This captures the current URL. We use it to remember where the user wanted to go, so after they log in, we can redirect them back.

```typescript
if (!isAuthenticated) {
  return <Navigate to="/login" state={{ from: location }} replace />;
}
```
If not authenticated:
- `Navigate to="/login"` - redirect to login page
- `state={{ from: location }}` - pass the original destination in "state" (accessible via `useLocation().state` on the login page)
- `replace` - replaces the current history entry instead of adding a new one (so browser "back" button doesn't go to the protected page again)

```typescript
return <Outlet />;
```
If authenticated, render the `Outlet` - which displays whatever child route matches. For example, if the URL is `/chat`, the `Chat` component renders here.

---

## 21.5 Layout Component

The Layout wraps most pages with header, navigation, and footer.

### apps/web/src/components/Layout.tsx

The Layout component is responsible for:

1. **Header/Navigation Bar** - The fixed top bar with:
   - Logo (links to `/clubs` when logged in, `/` otherwise)
   - Navigation icons (Announcements, Calendar, Messages)
   - Login/Register buttons (when logged out)
   - User menu (when logged in)

2. **Main Content Area** - Where page content renders via `<Outlet />`

3. **Footer** - Site links and copyright

4. **Mobile Responsiveness** - A hamburger menu for mobile devices

**Key Patterns Used:**

```typescript
// Checking authentication status
const { isAuthenticated, user } = useAppSelector((state) => state.auth);

// Conditional rendering based on auth status
{isAuthenticated ? (
  <UserMenu />
) : (
  <LoginButtons />
)}

// Logo click behavior varies by auth status
<Link to={isAuthenticated ? '/clubs' : '/'}>

// Flexbox layout ensures footer stays at bottom
<div className="min-h-screen flex flex-col">
  <header>...</header>
  <main className="flex-grow">
    <Outlet />
  </main>
  <footer>...</footer>
</div>
```

The `min-h-screen` ensures the container is at least as tall as the viewport, and `flex-grow` on main makes it expand to fill available space, pushing the footer down.

---

## 21.6 Understanding GraphQL in React

Before looking at the code, let's understand what GraphQL is and how it connects your frontend to the backend.

### What is GraphQL?

GraphQL is a query language for APIs. Unlike REST APIs where each endpoint returns a fixed structure:

```
// REST: You get ALL user data, whether you need it or not
GET /api/users/123 → { id, email, firstName, lastName, avatar, role, createdAt, updatedAt, address, phone, ... }
```

GraphQL lets you request exactly what you need:

```graphql
# GraphQL: You specify exactly which fields you want
query {
  user(id: "123") {
    firstName
    lastName
  }
}
```

### GraphQL Operations

There are three types of GraphQL operations:

1. **Query** - READ data (like GET in REST)
2. **Mutation** - WRITE data (like POST/PUT/DELETE in REST)
3. **Subscription** - Real-time data pushed from server (WebSocket connection)

### The `gql` Template Tag

```typescript
import { gql } from '@apollo/client';

const MY_QUERY = gql`
  query MyQuery {
    ...
  }
`;
```

The `gql` function is a "tagged template literal" that parses your GraphQL string into an AST (Abstract Syntax Tree) that Apollo can work with efficiently.

### Variables in GraphQL

Variables make queries reusable:

```graphql
# Without variables - hardcoded, not reusable
query {
  club(id: "abc123") { name }
}

# With variables - flexible, reusable
query GetClub($id: ID!) {
  club(id: $id) { name }
}
```

The `$id: ID!` declares a variable named `id` of type `ID` that's required (`!` means non-nullable).

---

## 21.7 GraphQL Queries - Reading Data

### apps/web/src/graphql/queries/auth.ts

```typescript
import { gql } from '@apollo/client';

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      id
      email
      firstName
      lastName
      avatar
      role
      fullName
    }
  }
`;
```

**What This Does:**
- Fetches the currently authenticated user's information
- Used after login to populate the UI with user data
- The backend determines "current user" from the JWT token in the request headers

**How It's Used in Components:**
```typescript
import { useQuery } from '@apollo/client';
import { GET_CURRENT_USER } from '../graphql/queries/auth';

function MyComponent() {
  const { data, loading, error } = useQuery(GET_CURRENT_USER);
  
  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;
  
  return <div>Hello, {data.currentUser.firstName}!</div>;
}
```

---

### apps/web/src/graphql/mutations/auth.ts

```typescript
import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      refreshToken
      user {
        id
        email
        firstName
        lastName
        avatar
        role
        fullName
      }
    }
  }
`;
```

**What This Does:**
- Sends login credentials (email, password) to the server
- Returns JWT tokens and user data on success
- `$input: LoginInput!` expects an object with `email` and `password` fields

**How It's Used:**
```typescript
import { useMutation } from '@apollo/client';
import { LOGIN } from '../graphql/mutations/auth';

function LoginPage() {
  const [login, { loading, error }] = useMutation(LOGIN);
  
  const handleSubmit = async (email: string, password: string) => {
    const { data } = await login({
      variables: {
        input: { email, password }
      }
    });
    
    // Store tokens
    localStorage.setItem('accessToken', data.login.accessToken);
    localStorage.setItem('refreshToken', data.login.refreshToken);
    
    // Update Redux state
    dispatch(setCredentials(data.login));
  };
}
```

```typescript
export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      accessToken
      refreshToken
      user {
        id
        email
        firstName
        lastName
        avatar
        role
        fullName
      }
    }
  }
`;
```

**What This Does:**
- Creates a new user account
- `RegisterInput` includes: email, password, firstName, lastName
- Returns tokens and user data, allowing immediate login after registration

```typescript
export const REFRESH_TOKEN = gql`
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      accessToken
      refreshToken
      user {
        id
        email
        firstName
        lastName
        avatar
        role
      }
    }
  }
`;
```

**What This Does:**
- Exchanges an expiring access token for a new one
- Access tokens expire quickly (15 minutes) for security
- Refresh tokens last longer (7 days) and are used to get new access tokens
- This is called automatically by Apollo when tokens expire

---

### apps/web/src/graphql/queries/clubs.ts

```typescript
import { gql } from '@apollo/client';

export const GET_CLUBS = gql`
  query GetClubs($category: ClubCategory, $institutionId: ID) {
    clubs(category: $category, institutionId: $institutionId) {
      id
      name
      description
      image
      logo
      meetingTime
      meetingLocation
      category
      memberCount
      institution {
        id
        name
        slug
      }
    }
  }
`;
```

**What This Does:**
- Fetches a list of clubs, optionally filtered by category or institution
- Both parameters are optional (no `!`) - you can pass neither, one, or both
- Returns club cards data for the listing page

**Understanding Nested Fields:**
```graphql
institution {
  id
  name
  slug
}
```
This fetches the related institution for each club. In REST, you might need a separate API call. GraphQL resolves relationships in one request.

```typescript
export const GET_CLUB = gql`
  query GetClub($id: ID!) {
    club(id: $id) {
      id
      name
      description
      image
      logo
      meetingTime
      meetingLocation
      category
      memberCount
      institutionId
      institution {
        id
        name
        slug
      }
      members {
        id
        role
        status
        joinedAt
        requestedAt
        user {
          id
          firstName
          lastName
          avatar
          fullName
        }
      }
      media {
        id
        url
        type
        isPrimary
        caption
      }
      announcements {
        id
        title
        content
        pinned
        createdAt
        author {
          id
          fullName
          avatar
        }
      }
      events {
        id
        title
        description
        startDate
        endDate
        location
      }
    }
  }
`;
```

**What This Does:**
- Fetches complete details for a single club
- `$id: ID!` is required - you must provide a club ID
- Fetches ALL related data in one request:
  - Club basic info
  - Institution it belongs to
  - All members with their user info
  - Media gallery
  - Announcements with authors
  - Events

**Why This is Powerful:**
In REST, this might require 5+ API calls:
1. GET /clubs/123
2. GET /clubs/123/members
3. GET /clubs/123/media
4. GET /clubs/123/announcements
5. GET /clubs/123/events

GraphQL does it in ONE request, and you control exactly which fields you get.

```typescript
export const SEARCH_CLUBS = gql`
  query SearchClubs($query: String!, $institutionId: ID) {
    searchClubs(query: $query, institutionId: $institutionId) {
      id
      name
      description
      image
      category
      memberCount
    }
  }
`;
```

**What This Does:**
- Searches clubs by name/description
- Used for the search box on the clubs page
- `$query: String!` is required (you must provide search text)
- `$institutionId: ID` is optional (filter by institution)

---

### apps/web/src/graphql/mutations/clubs.ts

```typescript
import { gql } from '@apollo/client';

export const REQUEST_TO_JOIN_CLUB = gql`
  mutation RequestToJoinClub($clubId: ID!) {
    requestToJoinClub(clubId: $clubId) {
      id
      role
      status
      requestedAt
      user { id fullName }
      club { id name }
    }
  }
`;
```

**What This Does:**
- Creates a membership request for a club
- `status` will be `PENDING` until approved
- Returns the created membership record

**The Approval Flow:**
1. User calls `requestToJoinClub` → status = PENDING
2. Club leader calls `approveClubMember` → status = APPROVED
3. Or: Club leader calls `rejectClubMember` → status = REJECTED

```typescript
export const LEAVE_CLUB = gql`
  mutation LeaveClub($clubId: ID!) {
    leaveClub(clubId: $clubId)
  }
`;
```

**What This Does:**
- Removes the current user from a club
- Returns a boolean (true if successful)
- Presidents cannot leave (must transfer ownership first)

```typescript
export const UPDATE_CLUB = gql`
  mutation UpdateClub($id: ID!, $input: UpdateClubInput!) {
    updateClub(id: $id, input: $input) {
      id name description image logo meetingTime meetingLocation category
    }
  }
`;
```

**What This Does:**
- Updates club information
- Only club presidents/officers can call this
- `UpdateClubInput` allows updating any combination of fields

```typescript
export const APPROVE_CLUB_MEMBER = gql`
  mutation ApproveClubMember($clubId: ID!, $userId: ID!) {
    approveClubMember(clubId: $clubId, userId: $userId) {
      id role status approvedAt
      user { id firstName lastName }
    }
  }
`;

export const REJECT_CLUB_MEMBER = gql`
  mutation RejectClubMember($clubId: ID!, $userId: ID!) {
    rejectClubMember(clubId: $clubId, userId: $userId) {
      id status
      user { id firstName lastName }
    }
  }
`;
```

**What These Do:**
- Club leaders use these to handle join requests
- `approveClubMember` changes status to APPROVED and sets `approvedAt`
- `rejectClubMember` changes status to REJECTED

---

### apps/web/src/graphql/queries/institutions.ts

```typescript
import { gql } from '@apollo/client';

export const GET_INSTITUTIONS = gql`
  query GetInstitutions {
    institutions {
      id
      name
      slug
      description
      logo
      isActive
      memberCount
      clubCount
    }
  }
`;
```

**What This Does:**
- Fetches all active institutions
- Used on the institutions listing page
- `memberCount` and `clubCount` are computed fields (calculated by the backend)

```typescript
export const GET_INSTITUTION_BY_SLUG = gql`
  query GetInstitutionBySlug($slug: String!) {
    institutionBySlug(slug: $slug) {
      id
      name
      slug
      description
      logo
      domain
      isActive
      memberCount
      clubCount
      members {
        id
        role
        status
        requestedAt
        approvedAt
        user {
          id email firstName lastName avatar
        }
      }
      clubs {
        id name description image category memberCount
      }
    }
  }
`;
```

**What This Does:**
- Fetches a single institution by its URL-friendly slug (e.g., "lths" instead of ID)
- Includes all members with their user details
- Includes all clubs belonging to this institution

**Why Use Slugs:**
URLs like `/institutions/lths` are more readable than `/institutions/550e8400-e29b-41d4-a716-446655440000`. Slugs are URL-friendly identifiers.

---

### apps/web/src/graphql/subscriptions/index.ts

```typescript
import { gql } from '@apollo/client';

export const MESSAGE_RECEIVED = gql`
  subscription MessageReceived($chatRoomId: ID!) {
    messageReceived(chatRoomId: $chatRoomId) {
      id
      content
      createdAt
      sender {
        id firstName lastName avatar fullName
      }
    }
  }
`;
```

**What This Does:**
- Creates a WebSocket subscription to receive messages in real-time
- When ANYONE sends a message to this chat room, all subscribers receive it instantly
- No polling required - server pushes updates

**How It's Used:**
```typescript
import { useSubscription } from '@apollo/client';
import { MESSAGE_RECEIVED } from '../graphql/subscriptions';

function ChatRoom({ chatRoomId }) {
  const { data } = useSubscription(MESSAGE_RECEIVED, {
    variables: { chatRoomId }
  });
  
  useEffect(() => {
    if (data?.messageReceived) {
      // New message received - add to local state
      addMessage(data.messageReceived);
    }
  }, [data]);
}
```

```typescript
export const ANNOUNCEMENT_CREATED = gql`
  subscription AnnouncementCreated($clubId: ID) {
    announcementCreated(clubId: $clubId) {
      id title content pinned createdAt
      author { id fullName avatar }
      club { id name }
    }
  }
`;
```

**What This Does:**
- Real-time notifications when new announcements are posted
- `$clubId` is optional - subscribe to one club or all clubs
- Used to show toast notifications or update the announcement list

---

## 21.8 Understanding Redux and State Management

Before looking at the code, let's understand why we need Redux and how it works.

### The Problem Redux Solves

Imagine you have this component tree:

```
App
├── Header (needs user data)
│   └── UserMenu (needs user data)
├── Sidebar (needs auth status)
├── MainContent
│   ├── ClubList (needs clubs data)
│   └── ChatPanel (needs user data)
└── Footer
```

Without Redux, you'd need to:
1. Keep state in `App`
2. Pass it down through props to every component
3. Pass callback functions up to modify state

This is called "prop drilling" and it's painful to maintain.

**With Redux:**
- State lives in a central "store"
- Any component can read from or write to the store
- No prop drilling needed

### Redux Core Concepts

1. **Store** - The single source of truth holding all application state
2. **Actions** - Plain objects describing "what happened" (e.g., `{ type: 'auth/setUser', payload: user }`)
3. **Reducers** - Pure functions that take current state + action and return new state
4. **Dispatch** - The function that sends actions to the store
5. **Selectors** - Functions that extract specific pieces of state

### Redux Toolkit

Redux Toolkit (RTK) is the modern way to write Redux. It simplifies the boilerplate:

```typescript
// Old Redux (verbose)
const ADD_TODO = 'ADD_TODO';
const addTodo = (text) => ({ type: ADD_TODO, payload: text });
const todoReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_TODO:
      return [...state, action.payload];
    default:
      return state;
  }
};

// Redux Toolkit (concise)
const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload); // RTK uses Immer, so this is safe
    },
  },
});
```

---

## 21.9 Redux Store Configuration

### apps/web/src/store/index.ts

```typescript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import clubsReducer from './slices/clubsSlice';
import chatReducer from './slices/chatSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clubs: clubsReducer,
    chat: chatReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/setUser'],
        ignoredPaths: ['auth.user.createdAt', 'auth.user.updatedAt'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

**Line-by-Line Explanation:**

```typescript
import { configureStore } from '@reduxjs/toolkit';
```
`configureStore` is RTK's function to create a Redux store with good defaults (Redux DevTools, thunk middleware, etc.).

```typescript
import authReducer from './slices/authSlice';
// ... other imports
```
Each "slice" is a piece of the overall state with its own reducer.

```typescript
export const store = configureStore({
  reducer: {
    auth: authReducer,
    clubs: clubsReducer,
    chat: chatReducer,
    ui: uiReducer,
  },
```
This creates the store structure. The state will look like:
```typescript
{
  auth: { user, accessToken, isAuthenticated, ... },
  clubs: { clubs, selectedClub, searchQuery, ... },
  chat: { chatRooms, activeChatRoom, messages, ... },
  ui: { sidebarOpen, mobileMenuOpen, toasts, ... }
}
```

```typescript
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/setUser'],
        ignoredPaths: ['auth.user.createdAt', 'auth.user.updatedAt'],
      },
    }),
```
Redux warns if you put non-serializable data (like Date objects) in state. We're telling it to ignore certain paths where we might have Date objects.

```typescript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```
TypeScript types for the complete state shape and dispatch function. These enable type checking throughout the app.

---

### apps/web/src/store/hooks.ts

```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**What This Does:**
Creates typed versions of Redux hooks. Instead of:

```typescript
// Without typed hooks - no autocomplete, no type checking
const dispatch = useDispatch();
const user = useSelector(state => state.auth.user); // `state` has type `unknown`
```

You use:
```typescript
// With typed hooks - full TypeScript support
const dispatch = useAppDispatch();
const user = useAppSelector(state => state.auth.user); // `state` is typed as RootState
```

---

## 21.10 Auth Slice - Managing Authentication State

### apps/web/src/store/slices/authSlice.ts

```typescript
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: localStorage.getItem('accessToken'),
  refreshToken: localStorage.getItem('refreshToken'),
  isAuthenticated: !!localStorage.getItem('accessToken'),
  isLoading: false,
  error: null,
};
```

**What This Does:**
- Defines the shape of authentication state
- Initializes from localStorage so users stay logged in across page refreshes
- `!!localStorage.getItem(...)` converts the string/null to boolean

```typescript
export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
});
```

**What is createAsyncThunk?**
It creates an action that can be async (return a Promise). Redux handles the lifecycle:
- `auth/logout/pending` - dispatched when logout starts
- `auth/logout/fulfilled` - dispatched when logout completes
- `auth/logout/rejected` - dispatched if logout fails

```typescript
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
```
`createSlice` creates a slice with:
- `name`: Used as a prefix for action types (e.g., `auth/setCredentials`)
- `initialState`: Starting state
- `reducers`: Object of reducer functions (each becomes an action creator)

```typescript
    setCredentials: (state, action: PayloadAction<{ user: User; accessToken: string; refreshToken: string }>) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    },
```

**What This Does:**
Called after successful login/register to:
1. Store user data in Redux state
2. Store tokens in Redux state
3. Mark as authenticated
4. Persist tokens to localStorage for page refreshes

**Note:** We're directly mutating `state.user = user`. This looks like it breaks Redux rules (state should be immutable), but Redux Toolkit uses Immer under the hood, which makes this safe.

```typescript
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
```
Updates just the user data (e.g., after fetching current user).

```typescript
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
```
Sets an error message and clears loading state.

```typescript
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    },
```
Clears all auth state and localStorage (used when tokens expire or user logs out).

```typescript
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
    });
  },
```

**What is extraReducers?**
Handles actions defined outside this slice (like async thunks). When `logout` completes (fulfilled), clear the state.

```typescript
export const { setCredentials, setUser, setError, clearAuth } = authSlice.actions;
export default authSlice.reducer;
```
- Export individual action creators for use in components
- Export the reducer as default for the store configuration

**Using Auth Slice in Components:**
```typescript
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCredentials, logout } from '../store/slices/authSlice';

function LoginPage() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, error } = useAppSelector(state => state.auth);
  
  const handleLogin = async (data) => {
    // After successful GraphQL mutation
    dispatch(setCredentials({
      user: data.login.user,
      accessToken: data.login.accessToken,
      refreshToken: data.login.refreshToken,
    }));
  };
  
  const handleLogout = () => {
    dispatch(logout());
  };
}
```

---

## 21.11 Apollo Client Configuration - Connecting to GraphQL

Apollo Client is the bridge between your React components and the GraphQL API. Let's understand each piece.

### apps/web/src/lib/apollo.ts

```typescript
import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  split,
  from,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { getMainDefinition } from '@apollo/client/utilities';
import { createClient } from 'graphql-ws';
```

**Understanding Apollo Imports:**
- `ApolloClient` - The main client class
- `InMemoryCache` - Caches query results in memory
- `createHttpLink` - Creates an HTTP connection to the server
- `split` - Routes requests to different links based on conditions
- `from` - Combines multiple links in sequence
- `setContext` - Modifies request headers
- `onError` - Handles errors globally
- `GraphQLWsLink` - WebSocket connection for subscriptions
- `getMainDefinition` - Parses GraphQL operations
- `createClient` - Creates a WebSocket client

### Understanding Apollo Links

"Links" are like middleware - they intercept requests and can modify them, handle errors, or route them to different destinations.

```
┌─────────────┐     ┌───────────┐     ┌──────────┐     ┌────────┐
│   Request   │ ──▶ │ errorLink │ ──▶ │ authLink │ ──▶ │ http/  │
│ (query/     │     │ (handle   │     │ (add JWT │     │ wsLink │
│  mutation)  │     │  errors)  │     │  header) │     │        │
└─────────────┘     └───────────┘     └──────────┘     └────────┘
```

---

### HTTP Link - The Basic Connection

```typescript
const httpLink = createHttpLink({ uri: '/graphql' });
```

**What This Does:**
- Creates an HTTP link pointing to `/graphql`
- The `/` means it uses the same origin as the current page
- Nginx proxies this to the actual API server

---

### Auth Link - Adding Authentication Headers

```typescript
const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('accessToken');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
      'apollo-require-preflight': 'true',
    },
  };
});
```

**Line-by-Line:**

```typescript
const authLink = setContext((_, { headers }) => {
```
`setContext` creates a link that modifies the request context. The function receives:
- `_` - The GraphQL request (we don't need it)
- `{ headers }` - Current headers from previous links

```typescript
  const token = localStorage.getItem('accessToken');
```
Gets the JWT from localStorage (where we stored it after login).

```typescript
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
```
Returns new headers:
- `...headers` - Keep existing headers
- `authorization` - Add the JWT if we have one (format: "Bearer <token>")

```typescript
      'apollo-require-preflight': 'true',
```
This header tells Apollo Server to accept the request. It's a CSRF protection mechanism.

---

### Error Link - Global Error Handling

```typescript
const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message }) => {
      if (message.includes('Unauthorized') || message.includes('jwt expired')) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    });
  }
});
```

**What This Does:**
- Intercepts ALL GraphQL errors globally
- If the error indicates an expired or invalid token, logs the user out
- `window.location.href = '/login'` - Forces a full page redirect to login

**Why This Matters:**
Without this, an expired token would cause errors on every page. The user would see "Unauthorized" errors everywhere. This catches it once and redirects to login.

---

### WebSocket Link - Real-Time Subscriptions

```typescript
const wsLink = new GraphQLWsLink(
  createClient({
    url: `ws://${window.location.host}/graphql`,
    connectionParams: () => ({
      authorization: localStorage.getItem('accessToken') 
        ? `Bearer ${localStorage.getItem('accessToken')}` 
        : '',
    }),
  })
);
```

**What This Does:**
- Creates a WebSocket connection for subscriptions
- `ws://` is the WebSocket protocol (like `http://` is for HTTP)
- `${window.location.host}` - Uses the current hostname/port
- `connectionParams` - Sends auth when connecting (WebSockets can't use HTTP headers after initial connection)

**Why WebSockets for Subscriptions:**
HTTP is request/response - client asks, server answers. WebSockets are bidirectional - server can push data anytime. Perfect for:
- Real-time chat messages
- Live notifications
- Collaborative features

---

### Split Link - Routing Requests

```typescript
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return definition.kind === 'OperationDefinition' && definition.operation === 'subscription';
  },
  wsLink,
  from([errorLink, authLink, httpLink])
);
```

**What This Does:**
Routes requests to either WebSocket (for subscriptions) or HTTP (for queries/mutations).

```typescript
  ({ query }) => {
    const definition = getMainDefinition(query);
    return definition.kind === 'OperationDefinition' && definition.operation === 'subscription';
  },
```
This is the "test" function:
- Parses the GraphQL operation
- Returns `true` if it's a subscription
- Returns `false` for queries and mutations

```typescript
  wsLink,
  from([errorLink, authLink, httpLink])
```
- If test returns `true` (subscription) → use `wsLink`
- If test returns `false` (query/mutation) → use the HTTP link chain

```typescript
from([errorLink, authLink, httpLink])
```
`from` chains links in sequence:
1. `errorLink` - Handle errors first
2. `authLink` - Add auth headers
3. `httpLink` - Actually send the request

---

### Cache Configuration

```typescript
const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        clubs: { merge(_, incoming) { return incoming; } },
        messages: {
          keyArgs: ['chatRoomId'],
          merge(existing = [], incoming, { args }) {
            return args?.offset === 0 ? incoming : [...existing, ...incoming];
          },
        },
      },
    },
  },
});
```

**Understanding Apollo Cache:**
Apollo caches query results to avoid unnecessary network requests. Type policies control HOW data is merged.

```typescript
clubs: { merge(_, incoming) { return incoming; } },
```
For the `clubs` query, always replace with new data (don't try to merge with existing).

```typescript
messages: {
  keyArgs: ['chatRoomId'],
  merge(existing = [], incoming, { args }) {
    return args?.offset === 0 ? incoming : [...existing, ...incoming];
  },
},
```
For `messages`:
- `keyArgs: ['chatRoomId']` - Cache separately for each chat room
- `merge` - If offset is 0 (loading fresh), replace. Otherwise, append to existing (for pagination).

---

### Creating the Client

```typescript
export const apolloClient = new ApolloClient({
  link: splitLink,
  cache,
  defaultOptions: { watchQuery: { fetchPolicy: 'cache-and-network' } },
});
```

**What This Does:**
- `link: splitLink` - Use our configured link chain
- `cache` - Use our configured cache
- `defaultOptions: { watchQuery: { fetchPolicy: 'cache-and-network' } }` - Default strategy for queries

**Fetch Policies Explained:**
- `cache-first` - Use cache if available, otherwise fetch (default)
- `cache-and-network` - Return cache immediately, then fetch and update
- `network-only` - Always fetch, ignore cache
- `cache-only` - Only use cache, never fetch
- `no-cache` - Fetch but don't cache

`cache-and-network` is ideal for our app - shows cached data immediately (fast) then updates if stale.

---

## 21.12 Styling with Tailwind CSS

### Understanding Tailwind CSS

Tailwind is a "utility-first" CSS framework. Instead of writing CSS like this:

```css
/* Traditional CSS */
.my-button {
  background-color: blue;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
}
```
```html
<button class="my-button">Click me</button>
```

You use utility classes directly in HTML:

```html
<!-- Tailwind CSS -->
<button class="bg-blue-500 text-white px-4 py-2 rounded">Click me</button>
```

**Why This Approach?**
1. No naming things (no more `.card-wrapper-inner-container`)
2. No CSS file switching
3. Dead CSS is eliminated automatically
4. Consistent design tokens (spacing, colors) built-in

### Tailwind Class Naming Convention

```
{property}-{modifier}-{value}

Examples:
bg-red-500      → background-color: red (500 intensity)
text-xl         → font-size: extra-large
px-4            → padding-left/right: 1rem (4 × 0.25rem)
py-2            → padding-top/bottom: 0.5rem
rounded-lg      → border-radius: large
hover:bg-red-600 → on hover, background-color: darker red
md:flex         → at medium breakpoint, display: flex
```

### apps/web/src/styles/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**What These Directives Do:**
- `@tailwind base` - Injects Tailwind's base styles (CSS reset, default styles)
- `@tailwind components` - Injects component classes (none by default, but you can add)
- `@tailwind utilities` - Injects all utility classes (the main Tailwind magic)

### Custom Components Layer

Tailwind lets you define reusable component classes:

```css
@layer components {
  .btn {
    @apply px-4 py-2 font-medium rounded-lg transition-colors duration-200;
    @apply focus:outline-none focus:ring-2 focus:ring-offset-2;
  }
  
  .btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-700;
    @apply focus:ring-primary-500;
  }
  
  .btn-accent {
    @apply bg-accent-500 text-white hover:bg-accent-600;
    @apply focus:ring-accent-400;
  }
}
```

**What `@apply` Does:**
Composes utility classes into a single class. Now instead of:
```html
<button class="px-4 py-2 font-medium rounded-lg bg-primary-600 text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
```
You write:
```html
<button class="btn btn-primary">
```

### Custom Utilities Layer

```css
@layer utilities {
  .perspective-1000 {
    perspective: 1000px;
  }
  
  .transform-style-3d {
    transform-style: preserve-3d;
  }
  
  .backface-hidden {
    backface-visibility: hidden;
  }
}
```

These add utilities Tailwind doesn't include by default - needed for 3D transforms on the landing page.

### CSS Custom Properties (Variables)

```css
:root {
  /* Fluid typography */
  --fs-sm: clamp(0.8rem, 0.17vw + 0.76rem, 0.89rem);
  --fs-base: clamp(1rem, 0.34vw + 0.91rem, 1.19rem);
  --fs-md: clamp(1.25rem, 0.61vw + 1.1rem, 1.58rem);
  --fs-lg: clamp(1.56rem, 1vw + 1.31rem, 2.11rem);
  --fs-xl: clamp(1.95rem, 1.56vw + 1.56rem, 2.81rem);
  --fs-xxl: clamp(2.44rem, 2.38vw + 1.85rem, 3.75rem);
}
```

**What `clamp()` Does:**
`clamp(minimum, preferred, maximum)` provides responsive sizing:
- Never smaller than minimum
- Preferred scales with viewport
- Never larger than maximum

Example: `clamp(1rem, 0.34vw + 0.91rem, 1.19rem)`
- Minimum: 1rem (16px)
- Preferred: Scales with viewport width
- Maximum: 1.19rem (~19px)

### Responsive Design in Tailwind

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
```

Breakpoint prefixes:
- (no prefix) - Mobile first (default)
- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+
- `xl:` - 1280px+
- `2xl:` - 1536px+

### State Variants

```html
<button class="bg-blue-500 hover:bg-blue-700 active:bg-blue-800 focus:ring-2 disabled:opacity-50">
```

- `hover:` - On mouse hover
- `active:` - When clicked/pressed
- `focus:` - When focused (keyboard navigation)
- `disabled:` - When disabled attribute present
- `group-hover:` - When parent `.group` is hovered

### Dark Mode

```html
<div class="bg-white dark:bg-gray-900">
```

The `dark:` prefix applies styles when the page is in dark mode.

---

# Part 22: Asset Files Reference

## Images to Copy from example/assets/ to apps/web/public/assets/

| Filename | Purpose |
|----------|---------|
| `clubsNowLogo.png` | Main application logo |
| `chess.png` | Chess Club cover image |
| `modelUN.png` | Model UN Club cover image |
| `deca.png` | DECA Club cover image |
| `cyberpatriot.png` | CyberPatriots Club cover image |
| `GSA.png` | Gay-Straight Alliance cover image |
| `GirlsWhoCode.jpg` | Girls Who Code cover image |
| `artHistoryClub.jpg` | Art History Club cover image |
| `photography.png` | Photography Club cover image |
| `debateClub.png` | Debate Club cover image |
| `scienceOlympiad.png` | Science Olympiad cover image |
| `drama.png` | Drama Club cover image |
| `codingClub.png` | Coding Club cover image (also used as fallback) |
| `robotics.png` | Robotics Club cover image |
| `environmentalClub.png` | Environmental Club cover image |
| `mathClub.png` | Math Club cover image |
| `ltlogo.png` | Lake Travis High School logo (for seeded institution) |

## Migration Instructions

1. Create the assets directory: `mkdir -p apps/web/public/assets`
2. Copy all images: `cp example/assets/* apps/web/public/assets/`
3. Ensure the files are accessible at `/assets/filename.ext` in the browser

---

# Part 23: How Everything Connects - The Complete Picture

Now that you've seen all the individual pieces, let's understand how they work together.

## The Request-Response Cycle

When a user clicks "Join Club" on the frontend, here's everything that happens:

### Step 1: User Action in Browser

```typescript
// ClubDetail.tsx
const [requestToJoin] = useMutation(REQUEST_TO_JOIN_CLUB);

const handleJoinClick = async () => {
  await requestToJoin({ variables: { clubId: club.id } });
};
```

### Step 2: Apollo Client Sends Request

1. Apollo reads the `REQUEST_TO_JOIN_CLUB` GraphQL mutation
2. `authLink` adds the JWT from localStorage to headers
3. `httpLink` sends HTTP POST to `/graphql`

```
POST /graphql
Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR...
  Content-Type: application/json
Body:
  {"query": "mutation RequestToJoinClub($clubId: ID!) {...}", "variables": {"clubId": "abc123"}}
```

### Step 3: Nginx Proxies Request

```nginx
location /graphql {
    proxy_pass http://api:4000;
}
```
Nginx routes `/graphql` to the API container on port 4000.

### Step 4: NestJS Receives Request

1. Express (underlying NestJS) receives the HTTP request
2. Apollo Server parses the GraphQL operation
3. Finds the resolver method for `requestToJoinClub` mutation

### Step 5: Guards Execute

```typescript
@Mutation(() => ClubMember)
@UseGuards(JwtAuthGuard)
requestToJoinClub(...) { }
```

1. `JwtAuthGuard.canActivate()` runs
2. Extracts JWT from Authorization header
3. Calls `JwtStrategy.validate()` which verifies signature
4. If valid, attaches `user` to request
5. If invalid, throws `UnauthorizedException` (401)

### Step 6: Resolver Executes

```typescript
@Mutation(() => ClubMember)
@UseGuards(JwtAuthGuard)
requestToJoinClub(
  @Args('clubId', { type: () => ID }) clubId: string,
  @CurrentUser() user: User,
) {
  return this.clubsService.requestToJoin(clubId, user.id);
}
```

1. `@Args('clubId')` extracts `clubId` from GraphQL variables
2. `@CurrentUser()` extracts user from request (set by guard)
3. Calls service method with the data

### Step 7: Service Executes Business Logic

```typescript
async requestToJoin(clubId: string, userId: string): Promise<ClubMember> {
  // Check if already a member
  const existingMember = await this.clubMemberRepository.findOne({
    where: { clubId, userId },
  });
  
  if (existingMember) {
    throw new BadRequestException('Already a member or request pending');
  }
  
  // Create new membership with PENDING status
  const member = this.clubMemberRepository.create({
    clubId,
    userId,
    role: ClubMemberRole.MEMBER,
    status: MembershipStatus.PENDING,
    requestedAt: new Date(),
  });
  
  return this.clubMemberRepository.save(member);
}
```

### Step 8: TypeORM Writes to Database

```sql
INSERT INTO club_members (id, club_id, user_id, role, status, requested_at)
VALUES ('uuid-here', 'abc123', 'user-456', 'MEMBER', 'PENDING', NOW());
```

### Step 9: Response Returns

The saved entity flows back up:
1. Service returns `ClubMember` entity
2. Resolver returns it to Apollo Server
3. Apollo Server serializes to JSON based on GraphQL selection
4. NestJS sends HTTP response
5. Nginx proxies response to browser
6. Apollo Client receives and caches response
7. React component re-renders with new data

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER                                  │
├─────────────────────────────────────────────────────────────────┤
│  React Component                                                 │
│       │                                                          │
│       ▼                                                          │
│  useMutation(REQUEST_TO_JOIN)  ──▶  Apollo Client               │
│       │                                  │                       │
│       │◀──────── Response ◀──────────────┘                       │
│       │                                                          │
│       ▼                                                          │
│  Update UI / Show Toast                                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ HTTP/GraphQL
┌─────────────────────────────────────────────────────────────────┐
│                          NGINX                                   │
│                    (Reverse Proxy)                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       NESTJS API                                 │
├─────────────────────────────────────────────────────────────────┤
│  Apollo Server (GraphQL)                                         │
│       │                                                          │
│       ▼                                                          │
│  JwtAuthGuard ──▶ JwtStrategy ──▶ Validate Token                │
│       │                                                          │
│       ▼                                                          │
│  Resolver (requestToJoinClub)                                    │
│       │                                                          │
│       ▼                                                          │
│  Service (ClubsService.requestToJoin)                           │
│       │                                                          │
│       ▼                                                          │
│  Repository (ClubMemberRepository.save)                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ SQL
┌─────────────────────────────────────────────────────────────────┐
│                         MYSQL                                    │
│                (club_members table)                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## The Authentication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│  1. LOGIN                                                         │
│                                                                   │
│  User enters email/password → Frontend sends mutation:            │
│                                                                   │
│  mutation Login($input: LoginInput!) {                           │
│    login(input: $input) {                                        │
│      accessToken, refreshToken, user { ... }                     │
│    }                                                              │
│  }                                                                │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  2. BACKEND VALIDATES                                             │
│                                                                   │
│  AuthService.login()                                              │
│    → findByEmail() → validatePassword() → generateTokens()       │
│                                                                   │
│  Returns: { accessToken, refreshToken, user }                    │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  3. FRONTEND STORES                                               │
│                                                                   │
│  dispatch(setCredentials({ user, accessToken, refreshToken }))   │
│    → Saves to Redux store                                         │
│    → Saves to localStorage                                        │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  4. SUBSEQUENT REQUESTS                                           │
│                                                                   │
│  Apollo authLink reads token from localStorage                    │
│  Adds to every request: Authorization: Bearer <token>            │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  5. BACKEND VERIFIES                                              │
│                                                                   │
│  JwtAuthGuard → JwtStrategy.validate()                           │
│    → Verify signature with JWT_SECRET                             │
│    → Extract user ID from payload                                 │
│    → Attach user to request                                       │
└──────────────────────────────────────────────────────────────────┘
```

---

## File Organization Pattern

Every feature follows the same pattern:

```
feature/
├── feature.module.ts      # Wires everything together
├── feature.entity.ts      # Database table + GraphQL type
├── feature.service.ts     # Business logic
├── feature.resolver.ts    # GraphQL handlers
├── dto/
│   ├── create-feature.input.ts   # Input for create mutation
│   └── update-feature.input.ts   # Input for update mutation
```

**Why This Pattern?**
- **Predictable** - You always know where to find things
- **Testable** - Each layer can be tested independently
- **Maintainable** - Changes in one layer don't affect others
- **Scalable** - Add new features by copying the pattern

---

## Common Operations Quick Reference

### Create Something

```typescript
// Frontend: Call mutation
const [createClub] = useMutation(CREATE_CLUB);
await createClub({ variables: { input: { name, description } } });

// Backend: Resolver → Service → Repository
@Mutation(() => Club)
createClub(@Args('input') input: CreateClubInput) {
  return this.clubsService.create(input);
}

// Service
create(input: CreateClubInput): Promise<Club> {
  const club = this.clubRepository.create(input);
  return this.clubRepository.save(club);
}
```

### Read Something

```typescript
// Frontend: Call query
const { data, loading } = useQuery(GET_CLUB, { variables: { id } });

// Backend: Resolver → Service → Repository
@Query(() => Club)
club(@Args('id') id: string) {
  return this.clubsService.findOne(id);
}

// Service
findOne(id: string): Promise<Club> {
  return this.clubRepository.findOne({ where: { id }, relations: ['members'] });
}
```

### Update Something

```typescript
// Frontend
const [updateClub] = useMutation(UPDATE_CLUB);
await updateClub({ variables: { id, input: { name: newName } } });

// Backend
@Mutation(() => Club)
updateClub(@Args('id') id: string, @Args('input') input: UpdateClubInput) {
  return this.clubsService.update(id, input);
}

// Service
async update(id: string, input: UpdateClubInput): Promise<Club> {
  await this.clubRepository.update(id, input);
  return this.findOne(id);
}
```

### Delete Something

```typescript
// Frontend
const [deleteClub] = useMutation(DELETE_CLUB);
await deleteClub({ variables: { id } });

// Backend
@Mutation(() => Boolean)
deleteClub(@Args('id') id: string) {
  return this.clubsService.remove(id);
}

// Service
async remove(id: string): Promise<boolean> {
  const result = await this.clubRepository.delete(id);
  return result.affected > 0;
}
```

---

# Conclusion

This guide has covered the complete transformation from a simple static HTML website (the `example` folder) to a full-stack multi-tenant application with:

- **Backend**: NestJS with GraphQL, TypeORM, MySQL, JWT authentication, Google OAuth, real-time subscriptions
- **Frontend**: React with TypeScript, Vite, Apollo Client, Redux Toolkit, Tailwind CSS
- **Infrastructure**: Docker Compose with MySQL, Redis, Nginx reverse proxy
- **Features**: Multi-tenancy, role-based access control, file uploads, approval workflows, real-time chat

**Key Concepts Covered:**
1. How HTTP requests flow through the stack
2. How authentication protects routes
3. How GraphQL differs from REST
4. How TypeORM maps entities to database tables
5. How React components connect to the backend
6. How Redux manages global state
7. How Apollo Client caches and manages GraphQL data
8. How Docker containers work together

The total codebase consists of approximately 130+ files across both frontend and backend, implementing a complete club management platform that any institution can use to organize and manage their student organizations.

**To build this yourself:**
1. Read Part 1-17 to understand the concepts
2. Use Part 18-22 to create each file
3. Reference Part 23 when you need to understand how pieces connect
4. Run `docker-compose up` and start building!
                