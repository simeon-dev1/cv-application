import { useState } from "react";
import "../styles/CvView.css";

export default function CvView({user, switchPage}) {
console.log(user);
    return (
        <div className="cv-view-container">
            {/* Check if user exists at all */}
            {!user ? (
                <p>No CV data available</p>
            ) : (
                <>
                	<header>
                		<button
                			onClick={() => switchPage("home")}>HOME</button>
                		<button
                			onClick={() => switchPage("CvForm")}>EDIT</button>
                		<button
                			onClick={() => alert("Export functionality coming soon")}>EXPORT</button>
                	</header>
                    {/* General Information - check each field */}
                    <section className="cv-section">
                    	<h1>MY CV FORM</h1>
                    </section>
                    <section className="cv-section">
                        <h2>General Information</h2>
                        {user.name && (
                            <p><strong>Name:</strong> {user.name}</p>
                        )}
                        {user.email && (
                            <p><strong>Email:</strong> {user.email}</p>
                        )}
                        {user.phone && (
                            <p><strong>Phone:</strong> {user.phone}</p>
                        )}
                    </section>

                    {/* Education - check if any education data exists */}
                    {(user.schoolName || user.studyTitle || user.studyYear) && (
                        <section className="cv-section">
                            <h2>Education</h2>
                            {user.schoolName && (
                                <p><strong>School:</strong> {user.schoolName}</p>
                            )}
                            {user.studyTitle && (
                                <p><strong>Degree:</strong> {user.studyTitle}</p>
                            )}
                            {user.studyYear && (
                                <p><strong>Year:</strong> {user.studyYear}</p>
                            )}
                        </section>
                    )}

                    {/* Experience - check if any experience data exists */}
                    {(user.companyName || user.positionTitle || user.mainJobRes || 
                      user.companyStartDate || user.companyEndDate) && (
                        <section className="cv-section">
                            <h2>Latest Experience</h2>
                            {user.companyName && (
                                <p><strong>Company:</strong> {user.companyName}</p>
                            )}
                            {user.positionTitle && (
                                <p><strong>Position:</strong> {user.positionTitle}</p>
                            )}
                            {user.mainJobRes && (
                                <div>
                                    <strong>Responsibilities:</strong>
                                    <p>{user.mainJobRes}</p>
                                </div>
                            )}
                            {(user.companyStartDate || user.companyEndDate) && (
                                <p><strong>Duration:</strong> {user.companyStartDate || '?'} to {user.companyEndDate || 'Present'}</p>
                            )}
                        </section>
                    )}

                    {/* If absolutely nothing exists */}
                    {!user.name && !user.email && !user.phone && 
                     !user.schoolName && !user.companyName && (
                        <p>No CV information to display</p>
                    )}
                </>
            )}
        </div>
    );
}
