import {useState} from 'react'
import NoteItem from '../NoteItem'
import {v4 as uuidv4} from 'uuid'

import './index.css'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [noteText, setNoteText] = useState('')
  const [notes, setNotes] = useState([])

  const renderNotes = () => (
    <ul className="notes-list">
      {notes.map(eachNote => (
        <NoteItem key={eachNote.id} noteDetail={eachNote} />
      ))}
    </ul>
  )

  const renderEmptyNotesView = () => (
    <div className="empty-notes-view-container">
      <img
        className="empty-notes-image"
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <h1 className="empty-notes-heading">No Notes Yet</h1>
      <p className="empty-notes-description">Notes you add will appear here</p>
    </div>
  )

  const onChangeNoteText = event => setNoteText(event.target.value)

  const onChangeTitle = event => setTitle(event.target.value)

  const onAddNote = event => {
    event.preventDefault()
    const newNotes = {
      id: uuidv4(),
      title,
      noteText,
    }
    setNotes(prevNotes => [...prevNotes, newNotes])
    setTitle('')
    setNoteText('')
  }

  return (
    <div className="main-container">
      <div className="notes-container">
        <h1 className="heading">Notes</h1>
        <form className="form" onSubmit={onAddNote}>
          <input
            type="text"
            className="title-input"
            placeholder="Title"
            value={title}
            onChange={onChangeTitle}
          />
          <textarea
            className="note-textarea"
            placeholder="Take a Note..."
            value={noteText}
            onChange={onChangeNoteText}
            rows="3"
          />
          <button className="add-button" type="submit">
            Add
          </button>
        </form>
        {notes.length === 0 ? renderEmptyNotesView() : renderNotes()}
      </div>
    </div>
  )
}

export default Notes
