# Agentic AI Agent

A full-featured AI agent with web research, document analysis, and professional report generation capabilities.

## Features

- 🔍 **Extensive Web Search**: Comprehensive web research capabilities
- 🌐 **Smart Link Navigation**: Automatically explores and analyzes relevant links
- 📥 **Document Download**: Downloads and processes documents from websites
- 📊 **Content Analysis**: Deep analysis and understanding of gathered content
- 📝 **Professional Reports**: Generates detailed, well-structured reports
- 💻 **Cross-Platform**: Available as web app and Windows desktop application

## Quick Start (Web Version)

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Windows Desktop Application

To build the Windows installer:

```bash
npm run package
```

This will create a Windows installer in the `dist` folder.

## Deployment

### Deploy to Vercel

```bash
vercel deploy --prod
```

### Or use the Vercel CLI with token:

```bash
vercel deploy --prod --yes --token YOUR_TOKEN --name agentic-ai
```

## Usage

1. Enter your research request in the input field
2. The agent will:
   - Search the web for relevant information
   - Click and explore all relevant links
   - Download documents and analyze content
   - Generate a professional report
3. Download the report using the "Download Report" button

## Technologies

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Desktop**: Electron
- **Web Scraping**: Cheerio, Puppeteer
- **Document Processing**: pdf-parse, mammoth
- **Report Generation**: Markdown, jsPDF

## License

MIT
