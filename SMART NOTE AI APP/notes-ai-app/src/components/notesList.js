import React from 'react';

const NotesList = ({ notes }) => {
    return (
        <div className="notes-list">
            <h2>Uploaded Notes</h2>
            {notes.length === 0 ? (
                <p>No notes uploaded yet.</p>
            ) : (
                <ul>
                    {notes.map((note, index) => (
                        <li key={index}>
                            <a href={note.url} target="_blank" rel="noopener noreferrer">
                                {note.title}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default NotesList;