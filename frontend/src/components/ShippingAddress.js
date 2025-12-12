import React, { useContext, useState } from "react";
import SummaryApi from "../common";
import { useDispatch, useSelector } from "react-redux";
import Context from "../context";
import { toast } from "react-toastify";
import { setUserDetails } from "../store/userSlice";

// SHIPPING ADDRESS LIST (FIRST SCREEN)
export default function ShippingAddress() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [shippingAddress, setShippingAddress] = useState(false);

  const user = useSelector((state) => state?.user?.user);
  // console.log(user?.shippingAddress);

  const [address, setAddress] = useState();

  return (
    <div className="pb-4 max-w-3xl mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold">Shipping Address</h2>
      </div>

      {/* ADDRESS */}
      <div className="space-y-4">
        <div className="border rounded-lg py-2 px-4 shadow-sm bg-white">
          {user?.shippingAddress ? (
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">
                  {user?.shippingAddress.name}{" "}
                  <span className="ml-3">{user?.shippingAddress.phone}</span>
                </p>

                <p className="mt-2 text-sm">{user?.shippingAddress.address}</p>
                <p className="text-sm mt-1">{user?.shippingAddress.extra}</p>
              </div>

              <button
                onClick={() => setShowEditForm(true)}
                className="text-blue-600 text-sm"
              >
                EDIT
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <button
                onClick={() => setShowAddForm(true)}
                className="text-blue-600 text-sm"
              >
                ADD
              </button>
            </div>
          )}
        </div>
      </div>

      {/* POPUP FOR ADD */}
      {showAddForm && (
        <Modal onClose={() => setShowAddForm(false)}>
          <ShippingAddressForm
            onSave={(data) => {
              setAddress(data);
              setShowAddForm(false);
            }}
          />
        </Modal>
      )}

      {/* POPUP FOR EDIT */}
      {showEditForm && (
        <Modal onClose={() => setShowEditForm(false)}>
          <EditAddressForm
            existing={user?.shippingAddress}
            onSave={(data) => {
              setAddress(data);
              setShowEditForm(false);
            }}
          />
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

// ADD NEW ADDRESS FORM
function ShippingAddressForm({ onSave }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.user);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    tag: "HOME",
    address: "",
    extra: "",
  });
  // console.log(form)

  const handleSubmit = async () => {
    const response = await fetch(SummaryApi.updateShippingAddress.url, {
      method: SummaryApi.updateShippingAddress.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ form }),
    });

    const responseData = await response.json();
    // console.log(responseData.shippingAddress)

    if (responseData.success) {
      toast.success(responseData.message);
      dispatch(
          setUserDetails({
            ...currentUser,
            shippingAddress: responseData.shippingAddress,
          })
        );

      onSave(responseData.shippingAddress);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Add new shipping Address</h2>

      <FormFields form={form} setForm={setForm} />

      <div className="flex justify-between mt-8">
        <button className="bg-gray-200 px-6 py-2 rounded">CANCEL</button>
        <button
          onClick={handleSubmit}
          className="bg-teal-600 text-white px-6 py-2 rounded"
        >
          SAVE
        </button>
      </div>
    </div>
  );
}

// EDIT ADDRESS FORM
function EditAddressForm({ existing, onSave }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.user);

  const [form, setForm] = useState(existing);
  // console.log(form)

  const handleSubmit = async () => {
    const response = await fetch(SummaryApi.updateShippingAddress.url, {
      method: SummaryApi.updateShippingAddress.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ form }),
    });

    const responseData = await response.json();
    // console.log(responseData.shippingAddress)

    if (responseData.success) {
      toast.success(responseData.message);
      dispatch(
          setUserDetails({
            ...currentUser,
            shippingAddress: responseData.shippingAddress,
          })
        );

      onSave(responseData.shippingAddress);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Edit Shipping Address</h2>

      <FormFields form={form} setForm={setForm} />

      <div className="flex justify-between mt-8">
        <button className="bg-gray-200 px-6 py-2 rounded">CANCEL</button>
        <button
          onClick={handleSubmit}
          className="bg-teal-600 text-white px-6 py-2 rounded"
        >
          SAVE
        </button>
      </div>
    </div>
  );
}

// SHARED INPUT FIELDS
function FormFields({ form, setForm }) {
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4">
        <Input
          label="Full name"
          name="name"
          value={form.name}
          onChange={handle}
        />
        <Input
          label="Phone Number"
          name="phone"
          value={form.phone}
          onChange={handle}
        />
        <Input
          label="Address"
          name="address"
          value={form.address}
          onChange={handle}
        />
        <Input
          label="Extra Landmark"
          name="extra"
          value={form.extra}
          onChange={handle}
        />
      </div>
    </div>
  );
}

// SMALL INPUT COMPONENT
function Input({ label, name, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border rounded-md p-2"
      />
    </div>
  );
}
