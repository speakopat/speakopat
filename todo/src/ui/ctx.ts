import { createContext, useContext } from 'react';
import type { Task } from '../types';

export interface QuickAddDefaults {
  projectId?: string;
  sectionId?: string | null;
  parentId?: string | null;
  due?: Task['due'];
  labels?: string[];
  priority?: Task['priority'];
}
export interface AppCtx {
  route: string;
  go: (route: string) => void;
  openTask: (id: string) => void;
  quickAdd: (defaults?: QuickAddDefaults) => void;
  isMobile: boolean;
}
export const Ctx = createContext<AppCtx>(null!);
export const useApp = () => useContext(Ctx);
