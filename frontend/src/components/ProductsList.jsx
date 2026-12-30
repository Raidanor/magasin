import { motion } from "framer-motion";
import { Trash, Star, Edit3, XCircle, Upload, PlusCircle, Loader, BoxesIcon, XCircleIcon, Gem } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";
import { useCategoryStore } from "../stores/useCategoryStore";

import { useEffect, useState } from "react";

import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const ProductsList = () => {
	const { deleteProduct, toggleFeaturedProduct, toggleAvailable, toggleLimitedProduct, products, getOneProduct, oneProduct, fetchAllProducts } = useProductStore();
    const { categories, getCategories } = useCategoryStore()
    
    useEffect(() => {
        getCategories()
        fetchAllProducts()
    }, [])

    const [isOpen, setIsOpen] = useState(false)

    const openModal = async (productId) => {
        setIsOpen(true)
        await getOneProduct(productId)
    }
    
    const handleDeleteProduct = (productId) => {
        const ok = window.confirm("Are you sure you want to delete this product? This cannot be undone");
        if (ok) {
            deleteProduct(productId);
        }
    }

	return (
		<motion.div
			className='bg-gray-800 shadow-lg rounded-lg overflow-hidden mx-auto flex w-full'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.2 }}
		>
			<table className='table-auto min-w-full divide-y divide-gray-700'>
				<thead className='bg-gray-500'>
					<tr>
						<th
							scope='col'
							className='pl-3 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider '
						>
							Product
						</th>
						<th
							scope='col'
							className=' py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider  '
						>
							Price & Size & Color
						</th>
						<th
							scope='col'
							className='text-left text-xs font-medium text-gray-300 uppercase tracking-wider  '
						>
							Category
						</th>
						<th
							scope='col'
							className='py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider  '
						>
							Actions
						</th>
					</tr>
				</thead>

				<tbody className='bg-gray-800 divide-y divide-gray-700'>
					{products?.map((product) => (
						<tr key={product._id} className='hover:bg-gray-700'>
                            
							<td className='pl-3 py-4'>
                                <Link to={`/product/${product._id}`}>
                                    <div className='flex items-center hover:underline '>
                                        <div className='flex-shrink-0 h-10 w-10'>
                                            <img
                                                className='rounded-full object-cover'
                                                src={product.images[0]}
                                                alt={product.name}
                                            />
                                        </div>
                                        <div className='ml-2'>
                                            <div className=' font-medium text-white'>{product.name}</div>
                                        </div>
                                    </div>
                                </Link>
							</td>
                            
							<td className='flex py-4'>
                                <div className="max-h-30 overflow-y-auto divide-y-1 my-auto">
                                    {product.info.map(p => (
                                        <div key={p.size} className=' text-gray-300 px-1'>
                                            Rs.{p.price}
                                            &emsp;
                                            {p.size ? p.size : ""}
                                        </div>
                                    ))}
                                </div>
                                <div className=" text-gray-300 border-l divide-y-1 px-1 my-auto">
                                    {product?.colors?.map(c => (
                                        <div key={c}>
                                            {c}
                                        </div>
                                    ))}
                                </div>
							</td>
							<td className='py-4 whitespace-nowrap'>
								<div className=' text-gray-300'>{product.category}</div>
							</td>
							<td className='py-4 whitespace-nowrap  font-medium'>
                                <button
									onClick={() => toggleFeaturedProduct(product._id)}
									className={`p-2 mx-1 rounded-full ${
										product.isFeatured ? "bg-yellow-400 text-gray-900" : "bg-gray-600 text-gray-300"
									} hover:bg-yellow-500 transition-colors duration-200`}
                                    title="Toggle Featured"
								>
									<Star className='' />
								</button>

                                <button
									onClick={() => toggleLimitedProduct(product._id)}
									className={`p-2 mx-1 rounded-full ${
										product.isLimited ? "bg-red-400 text-gray-900" : "bg-gray-600 text-gray-300"
									} hover:bg-red-500 transition-colors duration-200`}
                                    title="Toggle limited stock"
								>
									<BoxesIcon className='' />
								</button>

                                <button
									onClick={() => toggleAvailable(product._id)}
									className={`p-2 mx-1 rounded-full ${
										product.isAvailable ? "bg-emerald-600 text-gray-300" : "bg-gray-600 text-gray-300"
									} hover:bg-green-200 transition-colors duration-200`}
                                    title="Toggle available"
								>
									<Gem className='' />
								</button>

                                <button
									onClick={() => openModal(product._id)}
									className='text-gray-400 hover:text-white'
                                    title="Edit product info"
								>
									<Edit3 className='mx-2' />
								</button>

                                <button
									onClick={() => handleDeleteProduct(product._id)}
									className='text-red-400 hover:text-red-300'
                                    title="Delete Product"
								>
									<Trash className='mx-2' />
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
            <EditForm 
                open={isOpen} 
                onClose={() => {setIsOpen(false)}} 
                oneProduct={oneProduct}
                categories={categories}
            >
                <h2 className='text-2xl font-semibold mb-6 text-emerald-300'>Edit Product</h2>
            </EditForm>
		</motion.div>
	);
};
export default ProductsList;


const EditForm = ({open, onClose, children, oneProduct, categories}) => 
{
    if (!open) return null

    const { editProduct, loading, deleteOneImage } = useProductStore();

    const [newProduct, setNewProduct] = useState({});

    const [s, setS] = useState('')
    const [slash, setSlash] = useState(null)
    const [p, setP] = useState(0)
    const [info, setInfo] = useState(oneProduct.info)
    const [newColor, setNewColor] = useState("")
    const [image, setImage] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        setNewProduct({...newProduct,  info: info })

        await editProduct(newProduct)
        onClose()
    }

    const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();

			reader.onloadend = () => {
				// setNewProduct({ ...newProduct, image: reader.result });
                setImage(image => [ ...image, reader.result ]);
			};

			reader.readAsDataURL(file); // base64
		}
	};
    const deleteImage = async (index) => {
        const ok = window.confirm("Are you sure you want to delete this image? This cannot be undone");
        if (ok) {
            await deleteOneImage(image[index])
            setImage(image => image.filter((item, i) => i !== index))
        }
    }

    useEffect(() => {
        setNewProduct(oneProduct)
        setImage(oneProduct.images)
    }, [oneProduct])

    useEffect(() => {
        setInfo(oneProduct.info)
    }, [oneProduct.info])

    useEffect(() => {
        setNewProduct({...newProduct,  images: image })
    }, [newProduct.images, image])

    useEffect(() => {
        setNewProduct({...newProduct,  info: info })
    }, [setNewProduct, info])

    const addToArray = async() => {
        try {
            if (p === null) 
            {
                toast.error("Price cannot be empty")
                return
            }
            
            setInfo(info => [...info, {price: p, size: s, slash: slash}])
            setP("")
            setS("")
            setSlash("")
        } catch (error) {
            console.log("error in addToArray", error)
        }
    }

    const addColor = (newColor) => {
        setNewProduct(prev => ({
            ...prev,
            colors: [...prev.colors, newColor]
        }))
        setNewColor("")
    }
    return(
        <div className="fixed inset-0 flex justify-center items-center transition-colors bg-black/60"
            onClick={onClose}
        >
            <div className={`w-3/4 py-4 px-5 items-center bg-gray-800 rounded-xl shadow transition-all outline-1 outline-gray-400 max-h-5/6 overflow-y-auto
                ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}
            `}
            onClick={e => e.stopPropagation()}>
                <button
                    className="absolute top-2 right-2 p-1 rounded-lg text-gray-400 bg-auto hover:bg-red-900/40 hover:text-gray-600"
                    onClick={onClose}
                >
                    <XCircle className="text-red-600"/>
                </button>
                {children}
                <form onSubmit={handleSubmit} className='space-y-4'>
                    {/* adding name */}
                    <div>
                        <label htmlFor='name' className='block  font-medium text-gray-300'>
                            Product Name
                        </label>
                        <input
                            type='text'
                            id='name'
                            name='name'
                            value={newProduct?.name}
                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                            className='mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2
                            px-3 text-white focus:outline-none focus:ring-2
                            focus:ring-emerald-500 focus:border-emerald-500'
                            required
                        />
                    </div>
                    
                    {/* adding description */}
                    <div>
                        <label htmlFor='description' className='block  font-medium text-gray-300'>
                            Description
                        </label>
                        <textarea
                            id='description'
                            name='description'
                            value={newProduct?.description}
                            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                            rows='3'
                            className='mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm
                            py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 
                            focus:border-emerald-500'
                            required
                        />
                    </div>

                    {/* adding Price & Size */}
                    <div>
                        <label htmlFor='price' className='block  font-medium text-gray-300'>
                            Add Price & Size
                        </label>
                        <div className="flex my-2">
                        <input
                            type='number'
                            id='price'
                            name='price'
                            value={newProduct?.price}
                            onChange={(e) => setP(e.target.value)}
                            step='0.01'
                            placeholder="Price"
                            className='mt-1 block w-1/3 bg-gray-700 border border-gray-600 rounded-md shadow-sm 
                            py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500
                            focus:border-emerald-500'
                            required
                        />

                        <input
                            id='size'
                            name='size'
                            type='text'
                            value={s}
                            placeholder="Size(Optional)"
                            onChange={(e) => setS(e.target.value)}
                            className='flex ml-2 mt-1 w-1/3 bg-gray-700 border border-gray-600 rounded-md
                            shadow-sm py-2 px-3 text-white focus:outline-none 
                            focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'
                            >
                        </input>

                        <input
                            id='slash'
                            name='slash'
                            type='number'
                            value={slash}
                            placeholder="Slash(Optional)"
                            onChange={(e) => setSlash(e.target.value)}
                            className='flex ml-2 mt-1 w-1/3 bg-gray-700 border border-gray-600 rounded-md
                            shadow-sm py-2 px-3 text-white focus:outline-none 
                            focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'
                            >
                        </input>

                        <br/>
                        </div>
                        <div className="flex">
                            <button type="button" className='mr-auto flex justify-center mt-2 py-2 px-4 border border-transparent rounded-md 
                            shadow-sm  font-medium text-white bg-emerald-600 hover:bg-emerald-700 
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50'
                            onClick={ addToArray }>Add</button>

                            <button type="button" className="ml-auto flex mt-2 py-2 px-4 border border-transparent rounded-md 
                            shadow-sm  font-medium text-white bg-red-700 hover:bg-red-900 
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 disabled:opacity-50" onClick={() => setInfo([])}>Clear Price & Size</button>
                        </div>
                        {info?.length > 0 && 
                            <ul className="p-2 my-2 border rounded-lg">
                                {info?.map(inf => (
                                    <li key={inf.size}>price: {inf.price} size: {inf.size} {inf?.slash ? <>slash: {inf?.slash}</> : <></>}</li>
                                ))}
                            </ul>
                        }
                    </div>

                    {/* Adding Color  */}
                    <div>
                        <input
                            id='colors'
                            name='colors'
                            type='text'
                            value={newColor}
                            placeholder="Colors(Optional)"
                            onChange={(e) => setNewColor(e.target.value)}
                            className='flex mt-1 w-1/3 bg-gray-700 border border-gray-600 rounded-md
                            shadow-sm py-2 px-3 text-white focus:outline-none 
                            focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'
                            >
                        </input>
                        <div className="flex">
                            <button type="button" className='mr-auto flex justify-start mt-2 py-2 px-4 border border-transparent rounded-md 
                            shadow-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50'
                            onClick={ () => addColor(newColor) }>
                                Add Color
                            </button>
                            <button type="button" className="ml-auto flex mt-2 py-2 px-4 border border-transparent rounded-md 
                            shadow-sm font-medium text-white bg-red-700 hover:bg-red-900 
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 disabled:opacity-50" 
                            onClick={() => setNewProduct(prev => ({
                                ...prev,
                                colors: []
                            }))}>
                                Clear Colors
                            </button>
                        </div>
                        {newProduct?.colors?.length > 0 && 
                            <ul className="p-2 my-2 border rounded-lg">
                                {newProduct?.colors?.map(color => (
                                    <li key={color}>{color}</li>
                                ))}
                            </ul>
                        }   
                    </div>

                    {/* adding category */}
                    <div>
                        <label htmlFor='category' className='block  font-medium text-gray-300'>
                            Category
                        </label>
                        <select
                            id='category'
                            name='category'
                            value={newProduct?.category}
                            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                            className='mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md
                            shadow-sm py-2 px-3 text-white focus:outline-none 
                            focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'
                            required
                        >
                            <option value=''>Select a category</option>
                                {categories?.map((category) => (
                                <option key={category._id} value={category.ref}>
                                    {category.name}
                            </option>
                            ))}
                        </select>
                    </div>

                    {/* Adding images */}
                    <div className='mt-1 flex flex-col'>
                        <input type='file' id='image' className='sr-only' accept='image/*' onChange={handleImageChange} />
                        <label
                            htmlFor='image'
                            className='cursor-pointer bg-gray-700 py-2 px-3 mx-auto border border-gray-600 rounded-md shadow-sm  leading-4 font-medium text-gray-300 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500'
                        >
                            <Upload className='h-5 w-5 inline-block mr-2' />
                            Upload Image
                            
                        </label>
                        <button type="button" className="ml-auto flex mt-2 py-2 px-4 border border-transparent rounded-md 
                        shadow-sm  font-medium text-white bg-red-700 hover:bg-red-900 
                        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 disabled:opacity-50" onClick={() => setImage([])}>
                            Clear images
                        </button>
                        {Array.isArray(image) && <span className='ml-3  text-gray-400'>{image.length} image(s) uploaded </span>}
                        <div className="flex gap-3 p-2 overflow-x-auto scroll-smooth">
                            {image?.length > 0 && image.map((src, index) => (
                                <div className="relative flex-shrink-0">
                                    <img
                                        key={index}
                                        src={src}
                                        alt={`img-${index}`}
                                        className="h-48 w-auto flex-shrink-0 rounded-lg object-cover"
                                    />
                                    <button type="button" className="absolute top-0 right-0 mb-auto ml-auto" onClick={() => deleteImage(index)}>
                                        <XCircleIcon className="size-8 text-red-500 hover:text-red-800"/>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* submit button */}
                    <button
                        onClick={handleSubmit}
                        className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md 
                        shadow-sm  font-medium text-white bg-emerald-600 hover:bg-emerald-700 
                        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50'
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader className='mr-2 h-5 w-5 animate-spin' aria-hidden='true' />
                                Loading...
                            </>
                        ) : (
                            <>
                                <PlusCircle className='mr-2 h-5 w-5' />
                                Edit Product
                            </>
                        )}
                    </button>
                </form>  
            </div>
        </div>
    )
}