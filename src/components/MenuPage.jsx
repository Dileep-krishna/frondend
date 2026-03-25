import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  getMenuTreeAPI,
  createMenuAPI,
  getMenuDetailsAPI,
} from "../services/allAPI";

function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [menuName, setMenuName] = useState("");
  const [description, setDescription] = useState("");
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMenus = async () => {
    try {
      setLoading(true);
      const res = await getMenuTreeAPI();
      if (res && res.status === 200) {
        setMenus(res.data.data || []);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const createMenu = async () => {
    if (!menuName.trim()) return alert("Menu name required");

    const data = {
      name: menuName,
      description,
      type: "menu",
      parentId: selectedMenu?._id || null,
    };

    try {
      const res = await createMenuAPI(data);
      if (res.status === 200 || res.status === 201) {
        fetchMenus();
        setMenuName("");
        setDescription("");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const createItem = async () => {
    if (!selectedMenu?._id) return alert("Select a menu first");

    const data = {
      name: itemName,
      price: itemPrice,
      type: "item",
      parentId: selectedMenu._id,
    };

    try {
      const res = await createMenuAPI(data);
      if (res.status === 200 || res.status === 201) {
        await handleMenuClick(selectedMenu._id);
        setItemName("");
        setItemPrice("");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleMenuClick = async (id) => {
    try {
      const res = await getMenuDetailsAPI(id);
      if (res.status === 200) {
        setSelectedMenu(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const renderMenus = (list) =>
    list.map((menu) => (
      <div key={menu._id} className="ms-2 ms-md-3">
        <div
          className={`p-2 border mb-1 menu-item ${
            selectedMenu?._id === menu._id
              ? "bg-primary text-white"
              : "bg-dark text-white border-secondary"
          }`}
          onClick={() => handleMenuClick(menu._id)}
        >
          📁 {menu.name}
        </div>

        {menu.subMenus?.length > 0 && (
          <div>{renderMenus(menu.subMenus)}</div>
        )}
      </div>
    ));

  const subMenus = selectedMenu?.subMenus || [];
  const items = selectedMenu?.items || [];

  return (
    <div className="bg-dark text-white min-vh-100 py-3">
      <div className="container">

        {/* HEADER */}
        <div className="d-flex justify-content-between border-bottom pb-3 mb-4">
          <h1 className="fw-bold text-warning">DEEPNETSOFT</h1>
          <div>
            <a href="#" className="text-white me-3">MENU</a>
            <a href="/reservation" className="text-white me-3">RESERVATION</a>
            <a href="/contact" className="text-white">CONTACT</a>
          </div>
        </div>

        {/* MAIN */}
        <div className="row">

          {/* LEFT PANEL */}
          <div className="col-md-4">
            <div className="card bg-secondary bg-opacity-25 border-secondary text-white">
              <div className="card-body">

                <h5 className="text-warning">Create Menu</h5>

                <p>Under: <b>{selectedMenu?.name || "Root"}</b></p>

                <input
                  className="form-control mb-2 bg-dark text-white border-secondary"
                  placeholder="Menu Name"
                  value={menuName}
                  onChange={(e) => setMenuName(e.target.value)}
                />

                <textarea
                  className="form-control mb-2 bg-dark text-white border-secondary"
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <button className="btn btn-warning w-100 mb-2" onClick={createMenu}>
                  Add Menu
                </button>

                <button
                  className="btn btn-outline-light w-100 mb-3"
                  onClick={() => setSelectedMenu(null)}
                >
                  Root Menu
                </button>

                <h6 className="text-warning">Menus</h6>

                <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                  {loading ? <p>Loading...</p> : renderMenus(menus)}
                </div>

              </div>
            </div>
          </div>

          {/* CENTER PANEL */}
          <div className="col-md-5">
            {selectedMenu ? (
              <div className="card bg-secondary bg-opacity-25 border-secondary text-white">
                <div className="card-body">

                  <h4 className="text-warning">{selectedMenu.name}</h4>
                  <p>{selectedMenu.description}</p>

                  <hr />

                  {/* ADD ITEM */}
                  <input
                    className="form-control mb-2 bg-dark text-white border-secondary"
                    placeholder="Item Name"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                  />

                  <input
                    className="form-control mb-2 bg-dark text-white border-secondary"
                    placeholder="Price"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
                  />

                  <button className="btn btn-success w-100 mb-3" onClick={createItem}>
                    Add Item
                  </button>

                  {/* SUBMENUS */}
                  <h6 className="text-warning">Submenus</h6>
                  {subMenus.length > 0 ? (
                    subMenus.map((m) => (
                      <div
                        key={m._id}
                        className="bg-dark text-white p-2 mb-2 rounded menu-item"
                        onClick={() => handleMenuClick(m._id)}
                      >
                        📁 {m.name}
                      </div>
                    ))
                  ) : (
                    <p>No submenus</p>
                  )}

                  <hr />

                  {/* ITEMS */}
                  <h6 className="text-warning">Items</h6>
                  {items.length > 0 ? (
                    items.map((item) => (
                      <div
                        key={item._id}
                        className="d-flex justify-content-between bg-dark text-white p-2 mb-2 rounded"
                      >
                        <span>🍔 {item.name}</span>
                        <span className="badge bg-warning text-dark">
                          ₹ {item.price}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p>No items</p>
                  )}

                </div>
              </div>
            ) : (
              <div className="text-center mt-5">
                <h5>Select a menu</h5>
              </div>
            )}
          </div>

          {/* RIGHT PANEL */}
          <div className="col-md-3">
            <div className="card bg-secondary bg-opacity-25 border-secondary text-white mb-3">
              <div className="card-body">
                <h6 className="text-warning">OPENING</h6>
                <p>12 PM – 12 AM</p>
              </div>
            </div>

            <div className="card bg-secondary bg-opacity-25 border-secondary text-white">
              <div className="card-body">
                <h6 className="text-warning">CONTACT</h6>
                <p>+91 9400613433</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* STYLE FIX */}
      <style>
        {`
          .menu-item {
            cursor: pointer;
            transition: 0.2s;
          }

          .menu-item:hover {
            background-color: #343a40 !important;
          }

          ::placeholder {
            color: #ccc !important;
          }
        `}
      </style>

    </div>
  );
}

export default MenuPage;