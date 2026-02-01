import React, { useState } from "react";

function GeneralInfo() {
    const [editMode, setEditMode] = useState(true);
    const [info, setInfo] = useState({ name: "", email: "", phone: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInfo({ ...info, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setEditMode(false);
    };

    if (editMode) {
        return (
            <form className="section-form" onSubmit={handleSubmit}>
                <h3>General Information</h3>
                <input type="text" name="name" placeholder="Name" value={info.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={info.email} onChange={handleChange} required />
                <input type="tel" name="phone" placeholder="Phone" value={info.phone} onChange={handleChange} required />
                <button type="submit">Submit</button>
            </form>
        );
    }

    return (
        <div className="section-display">
            <h3>General Information</h3>
            <p><strong>Name:</strong> {info.name}</p>
            <p><strong>Email:</strong> {info.email}</p>
            <p><strong>Phone:</strong> {info.phone}</p>
            <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
    );
}

export default GeneralInfo;