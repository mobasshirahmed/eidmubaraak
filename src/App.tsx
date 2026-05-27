import React, { useState, useRef, useEffect } from "react";
import { 
  Moon, 
  Sparkles, 
  Share2, 
  Copy, 
  RotateCcw, 
  User, 
  Heart, 
  Users, 
  Download, 
  Check, 
  Volume2, 
  VolumeX, 
  ExternalLink,
  MessageCircle,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { RELATIONSHIPS, CARD_THEMES, generateWish } from "./data";
import { CardTheme } from "./types";

export default function App() {
  // Application State
  const [name, setName] = useState<string>("");
  const [relationship, setRelationship] = useState<string>("Family");
  const [selectedTheme, setSelectedTheme] = useState<CardTheme>(CARD_THEMES[0]);
  const [copied, setCopied] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Greeting card generation state
  const [showWishes, setShowWishes] = useState<boolean>(false);
  const [generatedWish, setGeneratedWish] = useState<{ text: string; isSpecial: boolean; matchedName?: string }>({
    text: `✨ Welcome ✨\n\nEnter your name and choose your relationship\nto receive beautiful personalized Eid wishes!`,
    isSpecial: false
  });

  // Reference to screen-shot card and dynamic Canvas
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Auto-detect special name as user types
  const lowerName = name.trim().toLowerCase();
  const isSpecialDetected = lowerName === "sheehab" || lowerName === "pihu" || lowerName === "parshi";

  // Helper to dynamically size card font based on text length to fit in one look
  const getDynamicFontSize = (text: string) => {
    const len = text.length;
    if (len < 100) return "text-lg sm:text-2xl";
    if (len < 250) return "text-base sm:text-xl";
    if (len < 400) return "text-sm sm:text-lg";
    if (len < 550) return "text-[13px] sm:text-base";
    if (len < 700) return "text-[12px] sm:text-[15px]";
    return "text-[11px] sm:text-[13px] leading-relaxed";
  };

  // Sparkly sound synth generator using Web Audio API
  const playSparkleSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      const now = ctx.currentTime;
      
      // Arpeggio matching festive/magic frequency sequence (C5, E5, G5, C6)
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      osc.frequency.setValueAtTime(1046.50, now + 0.24);
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 0.5);
    } catch (e) {
      console.warn("Audio context not allowed yet by user interaction patterns.");
    }
  };

  // Re-generate or update wish live as inputs change after user clicks show wishes
  const handleShowWishes = () => {
    const result = generateWish(name, relationship);
    setGeneratedWish(result);
    setShowWishes(true);
    playSparkleSound();
    
    // Smooth scroll/slide to the preview card automatically
    setTimeout(() => {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  // Pre-fill or change with reactive edits
  useEffect(() => {
    if (showWishes) {
      const result = generateWish(name, relationship);
      setGeneratedWish(result);
    }
  }, [name, relationship]);

  // Handle Clear Form
  const handleClear = () => {
    setName("");
    setRelationship("Family");
    setShowWishes(false);
    setGeneratedWish({
      text: `✨ Welcome ✨\n\nEnter your name and choose your relationship\nto receive beautiful personalized Eid wishes!`,
      isSpecial: false
    });
    playSparkleSound();
  };

  // Copy Message Helper
  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(generatedWish.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Could not copy greeting: ", err);
    }
  };

  // Web Share API
  const handleNativeShare = async () => {
    const shareData = {
      title: "🌙 Eid Mubarak Wish 🌙",
      text: generatedWish.text,
      url: window.location.href,
    };
    
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.warn("Share aborted or not supported", err);
      }
    } else {
      // Fallback: Copy and open standard social app
      handleCopyText();
      alert("Wishes copied to clipboard! You can now paste and share them with your loved ones.");
    }
  };

  // Custom high precision canvas drawing to export beautiful PNG image on device
  const handleDownloadCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set high resolution card boundaries (800 x 1000 pixels)
    canvas.width = 800;
    canvas.height = 1000;

    // 1. Fill beautiful gradient matching selected theme
    const gradient = ctx.createRadialGradient(400, 300, 50, 400, 500, 600);
    
    // Theme colors mapping
    if (selectedTheme.id === "classic-teal") {
      gradient.addColorStop(0, "#145a6c");
      gradient.addColorStop(0.5, "#0b3c49");
      gradient.addColorStop(1, "#03151b");
    } else if (selectedTheme.id === "royal-gold") {
      gradient.addColorStop(0, "#3a2500");
      gradient.addColorStop(0.5, "#1d1300");
      gradient.addColorStop(1, "#050300");
    } else if (selectedTheme.id === "midnight-cosmic") {
      gradient.addColorStop(0, "#1c2c4d");
      gradient.addColorStop(0.5, "#0d1b2e");
      gradient.addColorStop(1, "#040810");
    } else { // deep-crimson
      gradient.addColorStop(0, "#551923");
      gradient.addColorStop(0.5, "#2b0a11");
      gradient.addColorStop(1, "#0f0204");
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 1000);

    // 2. Draw luxury golden stars & sparkly dots in background
    ctx.fillStyle = "rgba(251, 191, 36, 0.4)";
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 800;
      const y = Math.random() * 1000;
      const radius = Math.random() * 2 + 1;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Draw hanging star & lantern vectors
    ctx.strokeStyle = "rgba(251, 191, 36, 0.35)";
    ctx.lineWidth = 1.5;
    
    // Line 1
    ctx.beginPath();
    ctx.moveTo(150, 0);
    ctx.lineTo(150, 150);
    ctx.stroke();
    
    // Draw star 1
    ctx.fillStyle = "#fbbf24";
    ctx.font = "24px Arial";
    ctx.textAlign = "center";
    ctx.fillText("✦", 150, 170);

    // Line 2 (center lantern)
    ctx.beginPath();
    ctx.moveTo(650, 0);
    ctx.lineTo(650, 120);
    ctx.stroke();
    ctx.fillText("✦", 650, 140);

    // 4. Draw large stunning crescent moon centered at top
    ctx.shadowColor = "rgba(251, 191, 36, 0.3)";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(400, 260, 70, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx.arc(430, 260, 60, 1.65 * Math.PI, 0.35 * Math.PI, true);
    ctx.closePath();
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;

    // 5. Draw Header display title
    ctx.fillStyle = "#fbbf33";
    ctx.font = "bold 44px 'Playfair Display', Georgia, serif";
    ctx.fillText("Eid Mubarak", 400, 390);

    // Draw thin elegant divider line
    ctx.strokeStyle = "rgba(251, 191, 36, 0.25)";
    ctx.beginPath();
    ctx.moveTo(255, 420);
    ctx.lineTo(545, 420);
    ctx.stroke();

    // 6. Draw Greeting text neat paragraphs
    ctx.fillStyle = "#f8fafc";
    ctx.font = "24px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
      const lines = text.split("\n");
      let currentY = y;
      
      for (const paragraph of lines) {
        if (paragraph.trim() === "") {
          currentY += lineHeight * 0.4;
          continue;
        }
        const words = paragraph.split(" ");
        let line = "";
        
        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + " ";
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n] + " ";
            currentY += lineHeight;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, x, currentY);
        currentY += lineHeight * 1.35; // line height multiplier between paragraphs
      }
    };

    wrapText(generatedWish.text, 400, 460, 680, 32);

    // 7. Footer watermark matching Tkinter app creator
    ctx.fillStyle = "rgba(251, 191, 36, 0.5)";
    ctx.font = "italic 20px Arial";
    ctx.fillText("Made by Mobasshir", 400, 930);

    // 8. Launch download triggers
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    const safeName = name.trim() ? name.trim().replace(/\s+/g, "_") : "Loved_One";
    link.download = `Eid_Wishes_from_Mobasshir_to_${safeName}.png`;
    link.href = image;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#06181d] relative overflow-x-hidden flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950">
      
      {/* Decorative Nightstars backdrop effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[8%] w-1 h-1 bg-amber-400 rounded-full animate-twinkle shadow-lg shadow-amber-400"></div>
        <div className="absolute top-[25%] right-[15%] w-1.5 h-1.5 bg-yellow-300 rounded-full animate-twinkle" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-[40%] left-[30%] w-1 h-1 bg-white rounded-full animate-twinkle" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-[15%] right-[40%] w-1 h-1 bg-amber-200 rounded-full animate-twinkle animate-pulse" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-[60%] right-[8%] w-1 h-1 bg-yellow-400 rounded-full animate-twinkle" style={{ animationDelay: "0.5s" }}></div>
        <div className="absolute bottom-[20%] left-[12%] w-1.5 h-1.5 bg-white rounded-full animate-twinkle" style={{ animationDelay: "2.5s" }}></div>
        
        {/* Large smooth glowing orb representing lunar atmosphere */}
        <div className="absolute top-[-100px] left-[50%] -translate-x-1/2 w-[600px] h-[350px] bg-emerald-950/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 z-10 flex-grow flex flex-col justify-center">
        
        {/* Floating Controls at Top Right */}
        <div className="flex justify-end items-center gap-3 mb-4">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 sm:p-2.5 rounded-full bg-slate-900/60 border border-teal-500/20 text-amber-400 hover:text-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            title={soundEnabled ? "Mute audio" : "Unmute audio"}
            aria-label="Toggle Sound Effects"
            id="audio-toggle-btn"
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>

        {/* Dynamic Display Title Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2 scale-90 sm:scale-100">
            <span className="text-amber-400 animate-float text-4xl block">🌙</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-wider bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200 bg-clip-text text-transparent drop-shadow-lg p-2 font-display select-none">
              Eid Mubarak
            </h1>
            <span className="text-amber-400 animate-float text-4xl block" style={{ animationDelay: "2s" }}>🌙</span>
          </div>

          {/* Tagline removed per request */}
          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4"></div>
        </div>

        {/* Content Box Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-3">
          
          {/* LEFT: Generator Settings Form Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-teal-500/20 shadow-2xl flex flex-col gap-6">
              
              <h2 className="text-lg font-semibold text-amber-400 flex items-center gap-2 border-b border-teal-900/50 pb-3" id="setup-header">
                <Sparkles size={18} className="animate-pulse" />
                Customize Your Greeting
              </h2>

              {/* Enter Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold tracking-wide text-teal-200/90 flex items-center gap-2" htmlFor="name-input">
                  <User size={16} className="text-amber-400" />
                  Enter Name:
                </label>
                <div className="relative">
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Enter recipient's name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950/70 border border-teal-500/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 font-medium transition-all text-base"
                  />
                  {name.trim() && (
                    <button 
                      onClick={() => { setName(""); playSparkleSound(); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold px-2 py-1 text-teal-300 hover:text-amber-400 bg-teal-900/20 hover:bg-teal-900/40 rounded transition-colors"
                    >
                      Clear Name
                    </button>
                  )}
                </div>
                <p className="text-xs text-amber-400 font-medium lowercase">
                  do not use capital letter
                </p>
              </div>

              {/* Choose Relationship */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold tracking-wide text-teal-200/90 flex items-center gap-2" htmlFor="relation-select">
                  <Users size={16} className="text-amber-400" />
                  Choose Relationship With Mobasshir:
                </label>
                
                {/* Horizontal list selection for enhanced mobile accessibility instead of nested combos */}
                <div className="grid grid-cols-2 gap-2" id="relation-select">
                  {RELATIONSHIPS.map((rel) => {
                    const isSelected = relationship === rel.id;
                    return (
                      <button
                        key={rel.id}
                        onClick={() => {
                          setRelationship(rel.id);
                          playSparkleSound();
                        }}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left border ${
                          isSelected 
                            ? "bg-gradient-to-r from-amber-500/10 to-yellow-500/5 border-amber-400/70 text-amber-300 shadow-md shadow-amber-900/10" 
                            : "bg-slate-950/40 border-teal-500/10 text-slate-300 hover:bg-slate-950/75 hover:border-teal-500/30"
                        }`}
                        id={`relation-btn-${rel.id.replace(/\s+/g, "-")}`}
                      >
                        <span className="text-base select-none">{rel.icon}</span>
                        <span className="truncate">{rel.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Core Buttons matching Tkinter style */}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button
                  onClick={handleShowWishes}
                  className="flex-grow bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 py-3.5 px-6 rounded-xl font-bold text-base shadow-xl shadow-amber-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 select-none"
                  id="show-wishes-btn"
                >
                  <Sparkles size={18} />
                  <span>✨ Show Wishes ✨</span>
                </button>
                
                <button
                  onClick={handleClear}
                  className="bg-slate-900 hover:bg-rose-950/30 border border-slate-800 hover:border-rose-500/30 text-rose-400 hover:text-rose-300 py-3.5 px-6 rounded-xl font-semibold text-base transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
                  id="clear-btn"
                >
                  <RotateCcw size={16} />
                  <span>Clear</span>
                </button>
              </div>

            </div>

            {/* Helper tips removed per request */}

          </div>

          {/* RIGHT: Live Greeting Card Preview Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Dynamic Card Container */}
            <div className="flex flex-col gap-4 h-full">
              
              {/* Optional Message Frame theme selectors - Live updates cards on layout */}
              <div className="flex flex-wrap items-center gap-2 bg-slate-950/40 rounded-xl p-2.5 border border-teal-500/10" id="theme-selector-bar">
                <span className="text-xs font-semibold text-teal-200/90 flex items-center gap-1.5 px-1 sm:px-2">
                  <Moon size={13} className="text-amber-400" />
                  Card Theme:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CARD_THEMES.map((theme) => {
                    const isSelected = selectedTheme.id === theme.id;
                    return (
                      <button
                        key={theme.id}
                        onClick={() => {
                          setSelectedTheme(theme);
                          playSparkleSound();
                        }}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                          isSelected
                            ? "bg-amber-400 text-slate-950 font-bold"
                            : "bg-slate-900 text-slate-300 hover:bg-slate-850"
                        }`}
                        id={`theme-select-${theme.id}`}
                      >
                        {theme.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Theme Preview Box */}
              <div 
                ref={cardRef}
                className={`flex-grow rounded-2xl bg-gradient-to-b ${selectedTheme.bgClass} p-6 sm:p-8 md:p-10 border shadow-2xl transition-all duration-500 relative flex flex-col justify-between min-h-[420px] sm:min-h-[480px] ${selectedTheme.accentColor}`}
                id="wishes-card-preview"
              >
                
                {/* Embedded golden hanging chains at the top */}
                <div className="absolute top-0 right-10 w-px h-16 bg-amber-400/30 flex justify-center items-end hidden sm:block">
                  <div className="w-2.5 h-2.5 bg-amber-400 rotate-45 border border-amber-500 mb-[-5px] animate-pulse"></div>
                </div>
                <div className="absolute top-0 left-12 w-px h-24 bg-amber-400/25 flex justify-center items-end hidden sm:block">
                  <div className="text-[10px] text-amber-400 block mb-[-6px] animate-float">✦</div>
                </div>

                {/* Decorative Crescent Moon backdrop pattern on card right corner */}
                <div className="absolute right-4 bottom-10 opacity-5 sm:opacity-8 pointer-events-none select-none">
                  <Moon size={220} className="text-amber-400 stroke-[0.8]" />
                </div>

                {/* Header display details of card */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    
                    {/* Golden sparkles icon */}
                    <span className="text-amber-400 text-lg sm:text-2xl animate-spin" style={{ animationDuration: "10s" }}>✦</span>
                    
                    {/* Special Message alert banner */}
                    {generatedWish.isSpecial && (
                      <motion.span 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`text-xs px-3 py-1 rounded-full border uppercase tracking-wider font-bold font-mono animate-pulse ${selectedTheme.badgeBg}`}
                      >
                        ✨ Special Wish for {generatedWish.matchedName} ✨
                      </motion.span>
                    )}
                  </div>

                  {/* Spacer and beautiful crescent */}
                  <div className="text-center sm:text-left pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <div className="w-12 h-12 bg-amber-400/10 border border-amber-400/20 rounded-full flex items-center justify-center animate-glow">
                      <Moon size={22} className="text-amber-400 stroke-[1.5]" />
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xl font-bold font-display tracking-wide drop-shadow text-amber-200">
                        {name.trim() ? name : "Dearest One"}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* MAIN MESSAGE VIEW CONTAINER */}
                <div className="my-5 flex-grow flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={generatedWish.text}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className={`${getDynamicFontSize(generatedWish.text)} w-full text-slate-100 font-normal leading-relaxed whitespace-pre-wrap select-text selection:bg-amber-400 selection:text-slate-950`}
                    >
                      {generatedWish.text}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer Brand Match */}
                <div className="border-t border-slate-500/10 pt-4 flex flex-col sm:flex-row gap-3 justify-between items-center bg-slate-950/10 rounded-lg px-2 py-1">
                  <span className="text-xs font-serif italic text-amber-400/70">
                    Made with love by Mobasshir
                  </span>
                  
                  {/* Dynamic Relationship Badge indicator */}
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-slate-900/40 border border-slate-800 rounded-md px-2 py-0.5">
                    <span>Tag:</span>
                    <span className="text-amber-300 font-bold">{relationship}</span>
                  </span>
                </div>

              </div>

              {/* Share & Download Toolbar matching Mobile guidelines */}
              {showWishes && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  id="share-toolbar"
                >
                  
                  {/* Copy Message Button */}
                  <button
                    onClick={handleCopyText}
                    className="flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-950 border border-teal-500/20 py-3 rounded-xl font-medium text-sm text-amber-400 drop-shadow-md transition-colors active:scale-[0.98]"
                    title="Copy wishes to clipboard"
                    id="copy-text-btn"
                  >
                    {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                    <span>{copied ? "Copied! 📋" : "Copy Message"}</span>
                  </button>

                  {/* Share button (native browser helper with Telegram/WhatsApp launcher backups) */}
                  <button
                    onClick={handleNativeShare}
                    className="flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-950 border border-teal-500/20 py-3 rounded-xl font-medium text-sm text-slate-200 transition-colors active:scale-[0.98]"
                    title="Share with loved ones"
                    id="share-native-btn"
                  >
                    <Share2 size={16} className="text-amber-400" />
                    <span>Share / Send</span>
                  </button>

                  {/* Download Custom Card Image! */}
                  <button
                    onClick={handleDownloadCard}
                    className="col-span-1 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-slate-950 py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    title="Render and download greeting card image"
                    id="download-card-btn"
                  >
                    <Download size={16} />
                    <span>Download Image</span>
                  </button>

                </motion.div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER matching exact Python aesthetic requirements */}
      <footer className="w-full text-center py-5 border-t border-teal-950/30 bg-[#041216]/80 text-teal-300/40 text-xs sm:text-sm font-normal relative z-10 font-sans tracking-wide">
        <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
          <p>🌙 Eid Mubarak From Mobasshir 🌙</p>
          <span className="hidden sm:inline-block text-teal-900/60">•</span>
          <p className="italic">Made by Mobasshir</p>
        </div>
      </footer>

      {/* Invisible Canvas used entirely for exporting high resolution card images offline */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
      
    </div>
  );
}
