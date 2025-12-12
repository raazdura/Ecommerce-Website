import React, { useState } from "react";

// SHIPPING ADDRESS LIST (FIRST SCREEN)
export default function ShippingAddressManager() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  // multiple addresses
  const [addresses, setAddresses] = useState([
    {
      name: "Raaz Dura",
      phone: "9701347880",
      tag: "HOME",
      addressLine:
        "Bharatpur - 9, Saradpur, Paras Buspark Area, Bharatpur, Bagmati Province",
      extra: "4 Seasons Restaurant and Party Venue",
    },
  ]);

  const [selectedId, setSelectedId] = useState(1); // always keeps one selected

  return (
    <div className=" pb-4 max-w-3xl mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold">Shipping Address</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="text-blue-600 text-sm"
        >
          Edit
        </button>
      </div>

      {/* ADDRESS LIST */}
      <div className="space-y-4">
        {addresses.map((a) => (
          <div
            key={a.id}
            className={`border rounded-lg py-2 px-4 shadow-sm bg-white cursor-pointer ${
              selectedId === a.id ? "border-blue-500" : ""
            }`}
            onClick={() => setSelectedId(a.id)}
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">
                  {a.name} <span className="ml-3">{a.phone}</span>
                </p>

                {/* <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded mt-2">
                  {a.tag}
                </span> */}

                <p className="mt-2 text-sm">{a.addressLine}</p>
                <p className="text-sm mt-1">{a.extra}</p>
              </div>

              {/* <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowEditForm(true);
                }}
                className="text-blue-600 text-sm"
              >
                EDIT
              </button> */}
            </div>
          </div>
        ))}
      </div>

      {/* POPUP FOR ADD NEW */}
      {showAddForm && (
        <Modal onClose={() => setShowAddForm(false)}>
          <ShippingAddressForm />
        </Modal>
      )}

      {/* POPUP FOR EDIT EXISTING */}
      {showEditForm && (
        <Modal onClose={() => setShowEditForm(false)}>
          <EditAddressForm />
        </Modal>
      )}
    </div>
  );
}

// GENERIC MODAL WRAPPER
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-3xl shadow-lg relative p-6">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

// ADD NEW ADDRESS FORM (you provided earlier)
function ShippingAddressForm() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Add new shipping Address</h2>

      <FormFields />

      {/* <Buttons /> */}
    </div>
  );
}

// EDIT ADDRESS FORM
function EditAddressForm() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Shipping Address</h2>

      <div className="border p-4 rounded-lg shadow-sm">
        <p className="font-semibold">
          Raaz Dura <span className="ml-3">9701347880</span>
        </p>
        <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded mt-2">
          HOME
        </span>
        <p className="mt-2">Bharatpur - 9, Saradpur</p>
        <p className="text-sm text-gray-600">
          Region: Bagmati Province - Bharatpur - Paras Buspark Area
        </p>

        <div className="flex gap-2 mt-4">
          <button className="border px-3 py-1 rounded text-sm">
            Default Shipping Address
          </button>
          <button className="border px-3 py-1 rounded text-sm">
            Default Billing Address
          </button>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button className="bg-gray-200 px-6 py-2 rounded">CANCEL</button>
        <button className="bg-teal-600 text-white px-6 py-2 rounded">
          SAVE
        </button>
      </div>
    </div>
  );
}

// SHARED FORM FIELDS
function FormFields() {
  return (
    <form action="#">
      <div className="grid md:grid-cols-2 gap-4">
        <Input label="Full name" placeholder="Enter your first and last name" />
        {/* <Select label="Region" placeholder="Please choose your region" /> */}
        <Input
          label="Phone Number"
          placeholder="Please enter your phone number"
        />
        {/* <Select label="City" placeholder="Please choose your city" /> */}
        <Input
          label="Address"
          placeholder="Please enter your address"
        />
        {/* <Input
          label="Building / House No / Floor / Street"
          placeholder="Please enter"
        /> */}
        {/* <Select label="Area" placeholder="Please choose your area" /> */}
        <Input
          label="Colony / Suburb / Locality / Landmark"
          placeholder="Please enter"
        />
        {/* <Input
          label="Address"
          placeholder="For Example: House# 123, Street# 123, ABC Road"
        /> */}

        
      </div>

      <div className="flex justify-between mt-8">
          <button className="bg-gray-200 px-6 py-2 rounded">CANCEL</button>
          <button className="bg-teal-600 text-white px-6 py-2 rounded">
            SAVE
          </button>
        </div>
    </form>
  );
}

// SMALL INPUT COMPONENT
function Input({ label, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        className="w-full border rounded-md p-2"
        placeholder={placeholder}
      />
    </div>
  );
}

// SMALL SELECT COMPONENT
function Select({ label, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <select className="w-full border rounded-md p-2">
        <option>{placeholder}</option>
      </select>
    </div>
  );
}

// LABEL BUTTONS
function Buttons() {
  return (
    <div className="mt-6">
      <p className="text-sm mb-3">Select a label for effective delivery:</p>
      <div className="flex gap-4">
        <button className="border rounded-md px-6 py-3 flex items-center gap-2 shadow-sm">
          <span>🏢</span> OFFICE
        </button>
        <button className="border rounded-md px-6 py-3 flex items-center gap-2 shadow-sm">
          <span>🏠</span> HOME
        </button>
      </div>
    </div>
  );
}
