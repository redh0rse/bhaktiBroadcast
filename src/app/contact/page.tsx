"use client";

import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Inquiry sent successfully!");
  };

  return (
    <div className="bg-slate-900">

      <section className="py-20 px-6 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-800 mb-8 text-center">
          Contact Us
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="p-3 border rounded text-amber-50"
            onChange={(e) => setForm({...form, name: e.target.value})}
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 border rounded text-amber-50"
            onChange={(e) => setForm({...form, email: e.target.value})}
          />
          <input
            type="text"
            placeholder="Phone"
            className="p-3 border rounded text-amber-50"
            onChange={(e) => setForm({...form, phone: e.target.value})}
          />
          <textarea
            placeholder="Message"
            className="p-3 border rounded text-amber-50"
            onChange={(e) => setForm({...form, message: e.target.value})}
          />

          <button className="bg-blue-700 text-white py-3 rounded">
            Send Inquiry
          </button>
        </form>

        <div className="mt-8 text-center text-amber-50">
          📞 +91 4651248941 <br/>
          📧 pujan0570@gmail.com
        </div>
      </section>
    </div>
  );
}
