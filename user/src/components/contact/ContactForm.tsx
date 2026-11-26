
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Send, User, Mail, Phone, MessageSquare } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Your enquiry has been submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const inputClass =
    "block w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="mt-5 w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:mt-6 sm:p-5">
      
      {/* HEADING */}
      <h2 className="text-lg font-bold text-blue-950 sm:text-xl">
        Send Us a Message
      </h2>

      <div className="mt-2 h-1 w-12 rounded-full bg-blue-800" />

      <p className="mt-2 text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
        Fill in the form below and we will get back to you as soon as possible.
      </p>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">

        {/* NAME AND EMAIL */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

          {/* NAME */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
              Your Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
              Your Email <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>

          {/* PHONE */}
          <div className="min-w-0 sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
              Phone Number
            </label>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>

        </div>

        {/* MESSAGE */}
        <div className="min-w-0">
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Message <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

            <textarea
              name="message"
              placeholder="Type your message here..."
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
              className={`${inputClass} min-h-[110px] resize-y pl-9 leading-5 sm:min-h-[120px]`}
            />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-300 sm:w-auto sm:py-2.5"
        >
          <Send size={15} />
          Send Message
        </button>

      </form>
    </div>
  );
};

export default ContactForm;
