import { useEffect, useState } from "react";
import { categories as staticCategories } from "../components/categoriesData";

const STORAGE_KEY = "newpali_custom_categories";

const getSavedCategories = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

export const getAllCategories = () => {
  const saved = getSavedCategories();

  return [
    ...staticCategories.map((category) => {
      const custom = saved.find((item) => item.id === category.id);

      if (!custom) return category;

      const oldSubcategories = category.subcategories || [];
      const customSubcategories = custom.subcategories || [];

      const mergedSubcategories = [
        ...oldSubcategories,
        ...customSubcategories.filter(
          (sub) => !oldSubcategories.some((old) => old.id === sub.id)
        ),
      ];

      return {
        ...category,
        ...custom,
        products: category.products || [],
        subcategories: mergedSubcategories,
      };
    }),

    ...saved.filter(
      (item) => !staticCategories.some((category) => category.id === item.id)
    ),
  ];
};

const updateStorage = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("categories-updated"));
};

// Add a new category, optionally with a subcategory
export const addCategory = (category, subcategory = null) => {
  const all = getAllCategories();

  if (all.some((item) => item.id === category.id)) {
    throw new Error("Category already exists.");
  }

  const saved = getSavedCategories();

  saved.push({
    ...category,
    products: [],
    subcategories: subcategory
      ? [{ ...subcategory, products: [] }]
      : [],
  });

  updateStorage(saved);
};

// Add a subcategory to an existing category
export const addSubcategory = (categoryId, subcategory) => {
  const all = getAllCategories();
  const parent = all.find((item) => item.id === categoryId);

  if (!parent) {
    throw new Error("Category not found.");
  }

  if (
    (parent.subcategories || []).some((item) => item.id === subcategory.id)
  ) {
    throw new Error("Subcategory already exists.");
  }

  const saved = getSavedCategories();
  const index = saved.findIndex((item) => item.id === categoryId);

  if (index !== -1) {
    saved[index] = {
      ...saved[index],
      subcategories: [
        ...(saved[index].subcategories || []),
        { ...subcategory, products: [] },
      ],
    };
  } else {
    saved.push({
      id: parent.id,
      title: parent.title,
      image: parent.image,
      products: parent.products || [],
      subcategories: [
        ...(parent.subcategories || []),
        { ...subcategory, products: [] },
      ],
    });
  }

  updateStorage(saved);
};

// Shared reactive category data
export const useCategories = () => {
  const [categories, setCategories] = useState(getAllCategories);

  useEffect(() => {
    const refresh = () => setCategories(getAllCategories());

    window.addEventListener("categories-updated", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("categories-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return categories;
};