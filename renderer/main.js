const app = document.getElementById('app')

const params = new URLSearchParams(window.location.search)
const windowType = params.get('window')
const noteId = params.get('id')
const addNoteButton = document.getElementById('add-note')

if (windowType === 'note') {
  renderNote()
} else {
  renderManager()
}

async function renderManager() {
  app.innerHTML = `
    <main class="manager">
        <div class="custom-titlebar">
      <div class="titlebar-title">
        <img src="../assets/froggy.ico" alt="Lily Pad" class="app-icon">
        <span>Lily Pad</span>
      </div>

      <div class="titlebar-controls">
        <button id="minimize-window" title="Minimize">−</button>
        <button id="close-window" title="Exit">×</button>
      </div>
    </div>
      <h1 id="head-title">Welcome to the lily pad!</h1>
      <p id="desc">Click the cute frog to plop a note!</p>

      <button id="add-note"></button>

      <section class="saved-notes">
        <h2 id="title2">My Lily Pads</h2>
        <div id="notes-list"></div>
      </section>
    </main>
  `
  const addNoteButton = document.getElementById('add-note')

  addNoteButton.addEventListener('click', async () => {

    // Change frog image
    addNoteButton.classList.add('clicked')

    // Create a new note
    await window.stickly.createNote()

    // Return to original frog image
    setTimeout(() => {
        addNoteButton.classList.remove('clicked')
    }, 500)
})

  await loadSavedNotes()
  window.addEventListener('focus', () => {
  loadSavedNotes()
})
}

function showDeleteModal(noteId) {
  const modal = document.getElementById('delete-modal')

  modal.classList.add('show')

  const cancelButton = document.getElementById('cancel-delete')
  const confirmButton = document.getElementById('confirm-delete')

  cancelButton.onclick = () => {
    modal.classList.remove('show')
  }

  confirmButton.onclick = async () => {
    await window.stickly.deleteNote(noteId)

    modal.classList.remove('show')

    await loadSavedNotes()
  }
}

async function loadSavedNotes() {
  const notes = await window.stickly.getAllNotes()
  const list = document.getElementById('notes-list')

  list.innerHTML = ''

  if (notes.length === 0) {
    list.innerHTML = `
      <p class="empty-message">
        The pond is quiet... No notes yet!
      </p>
    `
    return
  }

  notes.forEach(note => {
    const card = document.createElement('div')
    card.className = 'note-card'

    const preview = document.createElement('p')

    preview.textContent =
      note.content || 'An empty lily pad...'

    const deleteButton = document.createElement('button')
    deleteButton.className = 'delete-note'
    deleteButton.textContent = 'X'
    deleteButton.title = 'Delete note'
    deleteButton.style.background = '#e9a49a'

    // Open saved note
    card.addEventListener('click', () => {
      window.stickly.createNote(note.id)
    })

    // Delete saved note
    deleteButton.addEventListener('click', async (event) => {
      event.stopPropagation()
      /*
      const confirmed = confirm(
        'Toss this lily pad? This cannot be undone.'
      )

      if (confirmed) {
        await window.stickly.deleteNote(note.id)
        await loadSavedNotes()
      }*/
     showDeleteModal(note.id)
    })

    card.appendChild(preview)
    card.appendChild(deleteButton)

    list.appendChild(card)
  })
}

async function renderNote() {
  app.innerHTML = `
    <main class="sticky-note">
      <header class="note-header">
        <span>Ribbit your thoughts here..</span>
        <button id="close-note">×</button>
      </header>

      <div class="note-content"
           contenteditable="true"
           data-placeholder="Tiny ribbit, please?...">
      </div>
    <small>.</small>
    </main>
  `

  const content = document.querySelector('.note-content')
  const status = document.getElementById('save-status')

  const savedNote = await window.stickly.loadNote(noteId)

  if (savedNote) {
    content.textContent = savedNote.content
  }

  content.addEventListener('input', () => {
    window.stickly.saveNote(noteId, content.innerText)
    status.textContent = 'Saved to the pond!'
  })

  document.getElementById('close-note')
    .addEventListener('click', () => {
      window.stickly.closeNote()
    })
}


document.getElementById('minimize-window')?.addEventListener('click', () => {
  window.stickly.minimizeWindow()
})

document.getElementById('close-window')?.addEventListener('click', () => {
  window.stickly.closeWindow()
})