import "./item-manager-app.css";

import { useState, useRef } from "react";

import deleteLogo from "../assets/delete.svg";
import stationaryLogo from "../assets/ink_pen.svg";
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  //TODO: Your code goes here

  // ✅ Additional states (allowed)
  const [category, setCategory] = useState(""); // no default category
  const [price, setPrice] = useState("");

  // ✅ Auto ID (useRef is perfect for a value that must persist but shouldn't re-render)
  const nextIdRef = useRef(1);

  const CATEGORIES = ["Stationary", "Kitchenware", "Appliance"];

  function getCategoryIcon(cat) {
    if (cat === "Stationary") return stationaryLogo;
    if (cat === "Kitchenware") return kitchenwareLogo;
    if (cat === "Appliance") return applianceLogo;
    return null;
  }

  function validate(nameValue, catValue, priceValue) {
    const trimmed = nameValue.trim();

    // Name must not be empty
    if (!trimmed) return "Item name must not be empty";

    // Duplicate name (case-insensitive)
    const lower = trimmed.toLowerCase();
    const duplicated = items.some((it) => it.name.trim().toLowerCase() === lower);
    if (duplicated) return "Item must not be duplicated";

    // Category must be selected from available choices (no default)
    if (!catValue || !CATEGORIES.includes(catValue)) return "Please select a category";

    // Price must not be less than 0
    const numPrice = Number(priceValue);
    if (Number.isNaN(numPrice) || numPrice < 0) return "Price must not be less than 0";

    return "";
  }

  function onAddItem() {
    const nameValue = itemName.current ? itemName.current.value : "";
    const msg = validate(nameValue, category, price);

    if (msg) {
      setErrorMsg(msg); // show below table
      return;
    }

    const newItem = {
      id: nextIdRef.current,
      name: nameValue.trim(),
      category,
      price: Number(price),
    };

    nextIdRef.current += 1;

    // New items should appear above the form row (easy: put newest first)
    setItems((prev) => [...prev,newItem]);

    // clear error + reset inputs
    setErrorMsg("");
    if (itemName.current) itemName.current.value = "";
    setCategory("");
    setPrice("");
  }

  function onDeleteItem(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/*
              * TODO: Your code goes here
              * !!! IMPORTANT !!!
              * - All items must be listed here (above the form row).
              * - Your input form must be implemented as the LAST row in this table.
              */}
            {/* ✅ List items ABOVE the form row */}
            {items.map((it) => (
              <tr key={it.id}>
                <td className="mono">{it.id}</td>
                <td>{it.name}</td>
                <td>
                  {/* ✅ Replace category name with icon (you can keep text hidden if you want) */}
                  <img
                    className="cat-icon"
                    src={getCategoryIcon(it.category)}
                    alt={it.category}
                    title={it.category}
                  />
                </td>
                <td className="mono">{it.price.toFixed(2)}</td>
                <td>
                  {/* ✅ Delete icon per row */}
                  <button
                    className="icon-btn"
                    type="button"
                    onClick={() => onDeleteItem(it.id)}
                    aria-label="Delete item"
                  >
                    <img className="delete-icon" src={deleteLogo} alt="Delete" />
                  </button>
                </td>
              </tr>
            ))}

            {/* ✅ Form row MUST be the LAST row */}
            <tr className="form-row">
              <td className="muted"></td>

              <td>
                <input
                  className="input"
                  type="text"
                  placeholder=""
                  ref={itemName} // ✅ must use this ref
                />
              </td>

              <td>
                <select
                  className="input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value=""></option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </td>

              <td>
                <input
                  className="input"
                  type="number"
                  step="0.01"
                  placeholder="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </td>

              <td>
                <button className="add-btn" type="button" onClick={onAddItem}>
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {/* ✅ Error message must be shown just below the table */}
      <div id="error-message">
         {/* You MUST display the errorMsg state here. */
         errorMsg}
      </div>
    </>
  );
}

export default ItemManager;