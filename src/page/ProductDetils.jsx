import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import "./ProductDetails.css"
import { FaStar } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
export default function ProductDetils() {
    const { id } = useParams();


    console.log(id);

const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

const [relatedProduct, setRelatedProduct] = useState([]);
const [loadingRelatedProduct, setLoadingRelatedProduct] = useState(true);



useEffect(() => {
    const fetchProductDetails = async () => {
        try {
            const res = await fetch(`https://dummyjson.com/products/${id}`);
            const data = await res.json();
            setProduct(data);
            setLoading(false);


        } catch (error) {

            console.log(error);
          
        }
    }
    fetchProductDetails();
}, [id])





console.log(product);

if (loading) {
    return <p>Loading product details...</p>;
}   if (!product) {
    return <p>Product not found.</p>;
}

    return (
        <div className='product_details'>
            <div className="container">

                <div className="img_item">
                    
                    <div className="big_img">
                        <img id='big_img' src={product.images[0]} alt={product.title} />
                            </div>

                        <div className="sm_img">

                            {product.images.map((img, index) => (
                                <img key={index} src={img} alt={product.title} onClick={()=> document.getElementById("big_img").src = img} />
                            ))}

                        </div>         
-                </div>

                <div className="details_item">
                    <h1 className='name'>{product.title}</h1>
                    <div className="star">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaRegStarHalfStroke />
                    </div>
                    
                    <p className='price'>Price: ${product.price}</p>
                    <h5>Availability: <span>{product.availabilityStatus}</span></h5>
                    <h5>Brand: <span>{product.brand}</span></h5>
                    <p className='desc'>{product.description}</p>
                    <h5 className='stock'>Stock: <span>Hurry Up! Only {product.stock} product</span></h5>


                                <button className='btn'> 
                                        Add to cart  <TiShoppingCart />
                                </button>


                            
                        <div className="icons">
                        <span><FaRegHeart /></span>
                        <span><FaShare /></span>
                        </div>

                </div>
            </div>
            
        </div>




    )
}
