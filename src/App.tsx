/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Mail, 
  Calendar, 
  TrendingUp, 
  Receipt, 
  ChevronRight, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Send,
  Camera,
  Paperclip,
  User,
  ArrowRight,
  Plus,
  Search,
  Settings,
  Bell,
  Sun,
  Moon,
  Zap
} from 'lucide-react';
import { Module, BriefingData, Email, Meeting, BusinessInsight, Expense, Theme } from './types';
import { MOCK_BRIEFING, MOCK_EMAILS, MOCK_MEETINGS, MOCK_INSIGHTS, MOCK_EXPENSES } from './constants';

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>(Module.BRIEFING);
  const [command, setCommand] = useState('');
  const [isCommandFocused, setIsCommandFocused] = useState(false);
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = command.toLowerCase();
    if (cmd.includes('email') || cmd.includes('mail')) setActiveModule(Module.EMAIL);
    else if (cmd.includes('brief') || cmd.includes('dash')) setActiveModule(Module.BRIEFING);
    else if (cmd.includes('meet')) setActiveModule(Module.MEETINGS);
    else if (cmd.includes('insight') || cmd.includes('trend')) setActiveModule(Module.INSIGHTS);
    else if (cmd.includes('expense') || cmd.includes('receipt')) setActiveModule(Module.EXPENSES);
    
    setCommand('');
  };

  return (
    <div className="flex h-screen w-full bg-executive-bg text-executive-text selection:bg-executive-accent/30 executive-grid overflow-hidden">
      {/* Sidebar Navigation */}
      <nav className="w-20 border-r border-executive-border flex flex-col items-center py-8 gap-10 glass z-20">
        <div className="w-12 h-12 rounded-2xl bg-executive-accent flex items-center justify-center font-bold text-executive-bg shadow-sm">
          EA
        </div>
        
        <div className="flex flex-col gap-4 flex-1">
          <NavButton 
            icon={<LayoutDashboard size={22} />} 
            active={activeModule === Module.BRIEFING}
            onClick={() => setActiveModule(Module.BRIEFING)}
            label="Briefing"
          />
          <NavButton 
            icon={<Mail size={22} />} 
            active={activeModule === Module.EMAIL}
            onClick={() => setActiveModule(Module.EMAIL)}
            label="Email"
          />
          <NavButton 
            icon={<Calendar size={22} />} 
            active={activeModule === Module.MEETINGS}
            onClick={() => setActiveModule(Module.MEETINGS)}
            label="Meetings"
          />
          <NavButton 
            icon={<TrendingUp size={22} />} 
            active={activeModule === Module.INSIGHTS}
            onClick={() => setActiveModule(Module.INSIGHTS)}
            label="Insights"
          />
          <NavButton 
            icon={<Receipt size={22} />} 
            active={activeModule === Module.EXPENSES}
            onClick={() => setActiveModule(Module.EXPENSES)}
            label="Expenses"
          />
        </div>

        <div className="flex flex-col gap-4">
          <NavButton icon={<Bell size={20} />} active={false} label="Notifications" />
          <NavButton icon={<Settings size={20} />} active={false} label="Settings" />
          <div className="w-10 h-10 rounded-full bg-executive-card border border-executive-border overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=CEO" alt="CEO Avatar" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative pb-32">
        <header className="h-16 border-b border-executive-border px-8 flex items-center justify-between glass z-10">
          <div className="flex items-center gap-4">
             <h1 className="text-xl font-medium capitalize">{activeModule}</h1>
             <span className="text-executive-muted">/</span>
             <span className="text-executive-muted text-sm capitalize">Hunter Agentic Engineering</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 p-1 bg-executive-card border border-executive-border rounded-xl">
               <button 
                 onClick={() => setTheme(Theme.LIGHT)}
                 className={`p-1.5 rounded-lg transition-all ${theme === Theme.LIGHT ? 'bg-executive-bg shadow-sm text-executive-accent' : 'text-executive-muted hover:text-executive-text'}`}
               >
                 <Sun size={16} />
               </button>
               <button 
                 onClick={() => setTheme(Theme.DARK)}
                 className={`p-1.5 rounded-lg transition-all ${theme === Theme.DARK ? 'bg-executive-bg shadow-sm text-executive-accent' : 'text-executive-muted hover:text-executive-text'}`}
               >
                 <Moon size={16} />
               </button>
               <button 
                 onClick={() => setTheme(Theme.MINIMAL)}
                 className={`p-1.5 rounded-lg transition-all ${theme === Theme.MINIMAL ? 'bg-executive-bg shadow-sm text-executive-accent' : 'text-executive-muted hover:text-executive-text'}`}
               >
                 <Zap size={16} />
               </button>
            </div>
            <div className="h-4 w-[1px] bg-executive-border mx-2" />
            <div className="flex items-center gap-2 text-xs font-mono text-executive-muted">
              <Clock size={14} />
              <span>MAY 07, 2026 — 08:34 AM</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-12 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderModule(activeModule)}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Persistent Command Interface */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-30">
          <form 
            onSubmit={handleCommand}
            className={`glass rounded-2xl p-2 flex items-center gap-3 transition-all duration-300 ${isCommandFocused ? 'shadow-[0_0_40px_rgba(16,185,129,0.1)] border-executive-accent/30' : ''}`}
          >
            <div className="pl-4 text-executive-accent">
              <ArrowRight size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Assign a task, track time, or navigate..."
              className="flex-1 bg-transparent border-none outline-none py-3 text-lg placeholder:text-zinc-600"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onFocus={() => setIsCommandFocused(true)}
              onBlur={() => setIsCommandFocused(false)}
            />
            <div className="flex items-center gap-2 pr-2">
              <button type="button" className="p-2 text-executive-muted hover:text-white transition-colors">
                <Camera size={20} />
              </button>
              <button type="button" className="p-2 text-executive-muted hover:text-white transition-colors">
                <Paperclip size={20} />
              </button>
              <button type="submit" className="h-10 px-4 bg-zinc-100 text-black rounded-xl font-medium hover:bg-white transition-colors flex items-center gap-2">
                <span>Process</span>
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

