# 🐸 Lily Pad
<img width="1062" height="862" alt="image" src="https://github.com/user-attachments/assets/89e4581a-e309-41b6-a7b5-03a3e62829d8" />

## 🌱 About

Lily Pad is a desktop sticky notes application made especially for my girlfriend. this project was created to give her a cute little space on her desktop to write down reminders, organize thoughts, and keep track of little things throughout her day.

It's a small personal project made to bring a little joy to her everyday routine.

## ✨ Features

- 🐸 **Cute Frog-Themed UI** – A playful interface inspired by frogs and ponds.
- 📝 **Create Sticky Notes** – Quickly create individual sticky notes.
- 💾 **Persistent Notes** – Save your notes so they remain available after restarting the app.
- 🪟 **Floating Note Windows** – Keep your sticky notes visible while working on other things.
- 🗑️ **Delete Notes** – Remove notes you no longer need.

## 🛠️ Built With

- **Electron.js** – Desktop application framework
- **JavaScript** – Application logic
- **HTML5** – User interface structure
- **CSS3** – Styling and custom UI
- **Node.js** – Runtime environment

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git (optional, for cloning the repository)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/lily-pad.git
   ```

2. Navigate to the project directory:

   ```bash
   cd lily-pad
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm run dev
   ```

## 📦 Building the Application

To package Lily Pad for Windows 64-bit, run:

```bash
npx @electron/packager . LilyPad --platform=win32 --arch=x64
```

The packaged application will be generated in a folder named:

```text
LilyPad-win32-x64
```

Open `LilyPad.exe` to launch the application.

## 📁 Project Structure

```text
lily-pad/
├── assets/          # Images and visual assets
├── renderer/        # Frontend files
│   ├── index.html
│   ├── main.js
│   └── style.css
├── index.js         # Electron main process
├── preload.js       
├── package.json
└── README.md
```

---

**If you find Lily Pad interesting, feel free to ⭐ the repository!**
