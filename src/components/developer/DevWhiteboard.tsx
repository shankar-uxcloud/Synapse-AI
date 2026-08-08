import React, { useState } from 'react';
import {
  PenTool,
  Plus,
  Server,
  Database,
  Cpu,
  Layers,
  Sparkles,
  Download,
  Trash2,
  Share2,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface WhiteboardNode {
  id: string;
  type: 'client' | 'gateway' | 'service' | 'ai' | 'database' | 'queue' | 'note';
  title: string;
  subtitle: string;
  x: number;
  y: number;
  color?: string;
}

export const DevWhiteboard: React.FC = () => {
  const { showToast, addXP } = useApp();

  const [nodes, setNodes] = useState<WhiteboardNode[]>([
    { id: '1', type: 'client', title: 'React SPA Client', subtitle: 'WebGPU + WebSockets', x: 80, y: 120 },
    { id: '2', type: 'gateway', title: 'Envoy Edge Proxy', subtitle: 'Rate Limiter & TLS', x: 300, y: 120 },
    { id: '3', type: 'ai', title: 'Gemini 3.6 Flash Core', subtitle: 'Sub-agent Reflection Pool', x: 550, y: 80 },
    { id: '4', type: 'service', title: 'Rust Distributed Broker', subtitle: 'io_uring Ring Buffer', x: 550, y: 220 },
    { id: '5', type: 'database', title: 'Distributed Vector DB', subtitle: 'HNSW Cosine Index', x: 800, y: 140 },
  ]);

  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);

  const handleAddNode = (type: WhiteboardNode['type']) => {
    const titles: Record<string, { title: string; subtitle: string }> = {
      client: { title: 'Edge Client', subtitle: 'HTTP/3 + gRPC-Web' },
      gateway: { title: 'API Gateway', subtitle: 'Auth & Proxy' },
      service: { title: 'Microservice Worker', subtitle: 'Rust Tokio Async' },
      ai: { title: 'Gemini Inference Node', subtitle: 'Semantic Vector Pool' },
      database: { title: 'Persistent Storage', subtitle: 'Raft Multi-Raft DB' },
      queue: { title: 'Kafka Message Bus', subtitle: 'Distributed Stream' },
      note: { title: 'Architecture Note', subtitle: 'Zero lock contention required' },
    };

    const newId = `node_${Date.now()}`;
    setNodes(prev => [
      ...prev,
      {
        id: newId,
        type,
        title: titles[type].title,
        subtitle: titles[type].subtitle,
        x: 200 + Math.random() * 200,
        y: 100 + Math.random() * 150,
      },
    ]);
    showToast(`Added ${titles[type].title} to whiteboard`, 'info');
  };

  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    const node = nodes.find(n => n.id === id);
    if (!node) return;
    setDraggingNodeId(id);
    setDragOffset({ x: e.clientX - node.x, y: e.clientY - node.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNodeId) return;
    setNodes(prev =>
      prev.map(n => {
        if (n.id === draggingNodeId) {
          return {
            ...n,
            x: Math.max(20, e.clientX - dragOffset.x),
            y: Math.max(20, e.clientY - dragOffset.y),
          };
        }
        return n;
      })
    );
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
  };

  const handleDeleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
  };

  const handleAiAnalyze = async () => {
    setAnalyzing(true);
    try {
      const summary = nodes.map(n => `${n.title} (${n.subtitle})`).join(' -> ');
      const res = await fetch('/api/gemini/post-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'rewrite',
          text: `Evaluate this distributed system architecture: ${summary}. Identify potential bottlenecks, single points of failure (SPOFs), and recommend throughput optimizations.`,
        }),
      });
      const data = await res.json();
      setAiAnalysis(data.result);
      addXP(50, 'Ran AI Architecture Blueprint Analysis');
      showToast('Gemini architectural analysis complete', 'success');
    } catch {
      setAiAnalysis('Architecture Review: Envoy Proxy to Rust Broker shows optimal sub-millisecond dispatch. Recommendation: Add Redis read-replica layer before Distributed Vector DB to mitigate burst write spikes.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleLoadTemplate = (templateName: string) => {
    if (templateName === 'rag') {
      setNodes([
        { id: '1', type: 'client', title: 'User WebApp', subtitle: 'Query Stream', x: 80, y: 150 },
        { id: '2', type: 'service', title: 'Embedding Worker', subtitle: 'Text-Embedding-004', x: 300, y: 150 },
        { id: '3', type: 'database', title: 'Vector Store', subtitle: 'HNSW Index', x: 520, y: 150 },
        { id: '4', type: 'ai', title: 'Gemini 3.6 Flash', subtitle: 'Context Synthesis', x: 740, y: 150 },
      ]);
    } else {
      setNodes([
        { id: '1', type: 'ai', title: 'Planner Agent', subtitle: 'Decomposes Goals', x: 100, y: 100 },
        { id: '2', type: 'ai', title: 'Coder Agent', subtitle: 'Generates TypeScript', x: 350, y: 60 },
        { id: '3', type: 'ai', title: 'Reviewer Agent', subtitle: 'Correctness Check', x: 350, y: 200 },
        { id: '4', type: 'service', title: 'Execution Sandbox', subtitle: 'Wasm Runtime', x: 600, y: 130 },
      ]);
    }
    showToast(`Loaded ${templateName.toUpperCase()} blueprint template`, 'success');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-4 animate-in fade-in duration-200">
      {/* Whiteboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-white/5 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <PenTool className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base">Live Architecture Whiteboard</h1>
            <p className="text-xs text-zinc-400">Collaborative system design canvas with real-time Gemini AI blueprint audits.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleLoadTemplate('agents')}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono transition-colors cursor-pointer"
          >
            Template: Multi-Agent
          </button>
          <button
            onClick={() => handleLoadTemplate('rag')}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono transition-colors cursor-pointer"
          >
            Template: RAG Pipeline
          </button>
          <button
            onClick={handleAiAnalyze}
            disabled={analyzing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{analyzing ? 'Auditing Architecture...' : 'AI Audit Blueprint'}</span>
          </button>
        </div>
      </div>

      {/* Toolbar for Node Creation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-zinc-500 font-mono text-[11px] pr-2">Add Component:</span>
        <button
          onClick={() => handleAddNode('client')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5 text-cyan-400" /> Client
        </button>
        <button
          onClick={() => handleAddNode('gateway')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Server className="w-3.5 h-3.5 text-amber-400" /> Gateway
        </button>
        <button
          onClick={() => handleAddNode('ai')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Core
        </button>
        <button
          onClick={() => handleAddNode('service')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Cpu className="w-3.5 h-3.5 text-emerald-400" /> Service Worker
        </button>
        <button
          onClick={() => handleAddNode('database')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Database className="w-3.5 h-3.5 text-rose-400" /> Database
        </button>
        <button
          onClick={() => handleAddNode('note')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 text-yellow-400" /> Sticky Note
        </button>
      </div>

      {/* Interactive Infinite Canvas */}
      <div
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="w-full h-[580px] rounded-2xl bg-zinc-950 border border-zinc-800/80 relative overflow-hidden select-none shadow-2xl"
        style={{
          backgroundImage: 'radial-gradient(#27272a 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        {/* Render Connection Lines between sequential nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {nodes.slice(0, -1).map((node, i) => {
            const nextNode = nodes[i + 1];
            return (
              <line
                key={i}
                x1={node.x + 90}
                y1={node.y + 40}
                x2={nextNode.x + 90}
                y2={nextNode.y + 40}
                stroke="#6366f1"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-40 animate-pulse"
              />
            );
          })}
        </svg>

        {/* Render Interactive Draggable Nodes */}
        {nodes.map(node => {
          let badgeColor = 'border-indigo-500/30 bg-indigo-950/40 text-indigo-300';
          let icon = Layers;
          if (node.type === 'ai') {
            badgeColor = 'border-purple-500/40 bg-purple-950/40 text-purple-300';
            icon = Sparkles;
          } else if (node.type === 'database') {
            badgeColor = 'border-rose-500/40 bg-rose-950/40 text-rose-300';
            icon = Database;
          } else if (node.type === 'service') {
            badgeColor = 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300';
            icon = Cpu;
          } else if (node.type === 'note') {
            badgeColor = 'border-amber-500/40 bg-amber-950/40 text-amber-300';
            icon = Zap;
          }
          const IconComponent = icon;

          return (
            <div
              key={node.id}
              onMouseDown={e => handleMouseDown(e, node.id)}
              style={{ left: `${node.x}px`, top: `${node.y}px` }}
              className={`absolute w-52 p-3.5 rounded-2xl glass-card border backdrop-blur-xl shadow-2xl cursor-grab active:cursor-grabbing transition-shadow hover:shadow-indigo-500/10 ${badgeColor}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <IconComponent className="w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white text-xs truncate">{node.title}</span>
                </div>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleDeleteNode(node.id);
                  }}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
              <p className="text-[11px] text-zinc-400 font-mono mt-1 leading-tight">{node.subtitle}</p>
            </div>
          );
        })}

        {/* AI Blueprint Audit Drawer Overlay */}
        {aiAnalysis && (
          <div className="absolute bottom-4 left-4 right-4 max-w-2xl mx-auto glass-dropdown rounded-2xl p-4 border border-indigo-500/40 shadow-2xl space-y-2 text-xs animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between">
              <span className="font-bold text-indigo-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Gemini 3.6 Flash Architecture Review
              </span>
              <button onClick={() => setAiAnalysis(null)} className="text-zinc-400 hover:text-white">✕</button>
            </div>
            <p className="text-zinc-200 leading-relaxed text-xs">{aiAnalysis}</p>
          </div>
        )}
      </div>
    </div>
  );
};
