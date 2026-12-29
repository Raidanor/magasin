import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import { useCategoryStore } from "../stores/useCategoryStore";
import { useProductStore } from "../stores/useProductStore";

const CategoryPage = () => {
	const { fetchProductsByCategory, products } = useProductStore();
    const { getOneCategoryByRef, oneCategory } = useCategoryStore()

	const { category: temp_ } = useParams();

    // const [cat, setCat] = useState({})

	useEffect(() => {
        /* idk what i was smoking, all this is useless and convoluted*/
        /* actually it was to get category name, way better ways to do it than this tho*/

        // getCategories()
        // categories?.forEach(element => {
        //     if (element.ref  === temp_){
        //         category = element
        //         setCat(element)
        //     }
        // });
        getOneCategoryByRef(temp_)
		fetchProductsByCategory(temp_);
        
	}, []);

	return (
		<div className='min-h-screen'>
			<div className='relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
				<motion.h1
					className='text-center text-4xl sm:text-5xl font-bold text-emerald-400 mb-8'
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					{oneCategory?.name}
				</motion.h1>

				<motion.div
					className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 justify-items-center'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
				>
					{products?.length === 0 && (
						<h2 className='text-3xl font-semibold text-gray-300 text-center col-span-full'>
							No products found
						</h2>
					)}

					{products?.map((product) => (
						<ProductCard key={product._id} product={product} />
					))}
				</motion.div>
			</div>
		</div>
	);
};
export default CategoryPage;