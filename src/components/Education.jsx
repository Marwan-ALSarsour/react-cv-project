import React, { useState } from "react";

function Education() {
    const [editMode, setEditMode] = useState(true);
    const [edu, setEdu] = useState({ school: "", title: "", date: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        setEditMode(false);
    };

    if (editMode) {
        return (
            <form className="section-form" onSubmit={handleSubmit}>
                <h3>Education</h3>
                <input type="text" placeholder="School Name" value={edu.school} onChange={(e) => setEdu({ ...edu, school: e.target.value })} />
                <input type="text" placeholder="Title of Study" value={edu.title} onChange={(e) => setEdu({ ...edu, title: e.target.value })} />

                <label style={{ display: 'block', marginBottom: '5px' }}>Date of Study:</label>
                <input type="date" value={edu.date} onChange={(e) => setEdu({ ...edu, date: e.target.value })} />

                <button type="submit">Submit</button>
            </form>
        );
    }

    return (
        <div className="section-display">
            <h3>Education</h3>
            <p><strong>School:</strong> {edu.school}</p>
            <p><strong>Title:</strong> {edu.title}</p>
            <p><strong>Date:</strong> {edu.date}</p>
            <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
    );
}

export default Education;