import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";

import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  House,
  Bookmark,
  CalendarDays,
  IndianRupee,
  Contact,
  Shapes,
  ChevronRight,
  Phone,
  Plus,
  PackagePlus,
} from "lucide-react";

import {
  useCategories,
  addCategory,
  addSubcategory,
  addProduct,
} from "../utils/categoryStore";

// Convert uploaded image into a data URL
const fileToDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Image upload failed"));

    reader.readAsDataURL(file);
  });
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const [activeLink, setActiveLink] = useState("Home");

  const [showProductForm, setShowProductForm] = useState(false);

  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [newCategoryImage, setNewCategoryImage] = useState(null);

  const [showSubcategoryForm, setShowSubcategoryForm] = useState(false);
  const [newSubcategoryTitle, setNewSubcategoryTitle] = useState("");
  const [newSubcategoryImage, setNewSubcategoryImage] = useState(null);

  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const categories = useCategories();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      categoryId: "",
      subcategoryId: "",
      title: "",
      price: "",
      description: "",
    },
  });

  const selectedCategoryId = watch("categoryId");

  const selectedCategory = categories.find(
    (item) => item.id === selectedCategoryId
  );

  const subcategories = selectedCategory?.subcategories || [];

  const WHATSAPP_URL =
    "https://wa.me/918948875788?text=Hello%2C%20I%20am%20interested%20in%20NewPali%20Tents.%20Please%20share%20more%20details.";

  const sidebarLinks = [
    { name: "Home", path: "/", icon: House },
    { name: "Saved Shortlist", path: "/saved-shortlist", icon: Bookmark },
    { name: "Request Quote", path: "/contact", icon: IndianRupee },
    { name: "Contact Us", path: "/contact", icon: Contact },
    { name: "Category", path: "/", icon: Shapes },
  ];

  const closeMenu = () => setIsOpen(false);

  const openProductForm = () => {
    setMessage("");
    setIsOpen(false);
    setShowProductForm(true);
  };

  const closeProductForm = () => {
    setShowProductForm(false);
    setShowCategoryForm(false);
    setShowSubcategoryForm(false);
    setMessage("");

    setNewCategoryTitle("");
    setNewCategoryImage(null);
    setNewSubcategoryTitle("");
    setNewSubcategoryImage(null);

    reset({
      categoryId: "",
      subcategoryId: "",
      title: "",
      price: "",
      description: "",
    });
  };

  const goToCategory = (isMobile = false) => {
    setActiveLink("Category");

    if (isMobile) closeMenu();

    const scroll = () => {
      document.getElementById("category")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollToCategory: true } });
    } else {
      setTimeout(scroll, isMobile ? 350 : 0);
    }
  };

  // ADD CATEGORY
  const handleAddCategory = async (e) => {
    e.preventDefault();

    if (!newCategoryTitle.trim()) {
      setMessage("Please enter category name.");
      return;
    }

    try {
      const image = newCategoryImage
        ? await fileToDataURL(newCategoryImage)
        : "/categories/imgone.webp";

      const newCategory = addCategory({
        title: newCategoryTitle,
        image,
      });

      if (!newCategory) {
        setMessage("Category already exists or could not be saved.");
        return;
      }

      setValue("categoryId", newCategory.id);
      setValue("subcategoryId", "");

      setNewCategoryTitle("");
      setNewCategoryImage(null);
      setShowCategoryForm(false);

      setMessage("Category added successfully!");
    } catch (error) {
      console.error("Add Category Error:", error);
      setMessage("Unable to add category.");
    }
  };

  // ADD SUBCATEGORY
  const handleAddSubcategory = async (e) => {
    e.preventDefault();

    if (!selectedCategoryId) {
      setMessage("Please select a category first.");
      return;
    }

    if (!newSubcategoryTitle.trim()) {
      setMessage("Please enter subcategory name.");
      return;
    }

    try {
      const image = newSubcategoryImage
        ? await fileToDataURL(newSubcategoryImage)
        : selectedCategory?.image || "/categories/imgone.webp";

      const newSubcategory = addSubcategory({
        categoryId: selectedCategoryId,
        title: newSubcategoryTitle,
        image,
      });

      if (!newSubcategory) {
        setMessage("Subcategory already exists or could not be saved.");
        return;
      }

      setValue("subcategoryId", newSubcategory.id);

      setNewSubcategoryTitle("");
      setNewSubcategoryImage(null);
      setShowSubcategoryForm(false);

      setMessage("Subcategory added successfully!");
    } catch (error) {
      console.error("Add Subcategory Error:", error);
      setMessage("Unable to add subcategory.");
    }
  };

  // ADD PRODUCT
  const handleAddProduct = async (data) => {
    setMessage("");

    try {
      const imageFile = data.image?.[0];

      if (!imageFile) {
        setMessage("Please upload a product image.");
        return;
      }

      if (
        selectedCategory?.subcategories?.length > 0 &&
        !data.subcategoryId
      ) {
        setMessage("Please select a subcategory.");
        return;
      }

      const image = await fileToDataURL(imageFile);

      const newProduct = addProduct({
        categoryId: data.categoryId,
        subcategoryId: data.subcategoryId,
        title: data.title,
        price: data.price,
        description: data.description,
        image,
      });

      if (!newProduct) {
        setMessage("Product could not be saved. Check the console.");
        return;
      }

      console.log("PRODUCT ADDED SUCCESSFULLY:", newProduct);

      setMessage("Product added successfully!");

      reset({
        categoryId: data.categoryId,
        subcategoryId: data.subcategoryId,
        title: "",
        price: "",
        description: "",
      });

      const imageInput = document.getElementById("product-image");

      if (imageInput) imageInput.value = "";
    } catch (error) {
      console.error("Add Product Error:", error);
      setMessage("Something went wrong while adding product.");
    }
  };

  const sidebarVariants = {
    hidden: { x: "-100%" },
    visible: {
      x: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      x: "-100%",
      transition: { duration: 0.25 },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.06,
        duration: 0.3,
      },
    }),
  };

  const BrandName = ({ sidebar = false }) => (
    <Link
      to="/"
      onClick={() => {
        setActiveLink("Home");
        closeMenu();
      }}
      className="flex flex-col leading-none"
    >
      <span
        className={`font-serif font-bold tracking-tight text-white ${
          sidebar ? "text-[27px]" : "text-[22px] sm:text-[26px]"
        }`}
      >
        NewPali
      </span>

      <span
        className={`mt-1 font-extrabold uppercase text-[#FFE5D2] ${
          sidebar
            ? "text-[13px] tracking-[6px]"
            : "text-[11px] tracking-[6px]"
        }`}
      >
        TENTS
      </span>
    </Link>
  );

  return (
    <>
      {/* NAVBAR - SAME DESIGN ON ALL SCREENS */}

      <header className="sticky top-0 z-50 border-b border-[#8E4935] bg-[#A65D42] shadow-md">
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-3 sm:px-6">

          {/* LEFT SIDE */}

          <div className="flex min-w-0 items-center gap-3">
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              whileTap={{ scale: 0.88 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center text-white"
            >
              <Menu size={26} />
            </motion.button>

            <BrandName />
          </div>

          {/* DESKTOP NAVIGATION HIDDEN */}

          <nav className="hidden" />

          {/* RIGHT ICONS */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">

            {/* SEARCH */}

            <button
              type="button"
              aria-label="Search"
              className="flex h-9 w-9 items-center justify-center text-white"
            >
              <Search size={21} />
            </button>

            {/* ADD PRODUCT */}

            <motion.button
              type="button"
              onClick={openProductForm}
              whileTap={{ scale: 0.9 }}
              aria-label="Add Product"
              title="Add Product"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#A65D42] shadow-md transition hover:bg-[#FFE5D2]"
            >
              <Plus size={23} strokeWidth={2.5} />
            </motion.button>

            {/* PROJECT PLANNER */}

            <Link
              to="/contact"
              aria-label="Project Planner"
              className="text-white transition hover:scale-110 hover:text-[#FFE5D2]"
            >
              <CalendarDays size={22} />
            </Link>

            {/* SAVED */}

            <Link
              to="/saved-shortlist"
              aria-label="Saved Shortlist"
              className="text-white transition hover:scale-110 hover:text-[#FFE5D2]"
            >
              <Bookmark size={22} />
            </Link>

            {/* PHONE */}

            <a
              href="tel:+91000000000"
              aria-label="Call us"
              className="hidden text-white transition hover:scale-110 sm:block"
            >
              <Phone size={22} />
            </a>

            {/* WHATSAPP */}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
              >
                <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.08.8.82-3-.2-.31A8.18 8.18 0 1 1 12.04 20.1Zm4.49-6.13c-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.12-.57.12-.17.25-.65.81-.8.97-.15.17-.3.19-.55.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.78.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z" />
              </svg>
            </a>

            {/* CART */}

            <button
              type="button"
              aria-label="Shopping cart"
              className="hidden text-white"
            >
              <ShoppingCart size={21} />
            </button>

            {/* PROFILE */}

            <button
              type="button"
              aria-label="Profile"
              className="hidden text-white"
            >
              <UserRound size={21} />
            </button>
          </div>
        </div>
      </header>

      {/* ADD PRODUCT MODAL */}

      <AnimatePresence>
        {showProductForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-5"
            onClick={closeProductForm}
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-2xl bg-[#FFFAF5] shadow-2xl"
            >

              {/* MODAL HEADER */}

              <div className="sticky top-0 z-10 flex items-center justify-between bg-[#A65D42] px-5 py-4 text-white sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <PackagePlus size={22} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold sm:text-xl">
                      Add New Product
                    </h2>
                    <p className="text-xs text-[#FFE5D2]">
                      Add products to your collection
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeProductForm}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">

                {/* CATEGORY SELECT */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                    Select Category *
                  </label>

                  <select
                    {...register("categoryId", {
                      required: "Please select a category",
                    })}
                    onChange={(e) => {
                      setValue("categoryId", e.target.value);
                      setValue("subcategoryId", "");
                      setMessage("");
                    }}
                    className="w-full rounded-lg border border-[#E3C9BA] bg-white px-4 py-3 text-sm text-[#49372E] outline-none focus:border-[#A65D42]"
                  >
                    <option value="">Choose Category</option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.title}
                      </option>
                    ))}
                  </select>

                  {errors.categoryId && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.categoryId.message}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setShowCategoryForm(!showCategoryForm);
                      setShowSubcategoryForm(false);
                      setMessage("");
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A65D42] hover:underline"
                  >
                    <Plus size={16} />
                    Add New Category
                  </button>
                </div>

                {/* NEW CATEGORY FORM */}

                {showCategoryForm && (
                  <form
                    onSubmit={handleAddCategory}
                    className="space-y-3 rounded-xl border border-[#E3C9BA] bg-white p-4"
                  >
                    <h3 className="font-bold text-[#49372E]">
                      Create New Category
                    </h3>

                    <input
                      value={newCategoryTitle}
                      onChange={(e) => setNewCategoryTitle(e.target.value)}
                      placeholder="Enter category name"
                      className="w-full rounded-lg border border-[#E3C9BA] px-3 py-2.5 text-sm outline-none focus:border-[#A65D42]"
                    />

                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#80695C]">
                        Category Image
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setNewCategoryImage(e.target.files?.[0] || null)
                        }
                        className="w-full text-xs text-[#80695C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F3E3D8] file:px-3 file:py-2 file:text-[#A65D42]"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="rounded-lg bg-[#A65D42] px-4 py-2 text-sm font-semibold text-white hover:bg-[#914B35]"
                      >
                        Save Category
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowCategoryForm(false)}
                        className="rounded-lg border border-[#E3C9BA] px-4 py-2 text-sm text-[#80695C]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* SUBCATEGORY */}

                {selectedCategory && (
                  <div>
                    {subcategories.length > 0 && (
                      <>
                        <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                          Select Subcategory *
                        </label>

                        <select
                          {...register("subcategoryId", {
                            required:
                              subcategories.length > 0
                                ? "Please select a subcategory"
                                : false,
                          })}
                          className="w-full rounded-lg border border-[#E3C9BA] bg-white px-4 py-3 text-sm text-[#49372E] outline-none focus:border-[#A65D42]"
                        >
                          <option value="">Choose Subcategory</option>

                          {subcategories.map((sub) => (
                            <option key={sub.id} value={sub.id}>
                              {sub.title}
                            </option>
                          ))}
                        </select>

                        {errors.subcategoryId && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.subcategoryId.message}
                          </p>
                        )}
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setShowSubcategoryForm(!showSubcategoryForm);
                        setShowCategoryForm(false);
                        setMessage("");
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A65D42] hover:underline"
                    >
                      <Plus size={16} />
                      Add New Subcategory
                    </button>

                    {subcategories.length === 0 && (
                      <p className="mt-2 text-xs text-[#8C796D]">
                        This category has no subcategories. Your product will
                        be added directly to this category.
                      </p>
                    )}
                  </div>
                )}

                {/* NEW SUBCATEGORY FORM */}

                {showSubcategoryForm && selectedCategory && (
                  <form
                    onSubmit={handleAddSubcategory}
                    className="space-y-3 rounded-xl border border-[#E3C9BA] bg-white p-4"
                  >
                    <h3 className="font-bold text-[#49372E]">
                      Create New Subcategory
                    </h3>

                    <p className="text-xs text-[#8C796D]">
                      Category: {selectedCategory.title}
                    </p>

                    <input
                      value={newSubcategoryTitle}
                      onChange={(e) => setNewSubcategoryTitle(e.target.value)}
                      placeholder="Enter subcategory name"
                      className="w-full rounded-lg border border-[#E3C9BA] px-3 py-2.5 text-sm outline-none focus:border-[#A65D42]"
                    />

                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#80695C]">
                        Subcategory Image
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setNewSubcategoryImage(e.target.files?.[0] || null)
                        }
                        className="w-full text-xs text-[#80695C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F3E3D8] file:px-3 file:py-2 file:text-[#A65D42]"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="rounded-lg bg-[#A65D42] px-4 py-2 text-sm font-semibold text-white hover:bg-[#914B35]"
                      >
                        Save Subcategory
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowSubcategoryForm(false)}
                        className="rounded-lg border border-[#E3C9BA] px-4 py-2 text-sm text-[#80695C]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* PRODUCT FORM */}

                <form
                  onSubmit={handleSubmit(handleAddProduct)}
                  className="space-y-4"
                >
                  <div className="border-t border-[#E8D4C9] pt-4">
                    <h3 className="mb-4 font-bold text-[#49372E]">
                      Product Details
                    </h3>

                    {/* PRODUCT NAME */}

                    <div className="mb-4">
                      <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                        Product Name *
                      </label>

                      <input
                        {...register("title", {
                          required: "Product name is required",
                        })}
                        placeholder="Enter product name"
                        className="w-full rounded-lg border border-[#E3C9BA] bg-white px-4 py-3 text-sm outline-none focus:border-[#A65D42]"
                      />

                      {errors.title && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.title.message}
                        </p>
                      )}
                    </div>

                    {/* PRICE */}

                    <div className="mb-4">
                      <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                        Product Price
                      </label>

                      <input
                        {...register("price")}
                        placeholder="Example: ₹500"
                        className="w-full rounded-lg border border-[#E3C9BA] bg-white px-4 py-3 text-sm outline-none focus:border-[#A65D42]"
                      />
                    </div>

                    {/* DESCRIPTION */}

                    <div className="mb-4">
                      <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                        Product Description
                      </label>

                      <textarea
                        {...register("description")}
                        rows={3}
                        placeholder="Enter product description"
                        className="w-full resize-none rounded-lg border border-[#E3C9BA] bg-white px-4 py-3 text-sm outline-none focus:border-[#A65D42]"
                      />
                    </div>

                    {/* PRODUCT IMAGE */}

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#49372E]">
                        Product Image *
                      </label>

                      <input
                        id="product-image"
                        type="file"
                        accept="image/*"
                        {...register("image", {
                          required: "Please upload a product image",
                        })}
                        className="w-full rounded-lg border border-[#E3C9BA] bg-white p-2 text-xs text-[#80695C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F3E3D8] file:px-3 file:py-2 file:font-semibold file:text-[#A65D42]"
                      />

                      {errors.image && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.image.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* MESSAGE */}

                  {message && (
                    <p className="rounded-lg bg-[#F3E3D8] px-3 py-2 text-sm font-medium text-[#49372E]">
                      {message}
                    </p>
                  )}

                  {/* SAVE PRODUCT */}

                  <button
                    type="submit"
                    disabled={!selectedCategory}
                    className="w-full rounded-lg bg-[#A65D42] py-3.5 text-sm font-bold text-white transition hover:bg-[#914B35] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Save Product
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDEBAR - SAME ON MOBILE AND DESKTOP */}

      <AnimatePresence>
        {isOpen && (
          <>
            {/* OVERLAY */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-black/50"
            />

            {/* SIDEBAR */}

            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 left-0 z-[70] flex h-[100dvh] w-[310px] max-w-[88vw] flex-col overflow-hidden bg-[#FFF5F0] shadow-2xl"
            >
              {/* SIDEBAR HEADER */}

              <div className="relative flex h-[125px] min-h-[125px] shrink-0 flex-col justify-center border-b border-[#8E4935] bg-[#A65D42] px-6">
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#914B35] text-white transition hover:rotate-90"
                >
                  <X size={19} />
                </button>

                <BrandName sidebar />
              </div>

              {/* SIDEBAR LINKS */}

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#FFF5F0] px-4 py-5">
                <nav className="flex flex-col gap-2">
                  {sidebarLinks.map((link, index) => {
                    const Icon = link.icon;

                    return (
                      <motion.div
                        key={link.name}
                        custom={index}
                        variants={linkVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        {link.name === "Category" ? (
                          <button
                            type="button"
                            onClick={() => goToCategory(true)}
                            className={`group flex min-h-[52px] w-full items-center justify-between rounded-lg px-4 text-left transition-all ${
                              activeLink === "Category"
                                ? "bg-[#A65D42] text-white"
                                : "text-[#49372E] hover:bg-[#F3E3D8]"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon size={20} strokeWidth={1.8} />

                              <span className="text-sm font-medium tracking-wide">
                                Category
                              </span>
                            </span>

                            <ChevronRight size={17} />
                          </button>
                        ) : (
                          <Link
                            to={link.path}
                            onClick={() => {
                              setActiveLink(link.name);
                              closeMenu();
                            }}
                            className={`group flex min-h-[52px] items-center justify-between rounded-lg px-4 transition-all ${
                              activeLink === link.name
                                ? "bg-[#A65D42] text-white"
                                : "text-[#49372E] hover:bg-[#F3E3D8]"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon size={20} strokeWidth={1.8} />

                              <span className="text-sm font-medium tracking-wide">
                                {link.name}
                              </span>
                            </span>

                            <ChevronRight
                              size={17}
                              className="transition group-hover:translate-x-1"
                            />
                          </Link>
                        )}
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* SIDEBAR FOOTER */}

              <div className="flex h-[65px] min-h-[65px] shrink-0 items-center justify-center border-t border-[#8E4935] bg-[#A65D42] px-4">
                <p className="text-center text-[11px] font-bold tracking-[3px] text-[#FFE5D2]">
                  NEWPALI TENTS
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
