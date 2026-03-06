import React, { useState } from "react";
import styled from "styled-components";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { IoSaveOutline } from "react-icons/io5";
import { IoMdAddCircle } from "react-icons/io";



const Content = ({ user }) => {
  let [items, setItems] = useState([
    { id: 1, label: "Html & CSS", checked: true },
    { id: 2, label: "JavaScript", checked: true },
    { id: 3, label: "React JS", checked: false },
  ]);

  let [newItem, setNewItem] = useState("");
  let [isEditing, setEditing] = useState(false);
  let [currentEleID, setcurrentEleID] = useState(null);

  let handleChecked = (id) => {
    let newListItems = items.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });
    setItems(newListItems);
  };

  let handleEdit = (id) => {
    let listItem = items.find((item) => item.id === id);
    setNewItem(listItem.label);
    setEditing(true);
    setcurrentEleID(id);
  };

  let handleDelete = (id) => {
    let newItems = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });
    setItems(newItems);
  };

  let handleAddorSaveItem = () => {
    if (isEditing) {
      let newListItems = items.map((item) => {
        return item.id === currentEleID ? { ...item, label: newItem } : item;
      });
      setItems(newListItems);
      setcurrentEleID(null);
      setNewItem("");
      setEditing(false);
    } else {
      setItems([
        ...items,
        { id: items.length + 1, label: newItem, checked: false },
      ]);
      setNewItem("");
    }
  };

  return (
    <main>
      <div>
        <input
          type="text"
          value={newItem}
          placeholder="Add New Items"
          onChange={(e) => {
            setNewItem(e.target.value);
          }}
        />
        <button onClick={handleAddorSaveItem}>
          {" "}
          {isEditing ? <IoSaveOutline id="save"/> : <IoMdAddCircle id="add"  color="blue"/>
}{" "}
        </button>
      </div>

      <ul>
        {items.map((item) => {
          return (
            <li key={item.id} className="item">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleChecked(item.id)}
              />
              <label> {item.label}</label>
              <FaEdit
                id="edit"
                role="button"
                tabIndex={0}
                onClick={() => handleEdit(item.id)}
              />
              <FaTrashCan
                id="delete"
                role="button"
                tabIndex={0}
                onClick={() => {
                  handleDelete(item.id);
                }}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Content;
