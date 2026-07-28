import { useCallback } from 'react';
import type { ParseResponse } from '../types/upload';
import { useParserStore } from '../store/parserStore';

export function useStatementParser() {
  const store = useParserStore();

  const parseFiles = useCallback(async (files: File[]) => {
    store.setFiles(files);
    store.startParsing();

    const interval = window.setInterval(() => {
      useParserStore.setState((state) => ({
        progress: state.isParsing ? Math.min(state.progress + 7, 86) : state.progress
      }));
    }, 450);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      const response = await fetch('/api/parse', { method: 'POST', body: formData });
      const payload = (await response.json()) as ParseResponse | { message: string };
      if (!response.ok) {
        throw new Error('message' in payload ? payload.message : 'Parsing failed.');
      }
      store.finishParsing(payload as ParseResponse);
    } catch (error) {
      store.failParsing(error instanceof Error ? error.message : 'Parsing failed.');
    } finally {
      window.clearInterval(interval);
    }
  }, []);

  return { ...store, parseFiles };
}
