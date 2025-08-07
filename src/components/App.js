import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import api from "./api/contacts";

import "./App.css";
import Header from "./Header";
import AddContactWrapper from "./AddContactWrapper";
import EditContactWrapper from "./EditContactWrapper";
import ContactList from "./ContactList";
import ContactDetail from "./ContactDetail";

function App() {
  const [contacts, setContacts] = useState([]);

  // Replace API calls with localStorage
  const LOCAL_STORAGE_KEY = "contacts";

  // Get contacts from localStorage
  const retrieveContacts = () => {
    const contacts = localStorage.getItem(LOCAL_STORAGE_KEY);
    return contacts ? JSON.parse(contacts) : [];
  };

  // Save contacts to localStorage
  const saveContacts = (contacts) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
  };

  // Add contact
  const addContactHandler = (contact) => {
    const request = { id: uuidv4(), ...contact };
    const newContacts = [...contacts, request];
    setContacts(newContacts);
    saveContacts(newContacts);
  };

  // Update contact
  const updateContactHandler = (contact) => {
    const updatedContacts = contacts.map((c) => 
      c.id === contact.id ? contact : c
    );
    setContacts(updatedContacts);
    saveContacts(updatedContacts);
  };

  // Delete contact
  const removeContactHandler = (id) => {
    const newContactList = contacts.filter((contact) => contact.id !== id);
    setContacts(newContactList);
    saveContacts(newContactList);
  };

  useEffect(() => {
    const allContacts = retrieveContacts();
    setContacts(allContacts);
  }, []);

  return (
    <div className="ui container">
      <Router>
        <Header />
        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <ContactList
                  contacts={contacts}
                  getContactId={removeContactHandler}
                />
              }
            />
            <Route
              path="/add"
              element={<AddContactWrapper addContactHandler={addContactHandler} />}
            />
            <Route
              path="/edit/:id"
              element={<EditContactWrapper updateContactHandler={updateContactHandler} />}
            />
            <Route
              path="/contact/:id"
              element={<ContactDetail contacts={contacts} />}
            />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;



