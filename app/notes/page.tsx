import React from "react";
import NoteCard from "../components/noteCard/NoteCard";

const gridStyle: { allElements: React.CSSProperties; gridContainer: React.CSSProperties } = {
    allElements: {
        width: '100%',
        breakInside: 'avoid',
        marginBottom: '15px',
        display: 'inline-block',
    },
    gridContainer: {
        columnCount: 4
    }
}

type Note = {
    id: number | string;
    title?: string;
    description?: string;
    url?: string;
    type?: string;
};

export default function NotesPage({ notes, onEditNote, onDeleteNote }: { notes: Note[], onEditNote: (note: Note) => void, onDeleteNote: (id: number | string) => void }) {

    return (
        <div className="notes mt-5">
            <div className="notes-list" style={gridStyle.gridContainer}>
                {
                    notes.map((note) => (
                        <NoteCard
                            style={gridStyle.allElements}
                            key={note.id}
                            title={note.title || ''}
                            description={note.description || ''}
                            url={note.url || ''}
                            type={note.type}
                            onEdit={() => onEditNote(note)}
                            onDelete={() => onDeleteNote(note.id)}
                        />
                    ))
                }
            </div>
        </div>
    );
}
