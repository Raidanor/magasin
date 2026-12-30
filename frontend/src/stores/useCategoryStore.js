import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";


export const useCategoryStore = create((set, get) => ({
    categories: [],
    count: [],
    loading: false,
    oneCategory: {},

    getCategories: async () => {
		try {
			const response = await axios.get(`/category`);
            const sortedResponse = response.data.cat.sort((a, b) => a.name.localeCompare(b.name))
			set({ categories: sortedResponse, loading: false });

		} catch (error) {
			toast.error(error.response.data.error || "Failed to fetch categories");
		}
	},
    createCategory: async (category) => {
		set({ loading: true });
		try {
            
			const res = await axios.post("/category", category);
            toast.success("Category Created")

            get().getCategories()
			set({ loading: false });
		} catch (error) {
			toast.error(error.response.data.error || "Failed to create category");
			set({ loading: false });
		}
	},
    deleteCategory: async (categoryId) => {
		set({ loading: true });
		try {
			await axios.delete(`/category/${categoryId}`);
            
            set((prevCategories) => ({
				categories: prevCategories.categories.filter((category) => category._id !== categoryId),
				loading: false,
			}));

            toast.success("Category Deleted")

		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to delete category");
		}
	},
    categoryCount: async(categoryArray) => {
        set({ loading: true, count: [] });
		try {
			const res = await axios.post(`/category/count`, categoryArray);
            
            set({count: res.data.result});
		} catch (error) {
			set({ error: "Failed to fetch products", loading: false });
			toast.error(error.response.data.error || "Failed to fetch products");
		}
    },
    editCategory: async (newCategory) => {
		set({ loading: true });
		try {
			await axios.post(`/category/edit/${newCategory._id}`, newCategory);
			
            set({ loading: false });
            set((prevState) => ({
                categories: prevState.categories.map((item) => (item._id === newCategory._id ? newCategory : item )),
            }));

            toast.success("Category has been edited")
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to edit Category info");
		}
	},
    getOneCategory: async (categoryId) => {
		set({ loading: true });
		try {
			const response = await axios.get(`/category/${categoryId}`);
            
			set({ oneCategory: response.data.category, loading: false });
            
            return response.data.product
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to edit product info");
		}
	},
    getOneCategoryByRef: async (categoryRef) => {
		set({ loading: true });
		try {
			const response = await axios.get(`/category/byref/${categoryRef}`);
            
			set({ oneCategory: response.data.category, loading: false });

		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to edit product info");
		}
	},
}))