import NoteItem from "./NoteItem";
import Loader from "./Loader";
import EmptyState from "./EmptyState";

function NoteList({ notes, loading, onDeleteNote }) {
    if (loading) {
        return <Loader />;
    }

    if (notes.length === 0) {
        return <EmptyState />;
    }

    return (
        <div>
            {notes.map((note) => (
                <NoteItem
                    key={note.id}
                    note={note}
                    onDelete={onDeleteNote}
                />
            ))}
        </div>
    );
}

export default NoteList;
