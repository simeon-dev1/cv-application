import '../styles/CvForm.css';
import { useState } from 'react';

function CvForm({switchPage, user, setUser}) {

  function handleChange(e) {
    const { name, value } = e.target;
    setUser(prev => ({ 
      ...prev,
      [name]: value
    }));
  };

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Form submitted:', user);
    localStorage.setItem("cvAppUser", JSON.stringify(user));
    alert("Form successfully submitted");
  };

  return (
    <div className="cv-form-container">
      <div className="cv-form-header">
        <h1>CV Form</h1>
        <button
          className="back-button"
          onClick={() => switchPage("")}
          type="button"
        >
          Back
        </button>
      </div>
      
      <form className="cv-form" onSubmit={handleSubmit}>
        <fieldset className="cv-fieldset">
          <legend>General Information</legend>
          <div className="form-group">
            <label htmlFor="name">Enter Full Name;</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              value={user.name} 
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Enter Your Email Address;</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              value={user.email} 
              onChange={handleChange}
              placeholder="john@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Enter Phone Contact;</label>
            <input 
              id="phone" 
              name="phone" 
              type="tel" 
              value={user.phone} 
              onChange={handleChange}
              placeholder="+1 234 567 8900"
              required
            />
          </div>
        </fieldset>
        
        <fieldset className="cv-fieldset">
          <legend>Your Educational Experience</legend>
          <div className="form-group">
            <label htmlFor="schoolName">Enter Your School Name;</label>
            <input 
              id="schoolName" 
              name="schoolName" 
              type="text" 
              value={user.schoolName} 
              onChange={handleChange}
              placeholder="University of Technology"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="studyTitle">Enter Your Degree/Program</label>
            <input 
              id="studyTitle" 
              name="studyTitle" 
              type="text" 
              value={user.studyTitle} 
              onChange={handleChange}
              placeholder="Bachelor of Science in Computer Science"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="studyYear">Enter Your Year Of Study</label>
            <input 
              id="studyYear" 
              name="studyYear" 
              type="number" 
              value={user.studyYear} 
              onChange={handleChange}
              max={new Date().getFullYear()} 
              min={1960} 
              placeholder="2024"
              required 
            />
          </div>
        </fieldset>
        
        <fieldset className="cv-fieldset">
          <legend>Your Latest Practical Experience</legend>
          <div className="form-group">
            <label htmlFor="companyName">Name of Company You Worked at</label>
            <input 
              id="companyName" 
              name="companyName" 
              type="text" 
              value={user.companyName} 
              onChange={handleChange}
              placeholder="Tech Corp Inc."
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="positionTitle">Title of Position Held</label>
            <input 
              id="positionTitle" 
              name="positionTitle" 
              type="text" 
              value={user.positionTitle} 
              onChange={handleChange}
              placeholder="Software Developer"
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="mainJobRes">Describe Your Main Job Responsibilities</label>
            <textarea 
              id="mainJobRes" 
              name="mainJobRes" 
              value={user.mainJobRes} 
              onChange={handleChange}
              rows="4"
              placeholder="• Developed web applications\n• Collaborated with cross-functional teams\n• Implemented new features"
              required 
            >
            </textarea>
          </div>
          <div className="form-group">
            <label htmlFor="companyStartDate">Date You Started Working There</label>
            <input 
              id="companyStartDate" 
              name="companyStartDate" 
              type="date" 
              value={user.companyStartDate} 
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="companyEndDate">Last/Most Recent Date Of Duty There</label>
            <input 
              id="companyEndDate" 
              name="companyEndDate" 
              type="date" 
              value={user.companyEndDate} 
              onChange={handleChange}
              required 
            />
          </div>
        </fieldset>
        
        <button 
        	type="submit" 
        	className="submit-button"
        	>
          Save CV
        </button>

        <button 
        	type="button" 
        	className="preview-btn"
        	onClick={() => switchPage("CvView")}
        	>
        	Preview
        </button>
        
      </form>
    </div>
  );
}

export default CvForm;
