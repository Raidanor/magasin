import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "../lib/axios";

export const useProductStore = create((set) => ({
	products: [],
    oneProduct: {},
	loading: false,

	setProducts: (products) => set({ products }),

    // setOneProduct: (oneProduct) => set({ oneProduct }),
    
	createProduct: async (productData) => {
		set({ loading: true });
		try {
            // console.log("productData", productData)
			const res = await axios.post("/products", productData);
			set((prevState) => ({
				products: [...prevState.products, res.data],
				loading: false,
			}));
		} catch (error) {
			toast.error(error.response.data.error);
			set({ loading: false });
		}
	},
	fetchAllProducts: async () => {
		set({ loading: true });
		try {
			const response = await axios.get("/products");
            const sortedResponse = response.data.products.sort((a, b) => a.category.localeCompare(b.category))
			set({ products: sortedResponse, loading: false });
		} catch (error) {
			set({ error: "Failed to fetch products", loading: false });
			toast.error(error.response.data.error || "Failed to fetch products");
		}
	},
	fetchProductsByCategory: async (category) => {
		set({ loading: true });
		try {
			const response = await axios.get(`/products/category/${category}`);
            const sortedResponse = response.data.products.sort((a, b) => a.name.localeCompare(b.name))
            
			set({ products: sortedResponse, loading: false });
		} catch (error) {
			set({ error: "Failed to fetch products", loading: false });
			toast.error(error.response.data.error || "Failed to fetch products");
		}
	},
	deleteProduct: async (productId) => {
		set({ loading: true });
		try {
			await axios.delete(`/products/${productId}`);
			set((prevProducts) => ({
				products: prevProducts.products.filter((product) => product._id !== productId),
				loading: false,
			}));
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to delete product");
		}
	},
    deleteOneImage: async (imageURL) => {
		set({ loading: true });
		try {
            console.log(imageURL)
            const publicId = imageURL.split("/").pop().split(".")[0]
            console.log(publicId)
			await axios.delete(`/products/deleteOneImage/${publicId}`);

            toast.success("Image deleted")
            set({ loading: false });
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to delete one image");
		}
	},
	toggleFeaturedProduct: async (productId) => {
		set({ loading: true });
		try {
			const response = await axios.patch(`/products/togglefeatured/${productId}`);
			// this will update the isFeatured prop of the product
			set((prevProducts) => ({
				products: prevProducts.products.map((product) => 
					product._id === productId ? { ...product, isFeatured: response.data.isFeatured } : product
				),
				loading: false,
			}));
            toast.success("Product Featured toggled")
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to update product");
		}
	},
    toggleLimitedProduct: async (productId) => {
		set({ loading: true });
		try {
			const response = await axios.patch(`/products/togglelimited/${productId}`);
			// this will update the isLimited prop of the product
			set((prevProducts) => ({
				products: prevProducts.products.map((product) =>
					product._id === productId ? { ...product, isLimited: response.data.isLimited } : product
				),
				loading: false,
			}));
            toast.success("Product Limited toggled")
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to update product");
		}
	},

    toggleAvailable: async (productId) => {
		set({ loading: true });
		try {
			const response = await axios.patch(`/products/toggleavailable/${productId}`);
			// this will update the isAvailable prop of the product
			set((prevProducts) => ({
				products: prevProducts.products.map((product) =>
					product._id === productId ? { ...product, isAvailable: response.data.isAvailable } : product
				),
				loading: false,
			}));
            toast.success("Product Availability toggled")
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to update product");
		}
	},

	fetchFeaturedProducts: async () => {
		set({ loading: true });
		try {
			const response = await axios.get("/products/featured");
			set({ products: response.data, loading: false });
		} catch (error) {
			set({ error: "Failed to fetch products", loading: false });
			console.log("Error fetching featured products:", error);
		}
	},
    editProduct: async (newProduct) => {
		set({ loading: true });
		try {
			await axios.post(`/products/edit/${newProduct._id}`, newProduct);
			
            set({ loading: false });
            set((prevState) => ({
                products: prevState.products.map((item) => (item._id === newProduct._id ? newProduct : item )),
            }));

            toast.success("Product has been edited")
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to edit product info");
		}
	},
    getOneProduct: async (productId) => {
		set({ loading: true });
		try {
			const response = await axios.get(`/products/get/${productId}`);
            
			set({ oneProduct: response.data.product, loading: false });
            

            return response.data.product
		} catch (error) {
			set({ loading: false });
			toast.error(error.response.data.error || "Failed to edit product info");
		}
	},   
}));