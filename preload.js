const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('stickly', {
  createNote: (id) =>
    ipcRenderer.invoke('notes:create', id),

  closeNote: () =>
    ipcRenderer.send('notes:close'),

  saveNote: (id, content) =>
    ipcRenderer.send('notes:save', id, content),

  loadNote: (id) =>
    ipcRenderer.invoke('notes:load', id),

  getAllNotes: () =>
    ipcRenderer.invoke('notes:getAll'),

  deleteNote: (id) =>
    ipcRenderer.invoke('notes:delete', id),
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  closeWindow: () => ipcRenderer.send('window:close')
})