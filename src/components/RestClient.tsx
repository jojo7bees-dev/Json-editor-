import React, { useState } from 'react';
import axios from 'axios';
import { Send, Play, Globe, Shield, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Editor } from './Editor';

export const RestClient: React.FC = () => {
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/todos/1');
  const [method, setMethod] = useState('GET');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handleSend = async () => {
    setLoading(true);
    setError(null);
    const start = Date.now();
    setStartTime(start);
    try {
      const res = await axios({
        method,
        url,
        timeout: 10000
      });
      setResponse(res.data);
      setDuration(Date.now() - start);
    } catch (e: any) {
      setError(e.message);
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#030304] p-4 lg:p-12 gap-8 lg:gap-12 overflow-y-auto no-scrollbar scroll-smooth" id="nexus-api-orchestrator">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
            <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.5em]">Network Protocol</h2>
            <h3 className="text-3xl font-black tracking-tighter nexus-text-gradient italic">API STUDIO</h3>
        </div>
        
        <div className="flex items-center gap-3">
            <div className="flex flex-col items-end opacity-40">
                <span className="text-[8px] font-black uppercase tracking-widest text-secondary">Latency Mode</span>
                <span className="text-[10px] font-mono font-bold leading-none">ULTRA-LOW v3</span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
            </div>
        </div>
      </div>

      <div className="bg-white/[0.02] border border-white/5 p-6 lg:p-8 rounded-[2.5rem] backdrop-blur-3xl space-y-6 lg:space-y-8">
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.3em] flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-primary" />
                    Target Endpoint
                </label>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 animate-pulse" />
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <select 
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-xs font-black text-primary outline-none focus:border-primary transition-all appearance-none cursor-pointer text-center tracking-widest"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
              
              <div className="flex-1 relative group">
                <input 
                    type="text" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl pl-6 pr-6 py-4 text-xs lg:text-sm font-bold outline-none focus:border-primary/50 transition-all placeholder:opacity-20"
                    placeholder="https://api.nexus.ultra/v1/..."
                />
              </div>

              <button 
                onClick={handleSend}
                disabled={loading}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_15px_40px_rgba(99,102,241,0.4)] flex items-center justify-center gap-3 active:scale-95 group disabled:opacity-50 disabled:active:scale-100"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                <span>{loading ? 'Executing' : 'Execute'}</span>
              </button>
            </div>
        </div>
      </div>

      {(response || error) && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="flex-1 flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-center gap-6 px-4">
             <div className="flex flex-col gap-1">
                 <span className="text-[8px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">Latency</span>
                 <div className="flex items-center gap-2 text-[10px] font-mono font-bold">
                    <Clock className="w-3 h-3 text-primary" /> {duration}ms
                 </div>
             </div>
             <div className="flex flex-col gap-1">
                 <span className="text-[8px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">Status</span>
                 <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-emerald-400">
                    <Shield className="w-3 h-3" /> {error ? 'ERROR' : '200 OK'}
                 </div>
             </div>
          </div>

          <div className="flex-1 bg-black/50 border border-white/5 rounded-[2.5rem] overflow-hidden min-h-[400px] shadow-inner relative">
            <Editor 
              value={response ? JSON.stringify(response, null, 2) : error || ''} 
              onChange={() => {}} 
              readOnly 
            />
          </div>
        </motion.div>
      )}

      {!response && !error && !loading && (
        <div className="flex-1 flex flex-col items-center justify-center opacity-10 text-center p-12 gap-8">
          <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] scale-150 animate-pulse" />
              <Globe className="w-24 h-24 mb-4 relative z-10" />
          </div>
          <div className="space-y-2">
            <p className="text-xl font-black tracking-tighter uppercase">Signal Awaiting Initiation</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em]">Protocol: REST_v3.2 // Global Link</p>
          </div>
        </div>
      )}
      
      <div className="h-24 lg:h-32 flex-none" /> {/* Safe Zone Buffer */}
    </div>
  );
};
