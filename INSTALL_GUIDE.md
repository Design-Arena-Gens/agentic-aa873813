# Installation Guide for Agentic AI Agent

## For Windows 11 Desktop Installation

### Option 1: Download Pre-built Installer (Recommended)

1. Download the latest `.exe` installer from the releases page
2. Double-click the installer file
3. Follow the installation wizard
4. Choose installation directory (default: C:\Program Files\Agentic AI Agent)
5. Click "Install"
6. Launch the application from the Start Menu or Desktop shortcut

### Option 2: Build from Source

**Prerequisites:**
- Node.js 18+ ([Download](https://nodejs.org/))
- Git ([Download](https://git-scm.com/))

**Steps:**

1. Clone the repository:
```bash
git clone <repository-url>
cd agentic-ai-agent
```

2. Install dependencies:
```bash
npm install
```

3. Build the Windows application:
```bash
npm run build
npm run package
```

4. Find the installer in the `dist` folder
5. Run the installer to install on your Windows 11 PC

## For Online Web Version

Simply visit: **https://agentic-aa873813.vercel.app**

No installation required! Use it directly in your web browser.

## System Requirements

### Desktop Version (Windows 11)
- Windows 11 (64-bit)
- 4GB RAM minimum (8GB recommended)
- 500MB free disk space
- Internet connection for web research features

### Web Version
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection
- No installation required

## First Time Setup

1. Launch the application (desktop) or open the website (online)
2. You'll see the main interface with a chat input
3. Enter your research request
4. The AI agent will automatically:
   - Search the web
   - Analyze content
   - Download relevant documents
   - Generate a professional report

## Usage Examples

Try asking:
- "Research the latest developments in artificial intelligence"
- "Find and analyze information about climate change solutions"
- "Gather data on electric vehicle market trends"
- "Research best practices for cybersecurity in 2024"

## Troubleshooting

### Desktop Version
- **Won't start**: Run as administrator
- **Slow performance**: Close other applications, check internet connection
- **Update available**: Download latest version from releases page

### Web Version
- **Not loading**: Check internet connection, try different browser
- **Slow responses**: Server may be busy, please wait or retry

## Support

For issues, questions, or feedback, please open an issue on the GitHub repository.

## Uninstallation (Desktop)

1. Open Windows Settings
2. Go to Apps > Installed Apps
3. Find "Agentic AI Agent"
4. Click "Uninstall"
5. Follow the prompts

## Privacy & Data

- All processing happens in real-time
- No user data is permanently stored
- Research results are temporary and session-based
- Web searches are conducted through standard web APIs
