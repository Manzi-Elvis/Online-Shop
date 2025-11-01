"use client";

import React, { useState } from "react";

interface ProductData {
  name: string;
  price: string;
  category: string;
  description: string;
  stock: string;
}

export default function AddProductPage() {
  const [formData, setFormData] = useState<ProductData>({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: "",
  });

  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setImages(files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key as keyof ProductData]);
    });
    images.forEach((img) => data.append("images", img));

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: data,
      });

      if (!res.ok) throw new Error("Failed to add product");

      alert("✅ Product added successfully!");
      setFormData({ name: "", price: "", category: "", description: "", stock: "" });
      setImages([]);
      setPreviewUrls([]);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-center mb-6 text-[#009AEE]">Add New Product</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Product Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Smart TV 55''"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#009AEE] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Price (RWF)</label>
              <input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 120000"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#009AEE] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Stock Quantity</label>
              <input
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="e.g. 25"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#009AEE] focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Electronics"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#009AEE] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product..."
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#009AEE] focus:outline-none"
              required
            />
          </div>

          {/* Upload Images */}
<div>
  <label className="block text-sm font-medium mb-2">Upload Images</label>
  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:border-[#009AEE] transition">
    <input
      type="file"
      multiple
      accept="image/*"
      onChange={handleFileChange}
      className="hidden"
      id="imageUpload"
    />
    <label htmlFor="imageUpload" className="cursor-pointer text-center">
      <span className="text-[#009AEE] font-semibold">Click to upload</span> or drag and drop
      <br />
      <span className="text-xs text-gray-400">You can select multiple images</span>
    </label>
  </div>

  {previewUrls.length > 0 && (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
      {previewUrls.map((url, idx) => (
        <div key={idx} className="relative group">
          <img
            src={url}
            alt={`Preview ${idx + 1}`}
            className="h-32 w-full object-cover rounded-lg border border-gray-200"
          />
          <button
            type="button"
            onClick={() => {
              setPreviewUrls(previewUrls.filter((_, i) => i !== idx));
              setImages(images.filter((_, i) => i !== idx));
            }}
            className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )}
</div>


          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#009AEE] text-white rounded-lg text-lg font-semibold hover:bg-[#0085D2] transition-all disabled:opacity-60"
          >
            {isSubmitting ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </main>
  );
}
