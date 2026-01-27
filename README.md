# MineThree: A Voxel World in your Browser

MineThree is a lightweight, browser-based voxel game inspired by Minecraft, built from scratch using modern web technologies. It showcases the power of the React and Three.js ecosystem for creating interactive 3D experiences directly on the web.

<p align="center">
  <img src="./screenshots/demo.png" alt="Project screenshot" />
</p>

## Features

- **Infinite World**: The ground plane dynamically follows the player, creating the illusion of an endless world.
- **First-Person Controls**: Classic WASD movement, spacebar to jump, and shift to run, with pointer lock for an immersive experience.
- **Block System**: Place (right-click) and remove (left-click) blocks to build anything you can imagine. Blocks can be placed on the ground or adjacent to other blocks.
- **9 Block Types**: A hotbar with 9 different textures (dirt, wood, stone, etc.) selectable with keys `1` through `9`.
- **Dynamic Day/Night Cycle**: A fully operational celestial system with a sun, moon, and stars. The game time is accelerated, allowing for multiple cycles within a real-world hour.
- **World Persistence**: Your creations and last known position are automatically saved to your browser's `localStorage`, so you can pick up right where you left off.

## Tech Stack

- **Vite**: Next-generation frontend tooling for a blazing-fast development experience.
- **React**: For building the user interface and managing component state.
- **Three.js** & **@react-three/fiber**: A powerful 3D graphics library and its React renderer.
- **@react-three/drei**: A collection of useful helpers and abstractions for R3F.
- **@react-three/cannon**: Physics engine integration for React Three Fiber.
- **Zustand**: A small, fast, and scalable state-management solution.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- Node.js (v24.x or higher recommended)
- npm (or a compatible package manager like yarn or pnpm)

## Installation & Setup

1.  **Clone the repository** to your local machine.

2.  **Install the dependencies**:

    ```bash
    npm install
    ```

3.  **Start the development server**:

    ```bash
    npm run dev
    ```

4.  **Open your browser** and navigate to `http://localhost:5173` (or the address provided in your terminal). Click on the screen to lock the pointer and start playing.

## Controls

- **Move**: `W`, `A`, `S`, `D`
- **Jump**: `Space`
- **Run**: `Shift`
- **Remove Block**: `Left-Click`
- **Place Block**: `Right-Click`
- **Select Block Type**: `1` - `9`
- **Reset World**: `R`

## License

This project is for educational and demonstration purposes. Feel free to fork, modify, and learn from it. Licensed under GPLv3.
