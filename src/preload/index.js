import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  // 通用 IPC（保留原有）
  send: (channel, data) => ipcRenderer.send(channel, data),
  on: (channel, callback) => ipcRenderer.on(channel, (_event, ...args) => callback(...args)),
  invoke: (channel, data) => ipcRenderer.invoke(channel, data),
});

contextBridge.exposeInMainWorld('opencode', {
  start: () => ipcRenderer.invoke('opencode:start'),
  stop: () => ipcRenderer.invoke('opencode:stop'),
  info: () => ipcRenderer.invoke('opencode:info'),
  port: () => ipcRenderer.invoke('opencode:port'),
  health: () => ipcRenderer.invoke('opencode:health'),
  createSession: (data) => ipcRenderer.invoke('opencode:session:create', data),
  sendMessage: (sessionId, text) => ipcRenderer.invoke('opencode:session:send', sessionId, text),
});
