import React, { useState } from "react";

function Experience() {
    const [editMode, setEditMode] = useState(true);
    const [exp, setExp] = useState({ company: "", position: "", dateFrom: "", dateUntil: "" });

    if (editMode) {
        return (
            <form className="section-form" onSubmit={(e) => { e.preventDefault(); setEditMode(false); }}>
                <h3>Practical Experience</h3>
                <input type="text" placeholder="Company Name" value={exp.company} onChange={(e) => setExp({ ...exp, company: e.target.value })} />
                <input type="text" placeholder="Position" value={exp.position} onChange={(e) => setExp({ ...exp, position: e.target.value })} />

                <label style={{ display: 'block', marginBottom: '5px' }}>From:</label>
                <input type="date" value={exp.dateFrom} onChange={(e) => setExp({ ...exp, dateFrom: e.target.value })} />

                <label style={{ display: 'block', marginBottom: '5px', marginTop: '10px' }}>Until:</label>
                <input type="date" value={exp.dateUntil} onChange={(e) => setExp({ ...exp, dateUntil: e.target.value })} />

                <button type="submit">Submit</button>
            </form>
        );
    }

    return (
        <div className="section-display">
            <h3>Experience</h3>
            <p><strong>Company:</strong> {exp.company}</p>
            <p><strong>Position:</strong> {exp.position}</p>
            <p><strong>From:</strong> {exp.dateFrom} <strong>To:</strong> {exp.dateUntil}</p>
            <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
    );
}

export default Experience;