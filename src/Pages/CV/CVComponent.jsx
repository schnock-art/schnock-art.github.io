import React from 'react';
import MyEducation from '../Home/MyEducation';
import MyLanguages from '../Home/MyLanguages';
import MyWorkExperience from '../Home/MyWorkExperience';
import './CVComponent.css';

export default function CVComponent() {
    return (
        <div>
        <button onClick={() => window.print()}>Print or save as PDF</button>
        <div id='cv'>
            <h1>CV</h1>
            <div style={{ display: 'flex' }}>

                <div style={{ flex: 1 }}>
                    <MyLanguages />
                </div>
                <div style={{ flex: 2 }}>
                    <MyWorkExperience />
                    <MyEducation />
                    
                </div>
            </div>
        </div>
        </div>
    );
};

