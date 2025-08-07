import React from "react";
import { Link } from "react-router-dom";
import user from "../images/user.png";

const ContactCard = (props) => {
  const { id, name, email } = props.contact;

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this contact?");
    if (confirmDelete) {
      props.clickHandler(id);
    }
  };

  return (
    <div className="item">
      <img className="ui avatar image" src={user} alt="user" />
      <div className="content">
        <Link to={`/contact/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
          <div className="header">{name}</div>
          <div>{email}</div>
        </Link>
      </div>
      <div className="right floated content">
        <Link to={`/edit/${id}`} state={{ contact: props.contact }}>
          <i
            className="edit alternate outline icon"
            style={{ color: "blue", marginRight: "10px", cursor: "pointer" }}
          ></i>
        </Link>
        <i
          className="trash alternate outline icon"
          style={{ color: "red", cursor: "pointer" }}
          onClick={handleDelete}
        ></i>
      </div>
    </div>
  );
};

export default ContactCard;
