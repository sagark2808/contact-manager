import React from "react";
import { useParams, Link } from "react-router-dom";
import user from "../images/3079057.jpg";

const ContactDetail = ({ contacts }) => {
  const { id } = useParams();

  // FIXED: Better loading and error handling
  if (!contacts || contacts.length === 0) {
    return <div className="ui container">Loading contacts...</div>;
  }

  const contact = contacts.find((c) => c.id === id);

  if (!contact) {
    return (
      <div className="ui container">
        <div className="ui message">Contact not found.</div>
        <Link to="/">
          <button className="ui button blue">Back to Contact List</button>
        </Link>
      </div>
    );
  }

  const { name, email } = contact;

  return (
    <div className="main">
      <div className="ui card centered">
        <div className="image">
          <img src={user} alt="user" />
        </div>
        <div className="content">
          <div className="header">{name}</div>
          <div className="description">{email}</div>
        </div>
      </div>
      <div className="center-div" style={{ textAlign: "center", marginTop: "20px" }}>
        <Link to="/">
          <button className="ui button blue center">Back to Contact List</button>
        </Link>
      </div>
    </div>
  );
};

export default ContactDetail;
