import React, { useState } from 'react';
import { Search, Book, Box, MessageSquare, Image as ImageIcon, ChevronRight, Send, Loader2, Sparkles, Settings as SettingsIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { concepts, buildingBlocks, ultimateGuide } from './data/gdscriptData';
import { chatWithGemini, getImageModel } from './lib/gemini';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import SettingsModal from './components/SettingsModal';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type View = 'ultimate-guide' | 'guide' | 'blocks' | 'chat' | 'image' | 'download';

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('ultimate-guide');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Image state
  const [imagePrompt, setImagePrompt] = useState('');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const filteredConcepts = concepts.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.titleBangla.includes(searchQuery) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? c.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const filteredBlocks = buildingBlocks.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.nameBangla.includes(searchQuery) ||
    b.usage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(concepts.map(c => c.category)));

  const handleSendMessage = async () => {
    if (!navigator.onLine) {
      setChatMessages(prev => [...prev, { role: 'ai', text: 'দুঃখিত, AI চ্যাটবট ব্যবহারের জন্য ইন্টারনেট সংযোগ প্রয়োজন। আপনার ইন্টারনেট চেক করুন।' }]);
      return;
    }
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsChatLoading(true);
    try {
      const response = await chatWithGemini(userMsg, []);
      setChatMessages(prev => [...prev, { role: 'ai', text: response || 'দুঃখিত, আমি উত্তর দিতে পারছি না।' }]);
    } catch (error) {
      console.error(error);
      setChatMessages(prev => [...prev, { role: 'ai', text: 'একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।' }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!navigator.onLine) {
      alert('ইমেজ জেনারেট করার জন্য ইন্টারনেট সংযোগ প্রয়োজন।');
      return;
    }
    if (!imagePrompt.trim()) return;
    setIsImageLoading(true);
    try {
      const ai = await getImageModel();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: imagePrompt }] },
        config: {
          imageConfig: {
            imageSize: imageSize
          }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes("Requested entity was not found")) {
        alert("API Key selection failed. Please select a valid key.");
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsImageLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-ink text-bg p-6 flex flex-col gap-8 border-r border-line">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Box className="text-neon" />
            <h1 className="text-xl font-bold tracking-tighter uppercase">Godot Bangla</h1>
          </div>
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 hover:bg-white/10 rounded transition-colors md:hidden"
          >
            <SettingsIcon size={20} />
          </button>
        </div>
        
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => { setCurrentView('ultimate-guide'); setSearchQuery(''); }}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'ultimate-guide' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <Sparkles size={20} className="text-neon" />
            <span className="font-bold">Ultimate Guide (A-Z)</span>
          </button>
          <button 
            onClick={() => { setCurrentView('guide'); setSearchQuery(''); }}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'guide' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <Book size={20} />
            <span>GDScript Reference</span>
          </button>
          <button 
            onClick={() => { setCurrentView('blocks'); setSearchQuery(''); }}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'blocks' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <Box size={20} />
            <span>Node Reference</span>
          </button>
          <button 
            onClick={() => setCurrentView('chat')}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'chat' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <MessageSquare size={20} />
            <span>AI Chatbot (Online)</span>
          </button>
          <button 
            onClick={() => setCurrentView('image')}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'image' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <ImageIcon size={20} />
            <span>AI Image Gen (Online)</span>
          </button>
          <button 
            onClick={() => setCurrentView('download')}
            className={cn(
              "flex items-center gap-3 p-3 rounded transition-colors text-left",
              currentView === 'download' ? "bg-bg text-ink" : "hover:bg-white/10"
            )}
          >
            <Send size={20} className="rotate-90" />
            <span>How to Download</span>
          </button>
          
          <div className="mt-4 pt-4 border-t border-white/10">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="flex items-center gap-3 p-3 rounded transition-colors text-left w-full hover:bg-white/10"
            >
              <SettingsIcon size={20} />
              <span>Settings / সেটিংস</span>
            </button>
          </div>
        </div>

        <div className="mt-auto space-y-4">
          <div className="p-3 bg-neon/10 border border-neon/30 rounded text-[10px] text-neon uppercase tracking-wider">
            Offline Mode Active
          </div>
          <div className="pt-6 border-t border-white/10 opacity-50 text-[10px] uppercase tracking-widest">
            Godot 4.6 • GDScript 2.0
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8 bg-bg/30">
        <AnimatePresence mode="wait">
          {currentView === 'ultimate-guide' && (
            <motion.div 
              key="ultimate-guide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-12">
                <h2 className="text-6xl font-black uppercase tracking-tighter mb-4 leading-none">
                  The Ultimate <br /> Godot 4 Guide
                </h2>
                <p className="text-xl italic font-serif opacity-70">গডোট ৪ গেম ইঞ্জিন: শুরু থেকে শেষ পর্যন্ত</p>
                
                {/* Table of Contents */}
                <div className="mt-8 p-6 bg-white border-2 border-ink">
                  <h4 className="text-xs uppercase font-bold tracking-widest opacity-50 mb-4">Table of Contents</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ultimateGuide.sort((a, b) => a.order - b.order).map((section) => (
                      <a 
                        key={section.id} 
                        href={`#${section.id}`}
                        className="text-sm font-medium hover:text-neon transition-colors flex items-center gap-2"
                      >
                        <span className="opacity-30 font-mono text-[10px]">{section.order.toString().padStart(2, '0')}</span>
                        {section.title}
                      </a>
                    ))}
                  </div>
                </div>
              </header>

              <div className="space-y-12">
                {ultimateGuide.sort((a, b) => a.order - b.order).map((section) => (
                  <section key={section.id} id={section.id} className="brutal-card p-8 relative overflow-hidden scroll-mt-8">
                    <div className="absolute top-0 right-0 p-4 opacity-5 font-mono text-8xl select-none">
                      {section.order}
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-3xl font-bold mb-2 uppercase tracking-tight">{section.title}</h3>
                      <p className="text-neon bg-ink px-2 py-1 inline-block text-xs mb-6">{section.titleBangla}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="prose prose-zinc">
                          <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-2">Overview</h4>
                          <p className="text-lg leading-relaxed">{section.content}</p>
                        </div>
                        <div className="prose prose-zinc bg-zinc-50 p-6 border-l-4 border-ink">
                          <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-2">বাংলায় সারসংক্ষেপ</h4>
                          <p className="text-lg leading-relaxed">{section.contentBangla}</p>
                        </div>
                      </div>
                    </div>
                  </section>
                ))}
              </div>

              <footer className="mt-20 p-12 bg-ink text-bg text-center">
                <h3 className="text-2xl font-bold mb-4">Ready to build?</h3>
                <p className="opacity-70 mb-8">Explore the GDScript Reference and Node Reference to dive deeper.</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => setCurrentView('guide')} className="brutal-btn bg-bg text-ink px-6 py-2">GDScript Reference</button>
                  <button onClick={() => setCurrentView('blocks')} className="brutal-btn bg-bg text-ink px-6 py-2">Node Reference</button>
                </div>
              </footer>
            </motion.div>
          )}

          {currentView === 'guide' && (
            <motion.div 
              key="guide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-12">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-4xl font-bold tracking-tight">GDScript রেফারেন্স</h2>
                  <div className="text-[10px] font-mono bg-ink text-bg px-2 py-1">OFFLINE DATA</div>
                </div>
                
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={20} />
                    <input 
                      type="text" 
                      placeholder="সার্চ করুন (উদা: Variables, Functions, Physics...)"
                      className="w-full bg-white border-2 border-ink p-4 pl-12 focus:outline-none focus:ring-2 focus:ring-neon/50"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setSelectedCategory(null)}
                      className={cn(
                        "px-3 py-1 text-[10px] uppercase font-bold tracking-widest border border-ink transition-colors",
                        selectedCategory === null ? "bg-ink text-bg" : "bg-white hover:bg-zinc-100"
                      )}
                    >
                      All
                    </button>
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-3 py-1 text-[10px] uppercase font-bold tracking-widest border border-ink transition-colors",
                          selectedCategory === cat ? "bg-ink text-bg" : "bg-white hover:bg-zinc-100"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </header>

              <div className="border-t border-line">
                <div className="grid grid-cols-[1fr_2fr] p-2 opacity-50 text-[10px] uppercase tracking-wider italic font-serif">
                  <span>Concept & Category</span>
                  <span>Explanation (Bangla)</span>
                </div>
                {filteredConcepts.map(concept => (
                  <div key={concept.id} className="data-row p-4 group cursor-pointer">
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] bg-ink text-bg px-1 uppercase font-mono">{concept.category}</span>
                        </div>
                        <h3 className="font-bold text-lg">{concept.title}</h3>
                        <p className="text-sm opacity-60 italic">{concept.titleBangla}</p>
                      </div>
                      <div>
                        <p className="mb-4">{concept.descriptionBangla}</p>
                        {concept.codeSnippet && (
                          <pre className="bg-ink text-bg p-4 rounded text-xs font-mono overflow-x-auto">
                            {concept.codeSnippet}
                          </pre>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'download' && (
            <motion.div 
              key="download"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-8">কিভাবে ডাউনলোড করবেন?</h2>
              
              <div className="space-y-8">
                <div className="brutal-card p-8">
                  <h3 className="text-2xl font-bold mb-4">১. কম্পিউটার বা ল্যাপটপে (Chrome/Edge)</h3>
                  <p className="mb-4">আপনার ব্রাউজারের অ্যাড্রেস বারের ডান দিকে একটি "Install" বা "প্লাস (+)" আইকন দেখতে পাবেন। সেখানে ক্লিক করলেই অ্যাপটি আপনার পিসিতে ডাউনলোড হয়ে যাবে।</p>
                  <div className="bg-zinc-100 p-4 border-l-4 border-neon">
                    <p className="text-sm font-bold">টিপস: একবার ইনস্টল হয়ে গেলে আপনি ইন্টারনেট ছাড়াই এটি ব্যবহার করতে পারবেন!</p>
                  </div>
                </div>

                <div className="brutal-card p-8">
                  <h3 className="text-2xl font-bold mb-4">২. অ্যান্ড্রয়েড ফোনে (Chrome)</h3>
                  <p className="mb-4">ব্রাউজারের উপরে ডান দিকে তিনটি ডট (⋮) মেনুতে ক্লিক করুন। এরপর "Install app" বা "Add to Home screen" অপশনটি সিলেক্ট করুন।</p>
                </div>

                <div className="brutal-card p-8">
                  <h3 className="text-2xl font-bold mb-4">৩. আইফোনে (Safari)</h3>
                  <p className="mb-4">নিচে থাকা "Share" আইকনে ক্লিক করুন এবং স্ক্রল করে "Add to Home Screen" অপশনটি বেছে নিন।</p>
                </div>

                <div className="p-6 bg-ink text-bg">
                  <p className="text-center font-serif italic">এই অ্যাপটি একটি Progressive Web App (PWA), তাই এটি সরাসরি ব্রাউজার থেকেই ইনস্টল করা যায় এবং অফলাইনে কাজ করে।</p>
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'blocks' && (
            <motion.div 
              key="blocks"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-5xl mx-auto"
            >
              <div className="mb-12">
                <h2 className="text-5xl font-black uppercase tracking-tighter mb-2">Node Reference</h2>
                <p className="text-xl italic font-serif opacity-70 mb-8">গডোটের বিভিন্ন নোড এবং তাদের কাজ</p>
                
                <div className="relative max-w-xl">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={20} />
                  <input 
                    type="text" 
                    placeholder="নোড সার্চ করুন (উদা: Sprite2D, Timer, Camera...)"
                    className="w-full bg-white border-2 border-ink p-4 pl-12 focus:outline-none focus:ring-2 focus:ring-neon/50"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredBlocks.map((block, idx) => (
                  <div key={block.id} className="brutal-card p-8 flex flex-col gap-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono opacity-50">0{idx + 1}</span>
                      <h3 className="text-3xl font-bold uppercase">{block.name}</h3>
                      <p className="text-neon bg-ink px-2 py-1 inline-block text-xs mt-1">{block.nameBangla}</p>
                    </div>
                    <Box size={32} className="opacity-20" />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-1">কিভাবে কাজ করে?</h4>
                      <p className="text-sm">{block.usageBangla}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-1">কি কি করা সম্ভব?</h4>
                      <p className="text-sm">{block.possibilitiesBangla}</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-ink/10">
                    <pre className="bg-zinc-100 p-3 text-[10px] font-mono border border-ink/20">
                      {block.example}
                    </pre>
                  </div>
                </div>
              ))}
              </div>
            </motion.div>
          )}

          {currentView === 'chat' && (
            <motion.div 
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col"
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                  <Sparkles className="text-neon" />
                  AI এসিস্ট্যান্ট (Bangla)
                </h2>
                <p className="opacity-60">গডোট বা জিডিস্ক্রিপ্ট নিয়ে যেকোনো প্রশ্ন করুন</p>
              </div>

              <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-4 border-2 border-ink bg-white">
                {chatMessages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center opacity-30 text-center p-8">
                    <MessageSquare size={48} className="mb-4" />
                    <p>আপনার প্রশ্নটি নিচে লিখুন। আমি বাংলায় উত্তর দেব।</p>
                  </div>
                )}
                {chatMessages.map((msg, i) => (
                  <div key={i} className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === 'user' ? "ml-auto items-end" : "items-start"
                  )}>
                    <div className={cn(
                      "p-4 rounded-lg text-sm",
                      msg.role === 'user' ? "bg-ink text-bg" : "bg-zinc-100 border border-ink/10"
                    )}>
                      <div className="prose prose-sm max-w-none">
                        <Markdown>
                          {msg.text}
                        </Markdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex items-center gap-2 text-sm opacity-50 italic">
                    <Loader2 className="animate-spin" size={16} />
                    Gemini চিন্তা করছে...
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="আপনার প্রশ্ন লিখুন..."
                  className="flex-1 bg-white border-2 border-ink p-4 focus:outline-none"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isChatLoading}
                  className="brutal-btn p-4 flex items-center justify-center disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {currentView === 'image' && (
            <motion.div 
              key="image"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="mb-8">
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Game Asset Generator</h2>
                <p className="italic font-serif opacity-70">গেমের জন্য ইমেজ জেনারেট করুন (Nano Banana Pro)</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8">
                <div className="space-y-6">
                  <div className="brutal-card p-6 space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-2 block">প্রম্পট লিখুন</label>
                      <textarea 
                        placeholder="e.g. A 2D pixel art spaceship, top down view, sci-fi style"
                        className="w-full h-32 bg-zinc-50 border border-ink/20 p-3 text-sm focus:outline-none focus:border-neon"
                        value={imagePrompt}
                        onChange={(e) => setImagePrompt(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-2 block">সাইজ সিলেক্ট করুন</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['1K', '2K', '4K'] as const).map(size => (
                          <button
                            key={size}
                            onClick={() => setImageSize(size)}
                            className={cn(
                              "p-2 text-xs font-mono border border-ink transition-all",
                              imageSize === size ? "bg-ink text-bg" : "bg-white hover:bg-zinc-100"
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={handleGenerateImage}
                      disabled={isImageLoading || !imagePrompt.trim()}
                      className="w-full brutal-btn p-4 font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isImageLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                      জেনারেট করুন
                    </button>
                  </div>

                  <div className="text-[10px] opacity-50 italic">
                    * ইমেজ জেনারেট করতে আপনার নিজস্ব API Key সিলেক্ট করতে হতে পারে।
                  </div>
                </div>

                <div className="brutal-card min-h-[400px] flex items-center justify-center bg-zinc-100 relative overflow-hidden">
                  {generatedImage ? (
                    <img 
                      src={generatedImage} 
                      alt="Generated Asset" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center p-8 opacity-20">
                      <ImageIcon size={64} className="mx-auto mb-4" />
                      <p className="font-serif italic">আপনার জেনারেট করা ইমেজ এখানে দেখা যাবে</p>
                    </div>
                  )}
                  
                  {isImageLoading && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                      <Loader2 className="animate-spin text-ink" size={48} />
                      <p className="font-bold uppercase tracking-widest animate-pulse">জেনারেট হচ্ছে...</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}
