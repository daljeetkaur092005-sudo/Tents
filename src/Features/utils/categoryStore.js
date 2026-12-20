
import { useSyncExternalStore } from "react";
import { categories as initialCategories } from "../components/categoriesData";

const STORAGE_KEY = "newpali_categories";

// LOAD CATEGORIES
const loadCategories = () => {
  try {
    if (typeof window === "undefined") return initialCategories;

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      if (Array.isArray(parsedData)) {
        console.log("Loaded Categories:", parsedData);
        return parsedData;
      }
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialCategories)
    );

    console.log("Initial Categories:", initialCategories);

    return initialCategories;
  } catch (error) {
    console.error("Error loading categories:", error);
    return initialCategories;
  }
};

let currentCategories = loadCategories();

const listeners = new Set();

const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};

const getSnapshot = () => currentCategories;

const getServerSnapshot = () => initialCategories;

// USE CATEGORIES
export const useCategories = () => {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
};

// CREATE SLUG
export const makeSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// SAVE CATEGORIES
const saveCategories = (updatedCategories) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedCategories)
    );

    currentCategories = updatedCategories;

    console.log("Updated Categories:", currentCategories);

    notify();

    return true;
  } catch (error) {
    console.error("Error saving categories:", error);
    return false;
  }
};

// ADD CATEGORY
export const addCategory = ({ title, image }) => {
  const newCategory = {
    id: makeSlug(title),
    title: title.trim(),
    image,
    products: [],
  };

  if (
    currentCategories.some(
      (cat) => cat.id === newCategory.id
    )
  ) {
    console.error("Category already exists!");
    return null;
  }

  const updatedCategories = [
    ...currentCategories,
    newCategory,
  ];

  if (!saveCategories(updatedCategories)) return null;

  console.log("New Category:", newCategory);

  return newCategory;
};

// ADD SUBCATEGORY
export const addSubcategory = ({
  categoryId,
  title,
  image,
}) => {
  const category = currentCategories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    console.error("Category not found!");
    return null;
  }

  const newSubcategory = {
    id: makeSlug(title),
    title: title.trim(),
    image,
    products: [],
  };

  const existingSubcategories =
    category.subcategories || [];

  if (
    existingSubcategories.some(
      (sub) => sub.id === newSubcategory.id
    )
  ) {
    console.error("Subcategory already exists!");
    return null;
  }

  const updatedCategories = currentCategories.map(
    (item) => {
      if (item.id !== categoryId) return item;

      return {
        ...item,
        subcategories: [
          ...existingSubcategories,
          newSubcategory,
        ],
      };
    }
  );

  if (!saveCategories(updatedCategories)) return null;

  console.log("New Subcategory:", newSubcategory);

  return newSubcategory;
};

// ADD PRODUCT
export const addProduct = ({
  categoryId,
  subcategoryId,
  title,
  price,
  description,
  image,
}) => {
  const category = currentCategories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    console.error("Category not found!");
    return null;
  }

  const newProduct = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    image,
    price: price || "Price on Request",
    description: description || "",
  };

  let updatedCategories;

  // CATEGORY WITH SUBCATEGORIES
  if (category.subcategories?.length > 0) {
    if (!subcategoryId) {
      console.error("Please select a subcategory!");
      return null;
    }

    const subcategoryExists =
      category.subcategories.some(
        (sub) => sub.id === subcategoryId
      );

    if (!subcategoryExists) {
      console.error("Subcategory not found!");
      return null;
    }

    updatedCategories = currentCategories.map(
      (item) => {
        if (item.id !== categoryId) return item;

        return {
          ...item,
          subcategories: item.subcategories.map(
            (sub) => {
              if (sub.id !== subcategoryId) return sub;

              return {
                ...sub,

                // NEW PRODUCT AT TOP
                products: [
                  newProduct,
                  ...(sub.products || []),
                ],
              };
            }
          ),
        };
      }
    );
  } else {
    // CATEGORY WITHOUT SUBCATEGORIES
    updatedCategories = currentCategories.map(
      (item) => {
        if (item.id !== categoryId) return item;

        return {
          ...item,

          // NEW PRODUCT AT TOP
          products: [
            newProduct,
            ...(item.products || []),
          ],
        };
      }
    );
  }

  if (!saveCategories(updatedCategories)) return null;

  console.log("Selected Category:", category);
  console.log("Selected Subcategory:", subcategoryId || "None");
  console.log("New Product:", newProduct);

  return newProduct;
};

// SYNC BETWEEN TABS
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && event.newValue) {
      try {
        currentCategories = JSON.parse(event.newValue);

        notify();

        console.log(
          "Categories Updated From Another Tab:",
          currentCategories
        );
      } catch (error) {
        console.error("Storage Sync Error:", error);
      }
    }
  });
}
