import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Plus, Send, Menu, MessageSquare, Lightbulb, AlertCircle, Scale, Sun, Moon } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatInterfaceProps {
  session: any;
  onSignOut: () => void;
}

export function ChatInterface({ session, onSignOut }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Load theme preference from localStorage on mount
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kenyan-law-tutor-theme');
      return saved === 'dark';
    }
    return false;
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('kenyan-law-tutor-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d5e79357/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({ message: userMessage.content }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`h-screen flex transition-colors duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
      {/* Sidebar */}
      <div className={`w-64 transition-colors duration-300 ${isDarkMode ? 'bg-black border-white' : 'bg-gray-50 border-gray-200'} border-r flex flex-col`}>
        {/* New Chat Button */}
        <div className="p-3">
          <Button
            variant="outline"
            className={`w-full justify-start gap-2 transition-colors duration-300 ${isDarkMode ? 'bg-black border-white text-white hover:bg-gray-900' : 'border-gray-300 text-gray-900 hover:bg-gray-100'}`}
            onClick={() => setMessages([])}
          >
            <Plus className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            New Chat
          </Button>
        </div>

        {/* Chat History Section */}
        <div className="flex-1 overflow-y-auto px-3">
          <div className="mb-4">
            <h3 className={`text-xs px-2 mb-2 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>This Month (June)</h3>
            <div className="space-y-1">
              {messages.length > 0 && (
                <button className={`w-full text-left px-3 py-2 text-sm transition-colors duration-300 ${isDarkMode ? 'text-white hover:bg-gray-900' : 'text-gray-700 hover:bg-gray-100'} rounded-md flex items-start gap-2`}>
                  <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                  <span className="line-clamp-1">Current conversation</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* User Menu */}
        <div className={`border-t p-3 transition-colors duration-300 ${isDarkMode ? 'border-white' : 'border-gray-200'}`}>
          <button
            onClick={onSignOut}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors duration-300 ${isDarkMode ? 'hover:bg-gray-900' : 'hover:bg-gray-100'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'}`}>
              <span className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                {session?.user?.user_metadata?.name?.[0]?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 text-left">
              <div className={`text-sm transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {session?.user?.user_metadata?.name || 'User'}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className={`border-b px-4 py-3 flex items-center justify-end transition-colors duration-300 ${isDarkMode ? 'border-white' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3">
            {isDarkMode ? <Moon className="w-5 h-5 text-white transition-colors duration-300" /> : <Sun className="w-5 h-5 text-black transition-colors duration-300" />}
            <Switch
              checked={isDarkMode}
              onCheckedChange={setIsDarkMode}
            />
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-[rgba(0,0,0,0.84)]">
          <div className="max-w-3xl mx-auto px-4 py-8">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center min-h-[60vh]">
                {/* Suggestion Cards */}
                <div className="grid grid-cols-3 gap-4 w-full max-w-4xl mb-12">
                  {/* Example Card */}
                  <Card className={`p-5 border cursor-pointer transition-colors duration-300 ${isDarkMode ? 'bg-black border-white hover:bg-gray-900' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${isDarkMode ? 'bg-purple-900' : 'bg-purple-100'}`}>
                      <Lightbulb className={`w-5 h-5 transition-colors duration-300 ${isDarkMode ? 'text-purple-300' : 'text-purple-600'}`} />
                    </div>
                    <h3 className={`text-sm mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-black'}`}>Example Questions</h3>
                    <div className={`space-y-2 text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <p>"Explain Article 22 of the Kenyan Constitution"</p>
                      <p>"What are the rights of an accused person in Kenya?"</p>
                      <p>"How does impeachment work in Kenya?"</p>
                      <p>"What is the role of Parliament in Kenya?"</p>
                    </div>
                  </Card>

                  {/* Capabilities Card */}
                  <Card className={`p-5 border cursor-pointer transition-colors duration-300 ${isDarkMode ? 'bg-black border-white hover:bg-gray-900' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${isDarkMode ? 'bg-pink-900' : 'bg-pink-100'}`}>
                      <MessageSquare className={`w-5 h-5 transition-colors duration-300 ${isDarkMode ? 'text-pink-300' : 'text-pink-600'}`} />
                    </div>
                    <h3 className={`text-sm mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-black'}`}>What This AI Does</h3>
                    <div className={`space-y-2 text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <p>Explains Kenyan laws in plain, simple language</p>
                      <p>Answers questions about the Constitution</p>
                      <p>Provides real-world examples of legal concepts</p>
                      <p>Clarifies rights, legal processes, and procedures</p>
                      <p>Helps students and citizens understand the law</p>
                    </div>
                  </Card>

                  {/* Limitation Card */}
                  <Card className={`p-5 border cursor-pointer transition-colors duration-300 ${isDarkMode ? 'bg-black border-white hover:bg-gray-900' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${isDarkMode ? 'bg-red-900' : 'bg-red-100'}`}>
                      <AlertCircle className={`w-5 h-5 transition-colors duration-300 ${isDarkMode ? 'text-red-300' : 'text-red-600'}`} />
                    </div>
                    <h3 className={`text-sm mb-3 transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-black'}`}>Important Limitations</h3>
                    <div className={`space-y-2 text-xs transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <p>Not a substitute for professional legal advice</p>
                      <p>Cannot represent you in court or legal matters</p>
                      <p>Provides educational explanations only</p>
                      <p>Does not give legal rulings or decide cases</p>
                      <p>Always consult a licensed lawyer for legal decisions</p>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-6 ${
                  message.role === 'user' ? 'flex justify-end' : 'flex justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] transition-colors duration-300 ${
                    message.role === 'user'
                      ? isDarkMode 
                        ? 'bg-gray-900 text-white rounded-2xl px-4 py-3'
                        : 'bg-gray-100 text-black rounded-2xl px-4 py-3'
                      : isDarkMode
                        ? 'text-white'
                        : 'text-black'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start mb-6">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className={`border-t px-4 py-4 transition-colors duration-300 ${isDarkMode ? 'border-white' : 'border-gray-200'}`}>
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Send a new message"
                className={`w-full pr-12 py-6 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-300 ${isDarkMode ? 'bg-black text-white border-white placeholder:text-gray-400' : 'border-gray-300 text-black'}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg w-10 h-10"
              >
                <Send className="w-4 h-4 text-white" />
              </Button>
            </form>
            <p className={`text-xs text-center mt-3 transition-colors duration-300 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Say "Hi" Box
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}