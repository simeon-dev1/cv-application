import { useState } from "react";

import CvForm from "./components/CvForm.jsx";
import CvView from "./components/CvView.jsx"

import "./styles/App.css"

let storedUser = JSON.parse(localStorage.getItem("cvAppUser"));

console.log(storedUser);
if(!storedUser) {
	storedUser = {
		name: null,
		email: null,
		phone: null,
		schoolName: null,
		studyTitle : null,
		studyYear : null,
		companyName : null,
		positionTitle : null,
		mainJobRes: [],
		companyStartDate : null,
		companyEndDate : null,
	}
	
	localStorage.setItem("cvAppUser", JSON.stringify(storedUser));
}

export default function App() {
	const [openPage, switchPage] = useState("");
	const [user, setUser] = useState(storedUser)

	const props = {
		switchPage,
		user: user,
		initialUser: user,
		setUser,
	}

	switch(openPage) {
  		case "CvForm":
  			return <CvForm {...props} />
  		case "CvView":
  			return <CvView {...props} />
  }


  return (
    <div>
      <h1>CV Generator App</h1>
      <p>Create your own CV answering a few questions and let us do the rest</p>
      <div>
      	<h3>NEW CV GEN</h3>
      	<button
      		onClick={() => switchPage("CvForm")}
      	>
      	CREATE/ UPDATE CV
      	</button>
      	<button
      		onClick={() => switchPage("CvView")}
      		>
      	VIEW CURRENT CV
      	</button>
      </div>
    </div>
  );

}


