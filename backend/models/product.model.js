import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    description:{
        type: String,
        default: ""
    },
    info: [{
        price:{
            type: Number,
            min: 0,
            required: true
        },
        size:{
            type: String,
            default: "",
            required: false
        },
        slash: {
            type: Number,
            min: 0,
            required: false
        }
    }],
    colors: [{
        type: String,
        required: false,
    }],
    images:[{
        type: String,
        required: [true, "Image is required"]
    }],
    category:{
        type: String,
        required: true
    },
    isFeatured:{
        type: Boolean,
        default: false
    },
    isLimited:{
        type: Boolean,
        default: false
    },
    isAvailable:{
        type: Boolean,
        default: true
    }
}, {timestamps: true})


const Product = mongoose.model("Product", productSchema)

export default Product