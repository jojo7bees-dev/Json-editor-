import React, { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { json } from '@codemirror/lang-json';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorState } from '@codemirror/state';
import { search, searchKeymap } from '@codemirror/search';
import { linter, lintKeymap } from '@codemirror/lint';
import { autocompletion, completionKeymap } from '@codemirror/autocomplete';
import { keymap } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}

export const Editor: React.FC<EditorProps> = ({ value, onChange, readOnly = false }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        json(),
        oneDark,
        history(),
        search({ top: true }),
        autocompletion(),
        linter((view) => {
          const diagnostics: any[] = [];
          try {
            JSON.parse(view.state.doc.toString());
          } catch (e: any) {
            const loc = e.message.match(/at position (\d+)/);
            const pos = loc ? parseInt(loc[1]) : 0;
            diagnostics.push({
              from: pos,
              to: pos,
              severity: "error",
              message: e.message,
            });
          }
          return diagnostics;
        }),
        keymap.of([
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...completionKeymap,
          ...lintKeymap
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        }),
        EditorState.readOnly.of(readOnly),
        EditorView.theme({
          "&": { height: "100%", backgroundColor: "#0A0A0B" },
          ".cm-scroller": { fontFamily: "var(--font-mono)", fontSize: "14px" },
          ".cm-gutters": { backgroundColor: "#0D0D10", border: "none", color: "#4D4D54" },
          ".cm-activeLineGutter": { backgroundColor: "#1F1F23", color: "#6366F1" },
        })
      ],
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  useEffect(() => {
    if (viewRef.current && value !== viewRef.current.state.doc.toString()) {
      viewRef.current.dispatch({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: value,
        },
      });
    }
  }, [value]);

  return (
    <div className="h-full w-full bg-[#030304] flex flex-col relative group">
        <div className="absolute top-0 right-8 flex gap-2 z-10 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
        </div>
        <div ref={editorRef} className="flex-1 overflow-hidden" id="nexus-quantum-editor" />
    </div>
  );
};
