# Building the Windows Desktop Application

## Prerequisites

1. **Install Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Install Git** (optional, for cloning)
   - Download from: https://git-scm.com/

## Build Instructions

### Step 1: Install Dependencies

Open Command Prompt or PowerShell and navigate to the project directory:

```bash
cd path\to\agentic-ai-agent
npm install
```

### Step 2: Build the Next.js Application

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Step 3: Build the Windows Installer

```bash
npm run package
```

This command will:
- Build the Next.js application
- Package it with Electron
- Create a Windows installer (.exe) in the `dist` folder

The process takes 5-10 minutes depending on your computer speed.

### Step 4: Find Your Installer

After the build completes, navigate to the `dist` folder:

```
dist\Agentic AI Agent Setup 1.0.0.exe
```

## Installing the Application

1. Double-click the `.exe` file in the `dist` folder
2. Follow the installation wizard
3. Choose your installation directory (default: `C:\Program Files\Agentic AI Agent`)
4. Click "Install"
5. Launch from Start Menu or Desktop shortcut

## Running the Desktop App

### Starting the Local Server (Required)

The Electron app connects to a local Next.js server. You need to start it first:

```bash
npm start
```

This starts the server on http://localhost:3000

### Then Launch the Desktop App

- From Start Menu: Search for "Agentic AI Agent"
- From Desktop: Double-click the shortcut
- From command line: Run the installed .exe

## Troubleshooting

### Build Errors

**Issue**: "electron-builder not found"
```bash
npm install electron-builder --save-dev
```

**Issue**: Build fails with Python errors
- Install Windows Build Tools: `npm install --global windows-build-tools`

### Runtime Errors

**Issue**: App shows blank screen
- Make sure `npm start` is running
- Check that port 3000 is not blocked by firewall

**Issue**: "Cannot connect to server"
- Start the Next.js server first: `npm start`
- Wait for "Ready on http://localhost:3000"
- Then launch the Electron app

## Creating a Standalone Version

To create a truly standalone version that doesn't require `npm start`:

1. Edit `main.js` to start an embedded server
2. Use `next start` as a child process
3. Bundle the entire `.next` folder with Electron

This is more complex and recommended for advanced users only.

## Distribution

To distribute your app to other users:

1. Share the installer file from the `dist` folder
2. Users run the installer on their Windows 11 PC
3. They must also have the server running (`npm start`)

For a better user experience, consider:
- Creating a startup script that launches both server and app
- Packaging as a single executable with embedded server
- Deploying server component separately (see online version)

## File Structure

```
agentic-ai-agent/
├── dist/                    # Build output (installers)
├── .next/                   # Next.js build output
├── app/                     # Next.js app directory
├── public/                  # Static assets
├── main.js                  # Electron main process
├── package.json             # Dependencies and scripts
└── BUILD_WINDOWS.md         # This file
```

## Alternative: Use Online Version

Instead of building for Windows, you can use the online version:

**https://agentic-aa873813.vercel.app**

No installation required! Works in any browser on Windows 11.
