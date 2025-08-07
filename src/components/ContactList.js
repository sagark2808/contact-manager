// File: src/ContactList.js
// ===============================
import React, { useState } from "react";
import { Link } from "react-router-dom";
import ContactCard from "./ContactCard";

const ContactList = (props) => {
  const [searchTerm, setSearchTerm] = useState("");

  const deleteContactHandler = (id) => {
    props.getContactId(id);
  };

  // FIXED: Added null check for contacts
  const filteredContacts = props.contacts ? props.contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const renderContactList = filteredContacts.length ? (
    filteredContacts.map((contact) => (
      <ContactCard
        contact={contact}
        clickHandler={deleteContactHandler}
        key={contact.id}
      />
    ))
  ) : (
    <div className="ui message">No contacts found.</div>
  );

  return (
    <div className="ui celled list">
      <div className="ui grid">
        <div className="eight wide column">
          <h2>Contact List</h2>
        </div>
        <div className="eight wide column right aligned">
          <Link to="/add">
            <button className="ui button blue">Add Contact</button>
          </Link>
        </div>
      </div>

      <div
        className="ui search"
        style={{ marginTop: "1em", marginBottom: "2em" }}
      >
        <div className="ui icon input" style={{ width: "100%" }}>
          <input
            type="text"
            placeholder="Search contact"
            className="prompt"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              borderRadius: "5px",
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
            }}
          />
          <i className="search icon"></i>
        </div>
      </div>

      {renderContactList}
    </div>
  );
};

export default ContactList;
