// EditContactWrapper.js
import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import EditContact from "./EditContact";

const EditContactWrapper = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  
  // FIXED: Better contact retrieval logic
  let contact = location.state?.contact;
  
  // If no contact in state, we could fetch it or show error
  if (!contact) {
    return (
      <div className="ui container">
        <div className="ui message">
          Contact data not found. Please navigate from the contact list.
        </div>
        <button 
          className="ui button blue" 
          onClick={() => navigate("/")}
        >
          Back to Contact List
        </button>
      </div>
    );
  }

  return (
    <EditContact
      contact={contact}
      updateContactHandler={props.updateContactHandler}
      onNavigate={navigate}
    />
  );
};

export default EditContactWrapper;
