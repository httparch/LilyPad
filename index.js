const { app, BrowserWindow, ipcMain, screen } = require('electron')
const path = require('path')
const fs = require('fs')
const { randomUUID } = require('crypto')


let mainWindow
const noteWindows = new Map()
let notes = []
let notesFile

// Load saved notes
function loadNotes() {
  try {
    if (fs.existsSync(notesFile)) {
      notes = JSON.parse(
        fs.readFileSync(notesFile, 'utf-8')
      )
    }
  } catch (error) {
    console.error('Failed to load notes:', error)
  }
}

// Save notes locally
function saveNotes() {
  try {
    fs.writeFileSync(
      notesFile,
      JSON.stringify(notes, null, 2)
    )
  } catch (error) {
    console.error('Failed to save notes:', error)
  }
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 425,
    height: 650,
    resizable:false,
    autoHideMenuBar: true,
    title: 'Lily Pad',
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.loadFile('renderer/index.html')
}

function createNoteWindow(savedNote = null) {

  const { x, y, width } = mainWindow.getBounds()

  const note = savedNote || {
    id: randomUUID(),
    content: ''
  }

  // Save newly created notes
  if (!savedNote) {
    notes.push(note)
    saveNotes()
  }

  const noteWindow = new BrowserWindow({
    width: 280,
    height: 280,
    x: x + width + 20,
    y: y + 50,
    minWidth: 200,
    minHeight: 180,
    frame: false,
    alwaysOnTop: true,
    resizable: true,
    backgroundColor: '#FFF2B3',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  noteWindows.set(note.id, noteWindow)

  noteWindow.on('closed', () => {
    noteWindows.delete(note.id)
  })

  noteWindow.loadFile('renderer/index.html', {
    query: {
      window: 'note',
      id: note.id
    }
  })
}

// Create a new note
ipcMain.handle('notes:create', (event, id) => {
  if (id) {
    const existingWindow = noteWindows.get(id)

    if (existingWindow) {
      existingWindow.focus()
      return
    }

    const note = notes.find(note => note.id === id)

    if (note) {
      createNoteWindow(note)
    }
  } else {
    createNoteWindow()
  }
})

// Load an individual note
ipcMain.handle('notes:load', (event, id) => {
  return notes.find(note => note.id === id)
})

// Automatically save note content
ipcMain.on('notes:save', (event, id, content) => {
  const note = notes.find(note => note.id === id)

  if (note) {
    note.content = content
    saveNotes()
  }
})

// Close a note window
ipcMain.on('notes:close', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender)

  if (win && win !== mainWindow) {
    win.close()
  }
})

app.whenReady().then(() => {
  notesFile = path.join(
    app.getPath('userData'),
    'notes.json'
  )

  loadNotes()
  createMainWindow()

})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Get all saved notes
ipcMain.handle('notes:getAll', () => {
  return notes
})

// Permanently delete a note
ipcMain.handle('notes:delete', (event, id) => {
  const win = noteWindows.get(id)

  if (win) {
    win.close()
  }

  notes = notes.filter(note => note.id !== id)
  saveNotes()
})


ipcMain.on('window:minimize', () => {
  mainWindow.minimize()
})

ipcMain.on('window:close', () => {
 mainWindow.close()
})