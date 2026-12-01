'use client';

import { useEffect, useRef, useState } from 'react';
import { CommandParser } from './CommandParser';
import { CommandRegistry } from './CommandRegistry';
import { TourMode, TourCallbacks } from './TourMode';
import { getSearchSuggestions } from './commands/searchContent';
import { TERMINAL_CONFIG, TOUR_CONFIG } from '@/lib/constants';
import styles from './Terminal.module.css';
import '@xterm/xterm/css/xterm.css';

interface TerminalProps {
  autoFocus?: boolean;
  onEscape?: () => void;
}

export function Terminal({ autoFocus = false, onEscape }: TerminalProps) {
  const terminalRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [tourMode, setTourMode] = useState<TourMode | null>(null);
  const [isTourActive, setIsTourActive] = useState(false);
  const commandHistoryRef = useRef<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  // Refs to track tour state in closures (for input handling)
  const tourModeRef = useRef<TourMode | null>(null);
  const isTourActiveRef = useRef<boolean>(false);

  // Check if we're on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Sync refs with tour state for closure access
  useEffect(() => {
    tourModeRef.current = tourMode;
  }, [tourMode]);

  useEffect(() => {
    isTourActiveRef.current = isTourActive;
  }, [isTourActive]);

  useEffect(() => {
    if (!isClient || !terminalRef.current) return;

    let term: any = null;
    let fitAddon: any = null;
    let mounted = true;

    // Tour callbacks render a prompt immediately, before React effects run.
    const updateTourMode = (mode: TourMode | null) => {
      tourModeRef.current = mode;
      setTourMode(mode);
    };
    const updateTourActive = (active: boolean) => {
      isTourActiveRef.current = active;
      setIsTourActive(active);
    };

    // Dynamically import xterm.js only on client side
    const initTerminal = async () => {
      const { Terminal: XTerm } = await import('@xterm/xterm');
      const { FitAddon } = await import('@xterm/addon-fit');
      const { WebLinksAddon } = await import('@xterm/addon-web-links');

      if (!mounted || !terminalRef.current) return;

      // Initialize xterm.js with explicit dimensions for consistent rendering
      term = new XTerm({
        cursorBlink: true,
        fontSize: 14,
        fontFamily: 'IBM Plex Mono, monospace',
        theme: {
          background: '#0a0a0a',       // Pure black
          foreground: '#e0e0e0',       // Light gray text
          cursor: '#ff0040',           // Site RED
          
          // Crimson accents and neutral links match the site's visual system.
          black: '#0a0a0a',            // Pure black
          red: '#ff0040',              // RED - errors, section headers
          green: '#ff0040',            // RED - bullet points
          yellow: '#ff0040',           // RED - warnings, separators
          blue: '#c4b3bd',             // Muted neutral - links, paths
          magenta: '#ff0040',          // RED - special text
          cyan: '#c4b3bd',             // Muted neutral - prompts, commands
          white: '#e0e0e0',            // Light gray
          
          // Bright variants - same philosophy
          brightBlack: '#4a4a4a',      // Medium gray
          brightRed: '#ff0040',        // RED (no lighter variant)
          brightGreen: '#ff0040',      // RED
          brightYellow: '#ff0040',     // RED
          brightBlue: '#edece8',       // Paper - highlighted links
          brightMagenta: '#ff0040',    // RED
          brightCyan: '#edece8',       // Paper - highlighted commands
          brightWhite: '#ffffff',      // Pure white
        },
        cols: TERMINAL_CONFIG.WIDTH + 25, // Explicit columns for proper text wrapping
        rows: 35,  // Explicit rows for 700px height
      });

      // Add addons
      fitAddon = new FitAddon();
      const webLinksAddon = new WebLinksAddon();
      term.loadAddon(fitAddon);
      term.loadAddon(webLinksAddon);

      // Open terminal first
      term.open(terminalRef.current!);

      // Keep shell Tab completion while giving keyboard users a visible,
      // documented way out of xterm's Tab handling.
      term.attachCustomKeyEventHandler((event: KeyboardEvent) => {
        if (event.key !== 'Escape' || !onEscape) return true;
        if (event.type === 'keydown') {
          event.preventDefault();
          onEscape();
        }
        return false;
      });

      // Add keydown event listener to prevent browser default behavior
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
        }
      };
      
      if (terminalRef.current) {
        terminalRef.current.addEventListener('keydown', handleKeyDown);
      }

      // Fit after a short delay to ensure proper rendering
      setTimeout(() => {
        if (mounted && fitAddon) {
          try {
            fitAddon.fit();
          } catch (e) {
            console.error('Error fitting terminal:', e);
          }
        }
      }, TERMINAL_CONFIG.TYPEWRITER_DELAY);

      // Prompt function
      const prompt = () => {
        const activeTour = tourModeRef.current;
        if (isTourActiveRef.current && activeTour) {
          const step = activeTour.getCurrentStep();
          const total = activeTour.getTotalSteps();
          term.write(`\x1b[1;33m[TOUR MODE - Step ${step}/${total}]\x1b[0m \x1b[1;36moperator@azrael-security\x1b[0m:\x1b[1;34m~\x1b[0m$ `);
        } else {
          term.write('\x1b[1;36mguest@azrael-security\x1b[0m:\x1b[1;34m~\x1b[0m$ ');
        }
      };

      // Reusable renderPrompt function for tour mode - always shows tour prompt when called
      const renderPrompt = (tourModeInstance?: any) => {
        // If renderPrompt is being called with a tourMode instance, show tour prompt
        if (tourModeInstance) {
          const step = tourModeInstance.getCurrentStep();
          const total = tourModeInstance.getTotalSteps();
          term.write(`\x1b[1;33m[TOUR MODE - Step ${step}/${total}]\x1b[0m \x1b[1;36moperator@azrael-security\x1b[0m:\x1b[1;34m~\x1b[0m$ `);
        } else {
          // Fallback to regular prompt
          term.write('\x1b[1;36mguest@azrael-security\x1b[0m:\x1b[1;34m~\x1b[0m$ ');
        }
      };

      // Write content after terminal is open and fitted
      setTimeout(() => {
        if (!mounted || !term) return;
        
        term.writeln('\x1b[1;32mWelcome to Azrael Security — Offensive Security Research\x1b[0m');
        term.writeln('');
        term.writeln('Type \x1b[1;35m\'help\'\x1b[0m to see all available commands');
        term.writeln('Type \x1b[1;35m\'about\'\x1b[0m to learn about Azrael Security research');
        term.writeln('');
        
        prompt();

        setIsReady(true);
        // Explicit launch removes its button. Focus the ready prompt only if
        // the visitor has not moved to another control during lazy loading.
        if (autoFocus && document.activeElement === document.body) {
          term.focus();
        }
      }, 150);

      // Handle input (outside setTimeout so it's always available)
      let currentLine = '';
      let tempHistoryIndex = -1;
      let escapeSequence = '';
      
      term.onData((data: string) => {
        const code = data.charCodeAt(0);
        
        // Handle escape sequences (arrow keys)
        if (code === 27) {
          // Check if we received the complete escape sequence at once
          if (data.length >= 3) {
            // We have a complete escape sequence like \x1b[A
            console.log('Complete escape sequence received:', JSON.stringify(data));
            
            // Check if it's an arrow key
            const isUpArrow = data === '\x1b[A' || data.startsWith('\x1b[1;') && data.endsWith('A');
            const isDownArrow = data === '\x1b[B' || data.startsWith('\x1b[1;') && data.endsWith('B');
            
            if (isUpArrow) {
              console.log('Up arrow detected! History length:', commandHistoryRef.current.length);
              const historyLength = commandHistoryRef.current.length;
              if (historyLength > 0) {
                if (tempHistoryIndex === -1) {
                  tempHistoryIndex = historyLength - 1;
                } else if (tempHistoryIndex > 0) {
                  tempHistoryIndex--;
                }
                
                term.write('\r\x1b[K');
                prompt();
                
                const histCmd = commandHistoryRef.current[tempHistoryIndex];
                console.log('Recalling command:', histCmd);
                term.write(histCmd);
                currentLine = histCmd;
              }
              return;
            }
            
            if (isDownArrow) {
              console.log('Down arrow detected! History length:', commandHistoryRef.current.length);
              const historyLength = commandHistoryRef.current.length;
              if (historyLength > 0 && tempHistoryIndex !== -1) {
                if (tempHistoryIndex < historyLength - 1) {
                  tempHistoryIndex++;
                  
                  term.write('\r\x1b[K');
                  prompt();
                  
                  const histCmd = commandHistoryRef.current[tempHistoryIndex];
                  term.write(histCmd);
                  currentLine = histCmd;
                } else {
                  tempHistoryIndex = -1;
                  term.write('\r\x1b[K');
                  prompt();
                  currentLine = '';
                }
              }
              return;
            }
            
            // Unknown complete sequence, ignore
            console.log('Unknown complete escape sequence:', JSON.stringify(data));
            return;
          } else {
            // Incomplete sequence, store and wait for more
            escapeSequence = data;
            console.log('Escape sequence started (incomplete):', JSON.stringify(data));
            return;
          }
        }
        
        if (escapeSequence) {
          escapeSequence += data;
          console.log('Escape sequence building:', JSON.stringify(escapeSequence));
          
          // Check for complete arrow key sequences immediately
          const isUpArrow = escapeSequence === '\x1b[A' || 
                            escapeSequence === '\x1b[1;2A' || 
                            escapeSequence === '\x1b[1;3A' || 
                            escapeSequence === '\x1b[1;4A' || 
                            escapeSequence === '\x1b[1;5A' || 
                            escapeSequence === '\x1b[1;6A';
          
          const isDownArrow = escapeSequence === '\x1b[B' || 
                              escapeSequence === '\x1b[1;2B' || 
                              escapeSequence === '\x1b[1;3B' || 
                              escapeSequence === '\x1b[1;4B' || 
                              escapeSequence === '\x1b[1;5B' || 
                              escapeSequence === '\x1b[1;6B';
          
          if (isUpArrow) {
            console.log('Up arrow detected (incremental)! History length:', commandHistoryRef.current.length);
            escapeSequence = '';
            const historyLength = commandHistoryRef.current.length;
            if (historyLength > 0) {
              if (tempHistoryIndex === -1) {
                tempHistoryIndex = historyLength - 1;
              } else if (tempHistoryIndex > 0) {
                tempHistoryIndex--;
              }
              
              // Clear current line
              term.write('\r\x1b[K');
              prompt();
              
              // Write historical command
              const histCmd = commandHistoryRef.current[tempHistoryIndex];
              console.log('Recalling command:', histCmd);
              term.write(histCmd);
              currentLine = histCmd;
            }
            return;
          }
          
          if (isDownArrow) {
            console.log('Down arrow detected (incremental)! History length:', commandHistoryRef.current.length);
            escapeSequence = '';
            const historyLength = commandHistoryRef.current.length;
            if (historyLength > 0 && tempHistoryIndex !== -1) {
              if (tempHistoryIndex < historyLength - 1) {
                tempHistoryIndex++;
                
                // Clear current line
                term.write('\r\x1b[K');
                prompt();
                
                // Write historical command
                const histCmd = commandHistoryRef.current[tempHistoryIndex];
                term.write(histCmd);
                currentLine = histCmd;
              } else {
                // At the end, clear line
                tempHistoryIndex = -1;
                term.write('\r\x1b[K');
                prompt();
                currentLine = '';
              }
            }
            return;
          }
          
          // Only wait for more data if we're potentially building a longer sequence
          if (escapeSequence.length === 2 && data === '[') {
            return; // We have \x1b[, wait for next char
          }
          
          if (escapeSequence.length >= 3 && escapeSequence.startsWith('\x1b[1;')) {
            if (escapeSequence.length < 6) {
              return; // Still building modified arrow key
            }
          }
          
          // If escape sequence is incomplete, wait for more data
          // Standard arrow keys are 3 chars: \x1b[A or \x1b[B
          // Modified arrow keys are 4-5 chars: \x1b[1;5A
          if (escapeSequence.length === 2) {
            // We have \x1b[ - wait for the final character
            return;
          }

          // Check if this is a complete escape sequence
          const isCompleteArrow = 
            escapeSequence === '\x1b[A' || escapeSequence === '\x1b[B' ||
            escapeSequence === '\x1b[C' || escapeSequence === '\x1b[D' ||
            (escapeSequence.length >= 4 && escapeSequence.startsWith('\x1b[1;'));

          if (!isCompleteArrow && escapeSequence.length < 6) {
            return;
          }
          
          // Unknown escape sequence, clear it
          console.log('Unknown escape sequence, clearing:', JSON.stringify(escapeSequence));
          escapeSequence = '';
          return;
        }

        // Enter key
        if (code === 13) {
          term.writeln('');
          if (currentLine.trim()) {
            // Handle tour mode input first
            if (isTourActiveRef.current && tourModeRef.current) {
              tourModeRef.current.handleInput(currentLine.trim());
            } else {
              // Save command to history
              commandHistoryRef.current = [...commandHistoryRef.current, currentLine.trim()];
              console.log('Command added to history:', currentLine.trim(), 'Total:', commandHistoryRef.current.length);
              tempHistoryIndex = -1;
              setHistoryIndex(-1);
              
              handleCommand(term, currentLine.trim(), prompt, renderPrompt, tourModeRef.current, isTourActiveRef.current, updateTourMode, updateTourActive);
            }
          } else {
            // Handle empty input for tour mode
            if (isTourActiveRef.current && tourModeRef.current) {
              tourModeRef.current.handleInput('');
              // Don't call prompt() - tour handles its own flow
            } else {
              prompt();
            }
          }
          currentLine = '';
        }
        // Tab key (code === 9)
        else if (code === 9) {
          const parts = currentLine.trim().split(' ');
          const command = parts[0];
          const args = parts.slice(1);
          
          if (args.length === 0) {
            // Command completion
            const registry = new CommandRegistry();
            const allCommands = registry.getAllCommands();
            const matches = allCommands.filter(cmd => cmd.startsWith(command));
            
            if (matches.length === 1) {
              // Single match - complete it
              const completion = matches[0].slice(command.length);
              term.write(completion);
              currentLine += completion;
            } else if (matches.length > 1) {
              // Multiple matches - show them
              term.writeln('');
              term.writeln(matches.join('  '));
              prompt();
              term.write(currentLine);
            }
          } else if (command === 'grep') {
            // Grep argument completion
            const partialTerm = args.join(' ');
            const suggestions = getSearchSuggestions(partialTerm);
            
            if (suggestions.length === 1) {
              // Single match - complete it
              const completion = suggestions[0].slice(partialTerm.length);
              term.write(completion);
              currentLine += completion;
            } else if (suggestions.length > 1) {
              // Multiple matches - show them
              term.writeln('');
              term.writeln(suggestions.join('  '));
              prompt();
              term.write(currentLine);
            }
          }
          // No matches - do nothing (no beep)
        }
        // Backspace
        else if (code === 127) {
          if (currentLine.length > 0) {
            currentLine = currentLine.slice(0, -1);
            term.write('\b \b');
          }
        }
        // Regular character
        else if (code >= 32 && code < 127) {
          currentLine += data;
          term.write(data);
        }
      });

      // Handle resize
      const resizeObserver = new ResizeObserver(() => {
        if (mounted && fitAddon) {
          fitAddon.fit();
        }
      });
      if (terminalRef.current) {
        resizeObserver.observe(terminalRef.current);
      }
    };

    initTerminal();

    return () => {
      mounted = false;
      if (term) term.dispose();
    };
  }, [isClient, autoFocus, onEscape]);

  return (
    <div className={styles.terminalContainer}>
      <div className={styles.terminalHeader}>
        <div className={styles.terminalButtons}>
          <span className={`${styles.terminalButton} ${styles.close}`}></span>
          <span className={`${styles.terminalButton} ${styles.minimize}`}></span>
          <span className={`${styles.terminalButton} ${styles.maximize}`}></span>
        </div>
        <div className={styles.terminalTitle}>guest@azrael-security: ~</div>
      </div>
      <div 
        ref={terminalRef} 
        className={styles.terminalBody}
        role="application"
        aria-label="Interactive terminal interface"
        aria-describedby="terminal-description"
      />
      <div id="terminal-description" className="sr-only">
        Interactive terminal with commands to explore the portfolio. Type &apos;help&apos; to see available commands, &apos;tour&apos; for a guided walkthrough, or &apos;whoami&apos; to learn about the developer.
        {onEscape && ' Press Escape to leave the terminal and return to site navigation. Tab completes commands.'}
      </div>
    </div>
  );
}