function NavButton({ icon, active, onClick, label }: { icon: React.ReactNode; active: boolean; onClick?: () => void; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all group relative ${active ? 'bg-executive-accent/10 text-executive-accent' : 'text-executive-muted hover:text-executive-text hover:bg-executive-bg'}`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
        {icon}
      </div>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="absolute -right-[1px] w-[2px] h-6 bg-executive-accent rounded-full"
        />
      )}
      {!active && (
        <span className="absolute left-16 px-2 py-1 bg-zinc-800 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
          {label}
        </span>
      )}
    </button>
  );
}

function renderModule(module: Module) {
  switch (module) {
    case Module.BRIEFING:
      return <BriefingView />;
    case Module.EMAIL:
      return <EmailView />;
    case Module.MEETINGS:
      return <MeetingView />;
    case Module.INSIGHTS:
      return <InsightView />;
    case Module.EXPENSES:
      return <ExpenseView />;
    default:
      return null;
  }
}

// --- MODULE COMPONENTS ---

function BriefingView() {
  const data = MOCK_BRIEFING;
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-8 flex flex-col gap-8">
        <section className="mb-4">
          <h2 className="text-5xl font-bold mb-4 tracking-tight">Morning, Director</h2>
          <p className="text-2xl text-executive-muted leading-tight max-w-3xl">
            {data.summary}
          </p>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="p-6 glass rounded-2xl flex flex-col gap-4">
            <h3 className="text-sm font-mono uppercase text-executive-accent tracking-widest">Priority Commitments</h3>
            <div className="flex flex-col gap-4">
              {data.openCommitments.map((c, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-executive-bg p-2 rounded-lg transition-colors border border-transparent hover:border-executive-border">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-lg">{c.title}</span>
                  </div>
                  <span className="text-xs font-mono text-executive-muted uppercase">{c.due}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 glass rounded-2xl flex flex-col gap-4">
            <h3 className="text-sm font-mono uppercase text-sky-500 tracking-widest">Market Signals</h3>
            <div className="flex flex-col gap-4">
              {data.marketSignals.map((s, i) => (
                <div key={i} className="flex items-center justify-between border-b border-executive-border pb-2">
                  <span className="text-executive-muted">{s.title}</span>
                  {s.impact === 'positive' ? <TrendingUp size={16} className="text-emerald-500" /> : <AlertCircle size={16} className="text-rose-500" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="p-8 glass rounded-3xl">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-2xl font-medium">Strategic Timeline</h3>
             <button className="text-xs font-mono text-executive-accent hover:underline uppercase flex items-center gap-1">
               Full Agenda <ChevronRight size={14} />
             </button>
          </div>
          <div className="flex flex-col gap-6">
            {data.schedule.map((s, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="w-24 text-sm font-mono text-executive-muted pt-1 uppercase">
                  {s.time}
                </div>
                <div className="flex-1 pb-6 border-l border-executive-border pl-8 relative group-last:border-none">
                  <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-executive-accent group-hover:scale-150 transition-transform" />
                  <h4 className="text-xl font-medium mb-1">{s.title}</h4>
                  <p className="text-executive-muted leading-relaxed">{s.context}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="col-span-4 flex flex-col gap-6">
        <div className="p-6 glass rounded-2xl">
          <h3 className="text-sm font-mono uppercase text-executive-muted mb-6 tracking-widest">Strategic Inbox</h3>
          <div className="flex flex-col gap-4">
            {data.priorityEmails.map((e, i) => (
              <div key={i} className="p-4 bg-executive-bg rounded-xl border border-executive-border hover:border-executive-accent transition-all cursor-pointer">
                <div className="font-medium text-sm mb-1">{e.sender}</div>
                <div className="text-executive-muted text-sm line-clamp-1 italic">"{e.subject}"</div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 border border-executive-border rounded-xl text-sm font-medium hover:bg-executive-card transition-colors">
            View Triage Queue
          </button>
        </div>

        <div className="flex-1 p-8 glass rounded-3xl relative overflow-hidden flex flex-col justify-end min-h-[300px] border-executive-accent/20">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <TrendingUp size={120} />
          </div>
           <div className="relative z-10">
              <div className="text-6xl font-bold mb-2 font-display">9+</div>
              <div className="text-executive-accent font-mono text-xs uppercase tracking-widest mb-4">Saved Hours This Week</div>
              <p className="text-sm text-executive-muted">AI Agent has autonomously handled 42 administrative tasks.</p>
           </div>
        </div>
      </div>
    </div>
  );
}

function EmailView() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(MOCK_EMAILS[0]);
  return (
    <div className="flex gap-8 h-[calc(100vh-14rem)]">
      <div className="w-96 flex flex-col gap-4 overflow-y-auto pr-2">
        {MOCK_EMAILS.map(email => (
          <button 
            key={email.id}
            onClick={() => setSelectedEmail(email)}
            className={`p-5 rounded-2xl border transition-all text-left group ${selectedEmail?.id === email.id ? 'bg-executive-accent text-executive-bg border-executive-accent shadow-md' : 'bg-executive-card border-executive-border hover:border-executive-accent'}`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded ${selectedEmail?.id === email.id ? 'bg-black/10 text-executive-bg' : 'bg-executive-accent/10 text-executive-accent'}`}>
                {email.category}
              </span>
              {email.urgency === 'high' && <AlertCircle size={14} className={selectedEmail?.id === email.id ? 'text-black' : 'text-rose-500'} />}
            </div>
            <div className="font-semibold text-lg leading-tight mb-1">{email.subject}</div>
            <div className={`text-sm line-clamp-2 ${selectedEmail?.id === email.id ? 'text-executive-bg/70' : 'text-executive-muted'}`}>
              {email.summary}
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1 glass rounded-3xl overflow-hidden flex flex-col shadow-sm">
        {selectedEmail ? (
          <>
            <div className="p-8 border-b border-executive-border flex justify-between items-center">
              <div>
                <div className="text-executive-muted text-sm mb-1">From: <span className="text-executive-accent font-medium">{selectedEmail.sender}</span></div>
                <h2 className="text-3xl font-semibold leading-tight">{selectedEmail.subject}</h2>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-2 border border-executive-border rounded-xl text-sm font-medium hover:bg-executive-card transition-colors">Discard</button>
                <button className="px-6 py-2 bg-executive-accent text-executive-bg rounded-xl text-sm font-bold hover:bg-emerald-400 transition-colors">Approve & Send</button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
              <div className="p-6 bg-executive-card/50 rounded-2xl border border-executive-border">
                <h3 className="text-sm font-mono uppercase text-executive-muted mb-4 tracking-widest flex items-center gap-2">
                   <Clock size={14} /> Agent Summary
                </h3>
                <p className="text-lg text-executive-muted leading-relaxed italic">
                  {selectedEmail.summary}
                </p>
              </div>
              
              <div className="flex flex-col gap-4">
                 <h3 className="text-sm font-mono uppercase text-sky-600 dark:text-sky-400 tracking-widest">Draft Reply</h3>
                 <div className="p-8 bg-executive-bg rounded-2xl border border-executive-border min-h-[150px] font-sans text-xl leading-relaxed whitespace-pre-wrap">
                   {selectedEmail.draftResponse}
                 </div>
              </div>

              <div className="p-6 border border-executive-border rounded-2xl">
                 <h3 className="text-sm font-mono uppercase text-amber-600 dark:text-amber-400 mb-4 tracking-widest flex items-center gap-2">
                    <TrendingUp size={14} /> Detected Commitments
                 </h3>
                 <div className="flex flex-col gap-3">
                   {selectedEmail.commitments.map((c, i) => (
                     <div key={i} className="flex items-center gap-3 text-executive-muted">
                        <CheckCircle2 size={16} className="text-executive-accent" />
                        <span>{c}</span>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-executive-muted">
            <Mail size={64} strokeWidth={1} className="mb-4 opacity-20" />
            <p>Select an email to triage</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MeetingView() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-sm font-mono uppercase text-executive-accent tracking-[0.3em] mb-3">Agenda Baseline</h2>
          <h1 className="text-5xl font-bold tracking-tighter">Strategic Review</h1>
        </div>
        <div className="flex gap-4">
           <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-executive-card transition-colors"><Search size={20} /></button>
           <button className="px-6 py-3 bg-executive-accent text-executive-bg rounded-full font-bold hover:shadow-lg transition-all flex items-center gap-2">
             <Plus size={20} />
             <span>New Meeting</span>
           </button>
        </div>
      </div>

      <div className="space-y-6">
        {MOCK_MEETINGS.map(meeting => (
          <div key={meeting.id} className="group cursor-pointer">
            <div className="glass rounded-[2rem] p-10 hover:border-executive-accent transition-all duration-500 overflow-hidden relative shadow-sm">
               <div className="flex justify-between items-start mb-8">
                 <div className="flex items-center gap-4">
                    <div className="px-3 py-1 bg-executive-card border border-executive-border rounded-full text-xs font-mono text-executive-muted">
                      {meeting.time}
                    </div>
                    <div className="flex -space-x-2">
                       {meeting.attendees.map((a, i) => (
                         <div key={i} className="w-8 h-8 rounded-full border-2 border-executive-bg bg-executive-accent flex items-center justify-center text-[10px] font-bold text-executive-bg">
                           {a[0]}
                         </div>
                       ))}
                    </div>
                 </div>
                 <ChevronRight className="text-executive-muted group-hover:text-executive-accent transition-colors" />
               </div>

               <div className="grid grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-3xl font-bold mb-4 group-hover:text-executive-accent transition-colors">Preparation Brief</h3>
                    <p className="text-executive-muted text-lg leading-relaxed line-clamp-3">
                      {meeting.prepContext}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-mono uppercase text-executive-muted tracking-widest mb-4">Critical Action Items</h3>
                    <div className="space-y-3">
                      {meeting.actionItems.map((ai, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${ai.status === 'completed' ? 'bg-executive-accent' : 'bg-transparent border border-executive-border'}`} />
                          <span className={`${ai.status === 'completed' ? 'text-executive-muted line-through' : 'text-executive-text'}`}>{ai.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>

               <div className="mt-10 pt-8 border-t border-executive-border flex gap-4">
                  <div className="px-5 py-2 bg-executive-card rounded-xl border border-executive-border text-xs font-medium text-executive-muted">Objectives: {meeting.objective}</div>
                  <div className="px-5 py-2 glass rounded-xl text-xs font-bold text-executive-accent border-executive-accent/20">Ready for Review</div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightView() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
         <h1 className="text-5xl font-bold tracking-tighter">Business Intelligence</h1>
         <div className="flex gap-4">
            <span className="px-4 py-1 glass rounded-full text-xs font-mono text-zinc-400">Weekly Cadence</span>
            <span className="px-4 py-1 glass rounded-full text-xs font-mono text-emerald-400">Stable Status</span>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {MOCK_INSIGHTS.map((insight) => (
          <div key={insight.id} className="p-10 glass rounded-[2.5rem] shadow-sm">
            <div className="flex justify-between items-start mb-10">
               <div>
                  <div className={`text-xs font-mono uppercase tracking-[0.2em] mb-2 ${insight.type === 'Risk' ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {insight.type} Signal
                  </div>
                  <h2 className="text-3xl font-bold">{insight.account}</h2>
               </div>
               <div className="text-right">
                  <div className="text-4xl font-mono mb-1 font-bold">{(insight.sentiment * 100).toFixed(0)}%</div>
                  <div className="text-[10px] font-mono text-executive-muted uppercase tracking-widest">Sentiment Score</div>
               </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-executive-bg rounded-2xl border border-executive-border line-clamp-3 text-executive-muted text-lg leading-relaxed">
                "{insight.description}"
              </div>

              <div className="flex flex-col gap-4">
                 <h3 className="text-sm font-mono uppercase text-executive-muted tracking-widest flex items-center gap-2">
                    <CheckCircle2 size={14} /> Agent Recommendation
                 </h3>
                 <p className="text-xl font-medium border-b-2 border-executive-accent/20 pb-2 inline-block">
                   {insight.recommendation}
                 </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-12 glass rounded-[3rem] border-dashed border-2 border-executive-border flex flex-col items-center justify-center min-h-[400px]">
         <div className="w-16 h-16 rounded-full bg-executive-card flex items-center justify-center mb-6">
            <TrendingUp size={32} className="text-executive-muted opacity-30" />
         </div>
         <h2 className="text-2xl font-medium mb-4 text-executive-muted">Aggregate Pattern Detection</h2>
         <p className="text-executive-muted max-w-sm text-center">As more stakeholder interactions are captured, executive intelligence will surface cross-account trends here.</p>
      </div>
    </div>
  );
}

function ExpenseView() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-8 flex flex-col gap-6">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-3xl font-bold">Transaction History</h2>
           <div className="flex gap-4">
              <button className="px-4 py-2 border border-executive-border rounded-xl text-sm font-medium hover:bg-executive-card transition-all">Period Summary</button>
              <button className="px-4 py-2 bg-executive-accent text-executive-bg rounded-xl text-sm font-bold hover:shadow-lg transition-all">Approve Batch</button>
           </div>
        </div>
        <div className="flex flex-col gap-3">
          {MOCK_EXPENSES.map((expense) => (
            <div key={expense.id} className="p-5 glass rounded-2xl flex items-center justify-between border border-executive-border shadow-sm group hover:border-executive-accent transition-all">
              <div className="flex items-center gap-6">
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${expense.status === 'Flagged' ? 'bg-rose-500/10 text-rose-500' : 'bg-executive-accent/10 text-executive-accent'}`}>
                   <Receipt size={22} />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg">{expense.vendor}</h3>
                    <div className="text-sm text-executive-muted">{expense.category} • {expense.date}</div>
                 </div>
              </div>
              <div className="flex items-center gap-8">
                 <div className="text-right">
                    <div className="text-xl font-bold">${expense.amount.toFixed(2)}</div>
                    <div className={`text-[10px] font-mono uppercase tracking-widest ${expense.status === 'Flagged' ? 'text-rose-500 font-bold' : expense.status === 'Approved' ? 'text-executive-accent font-bold' : 'text-executive-muted'}`}>
                      {expense.status}
                    </div>
                 </div>
                 <button className="p-2 rounded-lg bg-executive-card border border-executive-border opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight size={18} />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-4 flex flex-col gap-6">
        <div className="p-10 glass rounded-[2.5rem] flex flex-col gap-10 border-executive-accent/20 bg-gradient-to-b from-executive-accent/5 to-transparent">
           <div>
              <h3 className="text-2xl font-bold mb-2">Zero-Effort Capture</h3>
              <p className="text-executive-muted leading-relaxed">Drop a receipt photo or PDF below. AI will extract GST/HST and map it to your project automatically.</p>
           </div>
           
           <div className="h-64 border-2 border-dashed border-executive-border rounded-3xl flex flex-col items-center justify-center gap-4 bg-executive-bg hover:bg-executive-card transition-all cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-executive-accent/10 flex items-center justify-center text-executive-accent group-hover:scale-110 transition-transform">
                 <Camera size={32} />
              </div>
              <div className="text-center">
                 <div className="text-lg font-bold">Snap or Upload</div>
                 <div className="text-xs font-mono text-executive-muted uppercase tracking-widest">Supports Jpg, Png, Pdf</div>
              </div>
           </div>

           <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 glass rounded-xl border-dashed border-executive-border shadow-sm">
                 <div className="w-8 h-8 rounded-lg bg-executive-card border border-executive-border flex items-center justify-center text-sm font-mono text-executive-muted">01</div>
                 <div className="text-sm">Scan Receipt</div>
              </div>
              <div className="flex items-center gap-3 p-4 glass rounded-xl border-dashed border-executive-border shadow-sm">
                 <div className="w-8 h-8 rounded-lg bg-executive-card border border-executive-border flex items-center justify-center text-sm font-mono text-executive-muted">02</div>
                 <div className="text-sm">Auto-ID Project Context</div>
              </div>
              <div className="flex items-center gap-3 p-4 glass rounded-xl border-dashed border-executive-border shadow-sm">
                 <div className="w-8 h-8 rounded-lg bg-executive-card border border-executive-border flex items-center justify-center text-sm font-mono text-executive-muted">03</div>
                 <div className="text-sm">Instant Policy Audit</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
