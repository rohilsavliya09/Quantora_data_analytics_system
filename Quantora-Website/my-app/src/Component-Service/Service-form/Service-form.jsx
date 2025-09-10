import React, { useState } from "react";
import "./Service-form.css";

const Serviceform = () => {
  const [formData, setFormData] = useState({
    rating: "",
    review: "",
    improvement: "",
    name: "",
    email: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.rating) newErrors.rating = "Rating is required";
    if (!formData.review) newErrors.review = "Review is required";
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Step 1: validate
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Step 2: send data to backend
    try {
      const response = await fetch("http://localhost:3000/Feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccessMsg("✅ Thank you for your feedback!");
        setFormData({
          rating: "",
          review: "",
          improvement: "",
          name: "",
          email: "",
          phone: ""
        });
        setErrors({});
      } else {
        setSuccessMsg("❌ Failed to submit feedback. Try again!");
      }
    } catch (error) {
      console.error("Error:", error);
      setSuccessMsg("⚠️ Server error. Please try later!");
    }
  };

  return (
    <div className="contact-form-container">
      <h2>Service Feedback Form</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        
        {/* Rating */}
        <div className="form-group">
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value="">Select Rating ⭐</option>
            <option value="poor">⭐ - Poor</option>
            <option value="Fair">⭐⭐ - Fair</option>
            <option value="Good">⭐⭐⭐ - Good</option>
            <option value="Very Good">⭐⭐⭐⭐ - Very Good</option>
            <option value="Excellent">⭐⭐⭐⭐⭐ - Excellent</option>
          </select>
          {errors.rating && <p className="error-text">{errors.rating}</p>}
        </div>

        {/* Review Message */}
        <div className="form-group">
          <textarea
            name="review"
            placeholder="Write your review..."
            value={formData.review}
            onChange={handleChange}
          />
          {errors.review && <p className="error-text">{errors.review}</p>}
        </div>

        {/* Improvement */}
        <div className="form-group">
          <textarea
            name="improvement"
            placeholder="What can we improve?"
            value={formData.improvement}
            onChange={handleChange}
          />
        </div>

        {/* Name */}
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="form-group">
          <input
            type="text"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Feedback
        </button>
      </form>

      {successMsg && <p className="success-text">{successMsg}</p>}
    </div>
  );
};

export default Serviceform;