// Command handler
function handleCommand(
  term: any, 
  command: string, 
  prompt: () => void,
  renderPrompt: (tourModeInstance?: any) => void,
  tourMode?: TourMode | null,
  isTourActive?: boolean,
  setTourMode?: (mode: TourMode | null) => void,
  setIsTourActive?: (active: boolean) => void
) {
  // Handle tour mode input
  if (isTourActive && tourMode) {
    tourMode.handleInput(command);
    return;
  }

  const parser = new CommandParser();
  const result = parser.execute(command);
  
  // Handle clear command specially
  if (command === 'clear') {
    term.clear();
    prompt();
    return;
  }

  // Handle tour start
  if (result.startTour && setTourMode && setIsTourActive) {
    const tourCallbacks: TourCallbacks = {
      write: (text: string) => {
        term.write(text);
      },
      executeCommand: (cmd: string) => {
        const cmdResult = parser.execute(cmd);
        if (cmdResult.output) {
          const lines = cmdResult.output.split('\n');
          lines.forEach(line => {
            term.writeln(line);
          });
        }
        if (cmdResult.error) {
          term.writeln(`\x1b[1;35m${cmdResult.error}\x1b[0m`);
        }
      },
      renderPrompt: (tourModeInstance: any) => {
        renderPrompt(tourModeInstance);
      },
      onComplete: () => {
        setTourMode(null);
        setIsTourActive(false);
        term.writeln('\n');
        prompt();
      },
      onSkip: () => {
        setTourMode(null);
        setIsTourActive(false);
        prompt();
      }
    };

    const newTourMode = new TourMode(tourCallbacks);
    setTourMode(newTourMode);
    setIsTourActive(true);
    newTourMode.start();
    return;
  }
  
  if (result.output) {
    const lines = result.output.split('\n');
    lines.forEach(line => {
      term.writeln(line);
    });
  }
  
  if (result.error) {
    term.writeln(`\x1b[1;35m${result.error}\x1b[0m`);
  }
  
  prompt();
}
