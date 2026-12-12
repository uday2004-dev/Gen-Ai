import React from 'react'
import "../style/home.scss"

const Home = () => {
    return (
        <main className='home'>

            <div className="interview-input-group">

                <div className="left">
                    <textarea name="jobDescritption" id="jobDescription" placeholder='Enter your job description here...'></textarea>
                </div>
                <div className="right">
                    <div className="input-group">
                        <label className="file-label" htmlFor="resume">Upload Resume</label>
                        <input hidden type="file" name='resume' id='resume' accept='.pdf' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="selfDescription">Self Description</label>
                        <textarea name="selfDescription" id="selfDescription" placeholder='Describe yourself in'></textarea>
                    </div>
                </div>
            </div>




        </main>
    )
}

export default Home