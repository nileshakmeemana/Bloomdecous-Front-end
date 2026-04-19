"use client";

import { API_BASE_URL } from "@/lib/config";
import { useState, useEffect } from "react";
import Message from "./message";

export default function Booking() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
    address: "",
    subject: "",
    message: "",
  });

  const [company, setCompany] = useState({
    Company_Name: "",
    Company_Email: "",
    Company_Address: "",
    Company_Tel1: "",
    Company_Tel2: "",
    Company_Tel3: "",
  });

  const [showMessage, setShowMessage] = useState(false);
  const [messageStatus, setMessageStatus] = useState("success");

  /* =========================
     FETCH COMPANY DETAILS
  ========================= */
  useEffect(() => {
    fetch(API_BASE_URL + "API/Public/getCompanyDetails.php")
      .then((res) => res.json())
      .then((data) => {
        setCompany({
          Company_Name: data.Company_Name || "",
          Company_Email: data.Company_Email || "",
          Company_Address: data.Company_Address || "",
          Company_Tel1: data.Company_Tel1 || "",
          Company_Tel2: data.Company_Tel2 || "",
          Company_Tel3: data.Company_Tel3 || "",
        });
      })
      .catch(console.error);
  }, []);

  /* =========================
     HANDLE INPUT CHANGE
  ========================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* =========================
     FETCH CUSTOMER BY EMAIL
  ========================= */
  const fetchCustomerByEmail = async () => {
    if (!formData.email) return;

    try {
      const res = await fetch(
        API_BASE_URL + "API/Public/getCustomerDetails.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ Customer_Email: formData.email }),
        }
      );

      const data = await res.json();

      if (data.success && data.data) {
        setFormData((prev) => ({
          ...prev,
          name: data.data.Customer_Name || "",
          phone: data.data.Customer_Contact || "",
          address: data.data.Customer_Address || "",
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          name: "",
          phone: "",
          address: "",
        }));
      }
    } catch (error) {
      console.error("Error fetching customer details:", error);
    }
  };

  /* =========================
     SUBMIT FORM
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        API_BASE_URL + "API/Public/saveDetails.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            Customer_Email: formData.email,
            Customer_Name: formData.name,
            Customer_Contact: formData.phone,
            Customer_Address: formData.address,
            Subject: formData.subject,
            Message: formData.message,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setMessageStatus("success");
        setShowMessage(true);
        sendConfirmationEmail();
        sendSubmitEmail();
        setFormData({
          email: "",
          name: "",
          phone: "",
          address: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setShowMessage(false), 5000);
      } else {
        setMessageStatus("error");
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 5000);
        console.error(data.alert || "Failed to save data");
      }
    } catch (error) {
      setMessageStatus("error");
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 5000);
      console.error("Server error:", error);
    }
  };

  /* =========================
     EMAIL FUNCTIONS (UNCHANGED)
  ========================= */
  const sendConfirmationEmail = () => {
    const emailBody = `
    <div style="font-family: Arial, sans-serif; background-color:#f6f6f6; padding:30px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:auto; background-color:#ffffff; border-radius:8px; overflow:hidden;">
        <tr>
          <td style="background:#b19316;padding:20px;text-align:center;color:#ffffff;">
            <h2 style="margin:0;">Confirmation</h2>
          </td>
        </tr>
        <tr>
          <td style="padding-top:20px;text-align:center;">
            <img src="${API_BASE_URL}Web/Views/assets/img/logo.png" alt="Logo">
          </td>
        </tr>
        <tr>
          <td style="padding:30px;">
            <p style="font-size:15px;color:#333;">
              Dear <b>${formData.name}</b>,
            </p>
            <p style="font-size:14px;color:#555;">
              Thank you for choosing <b>${company.Company_Name}</b>.  
              Your inquiry has been <b>successfully submited</b>. Our team member will contact you shortly to discuss further details.
            </p>
            <p style="font-size:15px;color:#333;">Thanks & Regards <br><b>${company.Company_Name}</b>,</p>
          </td>
        </tr>
        <tr>
          <td style="background:#f9f9f9;padding:20px;text-align:center;font-size:12px;color:#777;">
            <b>${company.Company_Name}</b><br>
            ${company.Company_Address}<br>
            Email: ${company.Company_Email}<br>
            Contact: ${company.Company_Tel1}
          </td>
        </tr>
      </table>
    </div>`;

    sendEmail(company.Company_Email, company.Company_Name, formData.email, "Inquiry Submission", emailBody);
  };

  const sendSubmitEmail = () => {
    const emailBody = `
    <div style="font-family: Arial, sans-serif; background-color:#f6f6f6; padding:30px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:auto; background-color:#ffffff; border-radius:8px; overflow:hidden;">
        <tr>
          <td style="background:#b19316;padding:20px;text-align:center;color:#ffffff;">
            <h2 style="margin:0;">Inquiry</h2>
          </td>
        </tr>
        <tr>
          <td style="padding-top:20px;text-align:center;">
            <img src="${API_BASE_URL}Web/Views/assets/img/logo.png" alt="Logo">
          </td>
        </tr>
        <tr>
          <td style="padding:30px;">
            <p style="font-size:15px;color:#333;">
              New inquiry from <b>${formData.name}</b>,
            </p>
            <p style="font-size:14px;color:#555;">
              ${formData.message}  
            </p>
            <p style="font-size:15px;color:#333;">Thanks & Regards<br>
            <b>${formData.name}</b>
            ${formData.address}
            Email: ${formData.email}<br>
            Contact: ${formData.phone}
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:#f9f9f9;padding:20px;text-align:center;font-size:12px;color:#777;">
            <b>${company.Company_Name}</b><br>
            ${company.Company_Address}<br>
            Email: ${company.Company_Email}<br>
            Contact: ${company.Company_Tel1}
          </td>
        </tr>
      </table>
    </div>`;

    receiverEmail(formData.email, formData.name, company.Company_Email, `New Inquiry | ${formData.subject}`, emailBody);
  };

  const sendEmail = async (from, name, to, subject, body) => {
    await fetch(API_BASE_URL + "sendEmail.php", {
      method: "POST",
      body: new URLSearchParams({ from, name, to, subject, body }),
    });
  };

  const receiverEmail = async (from, name, to, subject, body) => {
    await fetch(API_BASE_URL + "sendEmail.php", {
      method: "POST",
      body: new URLSearchParams({ from, name, to, subject, body }),
    });
  };

  /* =========================
     RENDER — NEW UI
  ========================= */
  return (
    <>
      <section className="py-20 px-4" id="contact-us">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="inline-block text-xs bg-[#b19316] text-white font-medium px-3 py-1 rounded-full mb-4">
            Check Booking
          </p>
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Let's Get In Touch.
          </h1>
          <p className="text-gray-500 text-sm">
            Or just reach out manually to us at{" "}
            <a href="/" className="text-[#b19316] hover:underline">
              bloomdecous@gmail.com
            </a>
          </p>
        </div>

        {/* Two-column card */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row border border-gray-100">

          {/* LEFT — Contact Info */}
          <div className="md:w-2/5 bg-white p-8 border-r border-gray-100">
            <h2 className="text-xl font-semibold text-slate-800 mb-12">Get In Touch</h2>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{backgroundColor: "#b193161f"}}>
                  <svg className="w-5 h-5 text-[#b19316]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Email</p>
                  <p className="text-sm text-gray-500">{company.Company_Email || "hello@example.com"}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{backgroundColor: "#b193161f"}}>
                  <svg className="w-5 h-5 text-[#b19316]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Phone</p>
                  <p className="text-sm text-gray-500">
                    {[company.Company_Tel1, company.Company_Tel2, company.Company_Tel3]
                      .filter(Boolean)
                      .join(", ") || "+1 (555) 000-0000"}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{backgroundColor: "#b193161f"}}>
                  <svg className="w-5 h-5 text-[#b19316]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Address</p>
                  <p className="text-sm text-gray-500 whitespace-pre-line">{company.Company_Address || "123 Main Street\nCity, Country"}</p>
                </div>
              </div>

              {/* Business Hours */}
              {/* <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{backgroundColor: "#b193161f"}}>
                  <svg className="w-5 h-5 text-[#b19316]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Business Hours</p>
                  <p className="text-sm text-gray-500">Monday - Friday: 9:00 AM – 6:00 PM</p>
                  <p className="text-sm text-gray-500">Saturday: 10:00 AM – 4:00 PM</p>
                  <p className="text-sm text-gray-500">Sunday: Closed</p>
                </div>
              </div> */}

              {/* Social Media */}
              <div className="flex flex-col items-center pt-4">
                <div className="flex flex-col items-center">
                  <p className="text-sm font-semibold text-slate-700 mb-3">Follow Us On</p>
                  <div className="flex items-center gap-3">
 
                    {/* Facebook */}
                    <a
                      href="https://www.facebook.com/happycakesrandy"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition"
                      style={{backgroundColor: "#1877F21a"}}
                    >
                      <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
 
                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/bloomdecous"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition"
                      style={{backgroundColor: "#E10F791a"}}
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <defs>
                          <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#FFDC80" />
                            <stop offset="25%" stopColor="#FCAF45" />
                            <stop offset="50%" stopColor="#F77737" />
                            <stop offset="75%" stopColor="#C13584" />
                            <stop offset="100%" stopColor="#833AB4" />
                          </linearGradient>
                        </defs>
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#ig-grad)" strokeWidth="2" fill="none" />
                        <circle cx="12" cy="12" r="3" stroke="url(#ig-grad)" strokeWidth="2" fill="none" />
                        <circle cx="17.5" cy="6.5" r="1" fill="url(#ig-grad)" stroke="none" />
                      </svg>
                    </a>
 
                    {/* TikTok */}
                    <a
                      href="https://www.tiktok.com/@bloomdeco"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition"
                      style={{backgroundColor: "#0000001a"}}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                      </svg>
                    </a>
 
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="md:w-3/5 p-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">Send Us a Message</h2>

            <form onSubmit={handleSubmit} className="text-sm text-slate-700">
              {/* Row 1: Full Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block font-medium mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={fetchCustomerByEmail}
                    placeholder="john@example.com"
                    className="h-10 w-full px-4 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="h-10 w-full px-4 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm"
                    required
                  />
                </div>
              </div>

              {/* Row 2: Phone + Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block font-medium mb-1">Phone Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className="h-10 w-full px-4 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Address <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address.replace(/<[^>]*>/g, "")}
                    onChange={handleChange}
                    placeholder="Your Address"
                    className="h-10 w-full px-4 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mb-4">
                <label className="block font-medium mb-1">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter your subject"
                  className="h-10 w-full px-4 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm"
                  required
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block font-medium mb-1">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your requirements..."
                  className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-1 focus:ring-[#b19316] text-sm resize-none"
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn mt-5 w-full py-2.5 rounded-full bg-[#b19316] text-white hover:bg-indigo-600 transition"
              >
                Submit Form
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MESSAGE NOTIFICATION — Bottom Right */}
      {showMessage && (
        <div className="fixed bottom-6 right-6 z-50">
          <Message
            status={messageStatus}
            onClose={() => setShowMessage(false)}
          />
        </div>
      )}
    </>
  );
}