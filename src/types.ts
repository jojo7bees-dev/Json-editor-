export interface FileHistoryState {
  timestamp: number;
  content: string;
  label: string;
}

export type EditorMode = 'code' | 'tree' | 'diff' | 'stats' | 'api' | 'terminal' | 'marketplace' | 'visualizer' | 'history';

export interface Plugin {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  isEnabled: boolean;
  type: 'theme' | 'tool' | 'ai';
}

export interface Workspace {
  id: string;
  name: string;
  lastOpened: number;
  files: string[];
}

export interface LogEntry {
  id: string;
  timestamp: number;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
  source: string;
}

export interface JsonFile {
  id: string;
  name: string;
  content: string;
  lastModified: number;
  isOpen: boolean;
  isFavorite?: boolean;
  tags?: string[];
  history: FileHistoryState[];
  format: 'json' | 'yaml' | 'json5' | 'xml';
}

export interface AppState {
  files: JsonFile[];
  activeFileId: string | null;
  openTabs: string[];
  theme: 'light' | 'dark' | 'amoled' | 'cyberpunk' | 'neon' | 'glass';
  language: 'en' | 'ar';
  isSidebarOpen: boolean;
  editorMode: EditorMode;
  workspaceName: string;
  workspaces: Workspace[];
  plugins: Plugin[];
  logs: LogEntry[];
  isCommandPaletteOpen: boolean;
}
