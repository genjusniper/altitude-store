"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HackerTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    '========================================',
    'ALTITUDE MAINFRAME V.1.0.4',
    'UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED.',
    '========================================',
    '',
    'AWAITING OVERRIDE COMMAND...'
  ]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toUpperCase();
      setInput('');
      
      if (cmd === '') return;

      const newHistory = [...history, `> ${cmd}`];

      if (cmd === 'ALTITUDE-X' || cmd === 'GHOST') {
        newHistory.push(
          '',
          '[ACCESS GRANTED]', 
          'DECRYPTING SECURE VAULT...', 
          '----------------------------------------', 
          'CRITICAL OVERRIDE SUCCESSFUL.',
          'COUPON UNLOCKED: USE CODE "GHOST20" AT CHECKOUT FOR 20% OFF.', 
          '----------------------------------------',
          ''
        );
        setIsUnlocked(true);
      } else if (cmd === 'CLEAR') {
        setHistory([
          '========================================',
          'ALTITUDE MAINFRAME V.1.0.4',
          '========================================'
        ]);
        return;
      } else if (cmd === 'HELP') {
        newHistory.push('', 'AVAILABLE COMMANDS:', '- HELP: DISPLAY THIS MESSAGE', '- CLEAR: CLEAR TERMINAL', '- [REDACTED]: BYPASS ENCRYPTION', '');
      } else {
        newHistory.push(`ERR: UNRECOGNIZED COMMAND '${cmd}'`, 'ACCESS DENIED.', '');
      }

      setHistory(newHistory);
    }
  };

  return (
    <>
      {/* Discreet Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 px-3 py-1 bg-black/50 border border-neutral-800 rounded text-[10px] font-mono text-neutral-500 hover:text-cyan-400 hover:border-cyan-900 transition-all opacity-50 hover:opacity-100 backdrop-blur-sm"
      >
        {'>_'} SYS.TERM
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#050505] border border-neutral-800 rounded-lg shadow-[0_0_50px_rgba(0,200,255,0.1)] overflow-hidden flex flex-col font-mono"
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a0a] border-b border-neutral-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:bg-red-500 transition-colors" onClick={() => setIsOpen(false)} />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                  ROOT@ALTITUDE-SECURE-SERVER:~
                </div>
              </div>

              {/* Terminal Body */}
              <div 
                className="p-6 h-[400px] overflow-y-auto text-sm flex flex-col gap-1 custom-scrollbar"
                onClick={() => inputRef.current?.focus()}
              >
                {history.map((line, i) => (
                  <div 
                    key={i} 
                    className={`leading-relaxed ${
                      line.includes('ERR') || line.includes('DENIED') 
                        ? 'text-red-500' 
                        : line.includes('GRANTED') || line.includes('COUPON') || line.includes('SUCCESSFUL') 
                          ? 'text-cyan-400 font-bold' 
                          : 'text-neutral-400'
                    }`}
                  >
                    {line}
                  </div>
                ))}
                
                <div className="flex items-center gap-2 mt-2">
                  <span className={isUnlocked ? 'text-cyan-400' : 'text-neutral-500'}>ROOT@ALTITUDE:~#</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    className="flex-1 bg-transparent border-none outline-none text-white font-mono caret-cyan-400"
                    autoComplete="off"
                    spellCheck="false"
                  />
                </div>
                <div ref={endOfMessagesRef} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
