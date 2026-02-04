import './index.css'

const NoteItem = props => {
  const {noteDetail} = props
  const {title, noteText} = noteDetail

  return (
    <li className="list-item">
      <h1 className="title">{title}</h1>
      <p className="note">{noteText}</p>
    </li>
  )
}

export default NoteItem
