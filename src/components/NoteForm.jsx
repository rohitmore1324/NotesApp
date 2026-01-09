import { useState } from "react";

function NoteForm({ onAddNote }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Title cannot be empty.");
            return;
        }

        onAddNote({
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
        });

        setTitle("");
        setDescription("");
        setError("");
    };

    const handleTitleChange = (e) => {
        setTitle(e.target.value);
        if (error) {
            setError("");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title *</label>
                <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                />
                {error && <p className="error">{error}</p>}
            </div>

            <div>
                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <button type="submit" disabled={!title.trim()}>
                Submit
            </button>
        </form>
    );
}

export default NoteForm;
