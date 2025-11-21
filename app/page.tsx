'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Search,
  Download,
  FileText,
  Globe,
  Cpu,
  CheckCircle,
  Loader,
  AlertCircle,
  Send,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

interface ResearchResult {
  url: string;
  title: string;
  content: string;
  downloaded?: boolean;
}

interface AgentStatus {
  stage: string;
  progress: number;
  details: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [agentStatus, setAgentStatus] = useState<AgentStatus | null>(null);
  const [researchResults, setResearchResults] = useState<ResearchResult[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setAgentStatus({ stage: 'Initializing', progress: 0, details: 'Starting agent...' });

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: input }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));

                if (data.type === 'status') {
                  setAgentStatus(data.status);
                } else if (data.type === 'research') {
                  setResearchResults(prev => [...prev, data.result]);
                } else if (data.type === 'content') {
                  assistantMessage += data.content;
                  setMessages(prev => {
                    const newMessages = [...prev];
                    const lastMessage = newMessages[newMessages.length - 1];
                    if (lastMessage?.role === 'assistant') {
                      lastMessage.content = assistantMessage;
                    } else {
                      newMessages.push({
                        role: 'assistant',
                        content: assistantMessage,
                        timestamp: new Date(),
                      });
                    }
                    return newMessages;
                  });
                } else if (data.type === 'complete') {
                  setAgentStatus(null);
                }
              } catch (e) {
                console.error('Parse error:', e);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'system',
        content: 'Error: Failed to communicate with the agent. Please try again.',
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
      setAgentStatus(null);
    }
  };

  const downloadReport = () => {
    const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant');
    if (!lastAssistantMessage) return;

    const blob = new Blob([lastAssistantMessage.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearChat = () => {
    setMessages([]);
    setResearchResults([]);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Agentic AI Agent</h1>
                <p className="text-sm text-gray-300">Advanced Research & Analysis</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={downloadReport}
                disabled={messages.filter(m => m.role === 'assistant').length === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Report</span>
              </button>
              <button
                onClick={clearChat}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Messages */}
              <div className="h-[600px] overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Cpu className="w-16 h-16 text-purple-400 mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome to Agentic AI</h2>
                    <p className="text-gray-300 max-w-md">
                      Your advanced AI agent for web research, document analysis, and professional report generation.
                      Ask me anything!
                    </p>
                  </div>
                )}

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : message.role === 'system'
                          ? 'bg-red-500/20 border border-red-500/50 text-red-200'
                          : 'bg-white/20 backdrop-blur text-white'
                      }`}
                    >
                      <div className="flex items-start justify-between space-x-2">
                        <div className="prose prose-invert max-w-none flex-1">
                          {message.role === 'assistant' ? (
                            <div
                              className="whitespace-pre-wrap"
                              dangerouslySetInnerHTML={{
                                __html: message.content.replace(/\n/g, '<br/>')
                              }}
                            />
                          ) : (
                            <p className="whitespace-pre-wrap">{message.content}</p>
                          )}
                        </div>
                        {message.role === 'assistant' && (
                          <button
                            onClick={() => copyToClipboard(message.content)}
                            className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {agentStatus && (
                  <div className="flex justify-start">
                    <div className="bg-white/20 backdrop-blur rounded-2xl px-4 py-3 max-w-[80%]">
                      <div className="flex items-center space-x-3">
                        <Loader className="w-5 h-5 text-blue-400 animate-spin" />
                        <div>
                          <p className="text-white font-medium">{agentStatus.stage}</p>
                          <p className="text-sm text-gray-300">{agentStatus.details}</p>
                          <div className="mt-2 w-48 bg-white/10 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${agentStatus.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 bg-black/30 border-t border-white/10">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter your research request..."
                    disabled={loading}
                    className="flex-1 px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-200 flex items-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Capabilities */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Cpu className="w-5 h-5 mr-2" />
                Agent Capabilities
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Search className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Web Research</p>
                    <p className="text-sm text-gray-300">Extensive web search and analysis</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Link Navigation</p>
                    <p className="text-sm text-gray-300">Click and explore all relevant links</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Download className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Document Download</p>
                    <p className="text-sm text-gray-300">Download and analyze documents</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <FileText className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Report Generation</p>
                    <p className="text-sm text-gray-300">Professional analysis reports</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Research Results */}
            {researchResults.length > 0 && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  Research Results ({researchResults.length})
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {researchResults.map((result, index) => (
                    <div key={index} className="bg-white/10 rounded-lg p-3">
                      <div className="flex items-start justify-between space-x-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-medium text-sm truncate">{result.title}</p>
                          <p className="text-xs text-gray-400 truncate">{result.url}</p>
                        </div>
                        <a
                          href={result.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 text-blue-400" />
                        </a>
                      </div>
                      {result.downloaded && (
                        <div className="flex items-center space-x-1 mt-1">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span className="text-xs text-green-400">Downloaded</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-white mb-4">System Status</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Agent Status</span>
                  <span className={`flex items-center space-x-1 ${loading ? 'text-yellow-400' : 'text-green-400'}`}>
                    {loading ? <Loader className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    <span className="text-sm">{loading ? 'Working' : 'Ready'}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Messages</span>
                  <span className="text-white">{messages.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Sources Found</span>
                  <span className="text-white">{researchResults.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
