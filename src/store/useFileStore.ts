import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, JsonFile, EditorMode } from '../types';

interface FileStore extends AppState {
  setFiles: (files: JsonFile[]) => void;
  setActiveFile: (id: string | null) => void;
  addFile: (name: string, content?: string, format?: JsonFile['format']) => void;
  updateFileContent: (id: string, content: string, historyLabel?: string) => void;
  closeTab: (id: string) => void;
  deleteFile: (id: string) => void;
  setTheme: (theme: AppState['theme']) => void;
  setLanguage: (lang: 'en' | 'ar') => void;
  toggleSidebar: () => void;
  setEditorMode: (mode: EditorMode) => void;
  setWorkspaceName: (name: string) => void;
  toggleFavorite: (id: string) => void;
  addLog: (message: string, level?: LogEntry['level'], source?: string) => void;
  clearLogs: () => void;
  togglePlugin: (id: string) => void;
  toggleCommandPalette: () => void;
  createWorkspace: (name: string) => void;
}

export const useFileStore = create<FileStore>()(
  persist(
    (set) => ({
      files: [
        {
          id: 'welcome',
          name: 'Engine.json',
          content: JSON.stringify({
            platform: "Nexus Data IDE",
            version: "3.0.0-PRO",
            status: "Enterprise-Ready",
            core: "Nexus-OS-v3",
            ai: "Gemini-Pro-Vision-Turbo",
            uptime: "99.99%",
            features: [
              "Multi-Threaded Parsing",
              "Quantum-AI Logic Engine",
              "Distributed Workspace Sync",
              "Hyper-V Terminal Environment"
            ]
          }, null, 2),
          lastModified: Date.now(),
          isOpen: true,
          history: [],
          format: 'json'
        }
      ],
      activeFileId: 'welcome',
      openTabs: ['welcome'],
      theme: 'glass',
      language: 'ar',
      isSidebarOpen: false,
      editorMode: 'code',
      workspaceName: 'Production Workspace',
      workspaces: [
        { id: 'default', name: 'Production Workspace', lastOpened: Date.now(), files: ['welcome'] }
      ],
      plugins: [
        { id: 'ai_fix', name: 'AI Smart Repair', description: 'Real-time JSON healing', version: '2.1', author: 'Nexus Lab', isEnabled: true, type: 'ai' },
        { id: 'visualizer', name: 'Graph Visualizer', description: 'Node-based data mapping', version: '1.0', author: 'Nexus Lab', isEnabled: true, type: 'tool' }
      ],
      logs: [{ id: '1', timestamp: Date.now(), level: 'info', message: 'Nexus Engine Initialized v3.0 stable', source: 'SYSTEM' }],
      isCommandPaletteOpen: false,

      setFiles: (files) => set({ files }),
      setActiveFile: (activeFileId) => set((state) => {
        const tabs = state.openTabs.includes(activeFileId || '') 
          ? state.openTabs 
          : activeFileId 
            ? [...state.openTabs, activeFileId] 
            : state.openTabs;
        return { activeFileId, openTabs: tabs };
      }),
      addFile: (name, content = '{}', format = 'json') => {
        const newFile: JsonFile = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            content,
            lastModified: Date.now(),
            isOpen: true,
            history: [{ timestamp: Date.now(), content, label: 'Initial' }],
            format
          };
          set((state) => ({
            files: [...state.files, newFile],
            openTabs: [...state.openTabs, newFile.id],
            activeFileId: newFile.id,
            logs: [...state.logs, { id: Math.random().toString(), timestamp: Date.now(), level: 'success', message: `Created file: ${name}`, source: 'FILES' }]
          }));
      },
      updateFileContent: (id, content, historyLabel) => set((state) => ({
        files: state.files.map(f => {
          if (f.id !== id) return f;
          const newHistory = [...f.history];
          if (historyLabel) {
            newHistory.push({ timestamp: Date.now(), content, label: historyLabel });
            if (newHistory.length > 50) newHistory.shift();
          }
          return { ...f, content, lastModified: Date.now(), history: newHistory };
        })
      })),
      closeTab: (id) => set((state) => {
        const newTabs = state.openTabs.filter(tid => tid !== id);
        const nextActive = state.activeFileId === id 
          ? newTabs[newTabs.length - 1] || null 
          : state.activeFileId;
        return { openTabs: newTabs, activeFileId: nextActive };
      }),
      deleteFile: (id) => set((state) => ({
        files: state.files.filter(f => f.id !== id),
        openTabs: state.openTabs.filter(tid => tid !== id),
        activeFileId: state.activeFileId === id ? null : state.activeFileId
      })),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setEditorMode: (editorMode) => set({ editorMode }),
      setWorkspaceName: (workspaceName) => set({ workspaceName }),
      toggleFavorite: (id) => set((state) => ({
        files: state.files.map(f => f.id === id ? { ...f, isFavorite: !f.isFavorite } : f)
      })),
      addLog: (message, level = 'info', source = 'APP') => set((state) => ({
        logs: [...state.logs, { id: Math.random().toString(), timestamp: Date.now(), message, level, source }]
      })),
      clearLogs: () => set({ logs: [] }),
      togglePlugin: (id) => set((state) => ({
        plugins: state.plugins.map(p => p.id === id ? { ...p, isEnabled: !p.isEnabled } : p)
      })),
      toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
      createWorkspace: (name) => set((state) => ({
        workspaces: [...state.workspaces, { id: Math.random().toString(), name, lastOpened: Date.now(), files: [] }]
      }))
    }),
    {
      name: 'nexus-ultra-data-ide',
    }
  )
);
