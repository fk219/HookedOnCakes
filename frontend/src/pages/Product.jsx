// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import RelatedProducts from '../components/RelatedProducts';

// const Product = () => {
//   const { productId } = useParams();
//   const { products, currency } = useContext(ShopContext);
//   const [productData, setProductData] = useState(null);
//   const [image, setImage] = useState('');
//   const [size, setSize] = useState('');
//   const [shape, setShape] = useState('');
//   const [crumbFlavor, setCrumbFlavor] = useState('');
//   const [isEggless, setIsEggless] = useState(false);
//   const [servingSize, setServingSize] = useState('');

//   const getServingSize = (selectedSize) => {
//     const servingSizes = {
//       '1/2 Kg': '6-8 People',
//       '01 Kg': '10-12 People',
//       "02 Kg's": '18-20 People',
//       "05 Kg's": '45-50 People'
//     };
//     return servingSizes[selectedSize] || 'Serving size varies';
//   };

//   const fetchProductData = async () => {
//     products.map((item) => {
//       if (item._id === productId) {
//         setProductData(item);
//         setIsEggless(item.isEggless);
//         // setImage(item.image[0]);
//         const defaultSize = item.sizes[0];
//         setSize(defaultSize);
//         setServingSize(getServingSize(defaultSize));
//         setShape(item.Shape[0]);
//         setCrumbFlavor(item.crumbFlavor[0]);
//         console.log(item);
//         return null;
//       }
//     });
//   };

//   useEffect(() => {
//     if (size) {
//       setServingSize(getServingSize(size));
//     }
//   }, [size]);

//   const handleSizeSelect = (selectedSize) => {
//     setSize(selectedSize);
//     setServingSize(getServingSize(selectedSize));
//   };

//   const handleEgglessChange = () => {
//     setIsEggless(!isEggless);
//   };

//   useEffect(() => {
//     fetchProductData();
//   }, [productId, products]);

//   return productData ? (
//     <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 m-5">
//       {/* Product Data  */}
//       <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
//         {/*  Product IMAGES - ALL  */}
//         <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
//           {/* Product IMAGES - SMALL */}
//           <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
//             {/* {
//               productData.image.map((item, index)=>(
//                 <img onCLick={()=>setImgae(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer rounded' alt='AltImages'/>
//               ))
//             } */}
//           </div>

//           {/* Product IMAGE - MAIN */}
//           <div className="w-full sm:w-[80%] rounded">
//             {/* <img className="w-full h-auto" src={image} alt="MainImage" /> */}
//             <img className="w-full h-auto" src={image} alt="MainImage" />
//           </div>
//         </div>

//         {/* Product INFO */}
//         <div className="flex-1">
//           {/* Product - NAME */}
//           <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

//           {/* STARS & Review COUNT */}
//           <div className="flex item-center gap-1 mt-2">
//             {/* STARS */}
//             {/* <img src={assets.star_icon} alt="StarIcon" className="w-3" />
//             <img src={assets.star_icon} alt="StarIcon" className="w-3" />
//             <img src={assets.star_icon} alt="StarIcon" className="w-3" />
//             <img src={assets.star_icon} alt="StarIcon" className="w-3" />
//             <img src={assets.star_icon} alt="StarIcon" className="w-3" />
//             <img src={assets.star_dull_icon} alt="DullStarIcon" className="w-3" /> */}

//             {/* Review COUNT */}
//             <p className="pl-2">(122)</p>
//           </div>

//           {/* Products - Currency & Price */}
//           <p className="mt-5 text-3xl font-medium">
//             {currency}
//             {productData.price}
//           </p>

//           {/* Products - Description */}
//           <p className="mt-t text-gray-500 md:w-4/5">
//             {productData.description}
//           </p>

//           {/* Is Eggless */}
//           <div className="mt-4 flex items-center gap-2">
//             <input
//               type="checkbox"
//               id="eggless-option"
//               checked={isEggless}
//               onChange={handleEgglessChange}
//               className="w-4 h-4"
//             />
//             <label htmlFor="eggless-option" className="text-gray-700">
//               Eggless
//             </label>
//           </div>

//           {/* Sizes */}
//           <div className="flex flex-col gap-4 my-8">
//             <p>Pick An Upgarde:</p>
//             <div className="flex gap-2">
//               {productData.sizes.map((item, index) => (
//                 <button
//                   onClick={() => setSize(item)}
//                   className={`border py-2 px-4 bg-gray-100 rounded ${
//                     item === size ? 'border-orange-500' : ''
//                   }`}
//                   key={index}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Crumb Flavor */}
//           <div className="flex flex-col gap-4 my-8">
//             <p>Select Crumb Flavor:</p>
//             <div className="flex gap-2 flex-wrap">
//               {productData.crumbFlavor.map((item, index) => (
//                 <button
//                   onClick={() => setCrumbFlavor(item)}
//                   className={`border py-2 px-4 bg-gray-100 rounded ${
//                     item === crumbFlavor ? 'border-orange-500' : ''
//                   }`}
//                   key={index}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Add to Cart - BUTTON */}
//           <button className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700 rounded">
//             ADD TO CART
//           </button>

//           {/* POLICIES */}
//           <hr className="mt-8 sm:w-4/5" />
//           <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
//             <p>-Made with Fresh & High Quality Products</p>
//             <p>-No Exchange/ No Refund Policy</p>
//           </div>
//         </div>
//       </div>

//       {/* Product Details & REVIEW */}
//       <div className="mt-20">
//         {/* Headings - Description & Reviews */}
//         <div className="flex">
//           <b className="border px-5 py-3 text-sm rounded mr-1">Product Details</b>
//           <p className="border px-5 py-3 text-sm rounded"> Reviews (122)</p>
//         </div>

//         {/* Description Box */}
//         <div className="flex flex-col gap-3 border px-5 py-5 text-xs text-gray-600 rounded mt-1">
//           {/* Product Details */}
//           <div>
//             <h2 className="font-semibold text-gray-800 text-sm">
//               Product Details:
//             </h2>
//             <hr />
//             <ul className="list-disc list-inside space-y-1 mt-2">
//               <li>
//                 <span className="font-medium text-gray-700">Cake Flavour:</span>{' '}
//                 {productData.flavor}
//               </li>
//               <li>
//                 <span className="font-medium text-gray-700">Type of Cake:</span>{' '}
//                 Cream
//               </li>
//               <li>
//                 <span className="font-medium text-gray-700">Portion Qty:</span>{' '}
//                 16
//               </li>
//               <li>
//                 <span className="font-medium text-gray-700">Weight:</span> 2 Kg
//               </li>
//               <li>
//                 <span className="font-medium text-gray-700">Shape:</span> Round
//               </li>
//               <li>
//                 <span className="font-medium text-gray-700">Serves:</span> 18-20
//                 People
//               </li>
//             </ul>
//           </div>

//           {/* Allergens */}
//           <div>
//             <h2 className="font-semibold text-gray-800 text-sm mt-3">
//               Allergens:
//             </h2>
//             <hr />
//             <p className="mt-2">{productData.Allergens}</p>
//           </div>

//           {/* Delivery Information */}
//           <div>
//             <h2 className="font-semibold text-gray-800 text-sm mt-3">
//               Delivery Information:
//             </h2>
//             <hr />
//             <ul className="list-disc list-inside space-y-1 mt-2">
//               <li>
//                 All orders are delivered via Ferns N Petals
//                 temperature-controlled delivery vans.
//               </li>
//               <li>
//                 Your cake will arrive beautifully fresh for your occasion. We
//                 recommend storing it in the refrigerator before consumption.
//               </li>
//               <li>
//                 We recommend opening the box upon handover and before our
//                 delivery executive leaves.
//               </li>
//             </ul>
//           </div>

//           {/* Care Instructions */}
//           <div>
//             <h2 className="font-semibold text-gray-800 text-sm mt-3">
//               Care Instructions:
//             </h2>
//             <hr />
//             <ul className="list-disc list-inside space-y-1 mt-2">
//               <li>Upon receiving the cake, refrigerate it immediately.</li>
//               <li>
//                 Cream cake should be kept at room temperature for some time to
//                 develop the best flavour and texture before consumption.
//               </li>
//               <li>
//                 Slice and serve the cake at room temperature and ensure it is
//                 not exposed to heat.
//               </li>
//               <li>
//                 Keep cakes away from direct sunlight, moisture, and heat, as
//                 they may fade or melt.
//               </li>
//               <li>Avoid keeping the cake on top of any electronic items.</li>
//               <li>Store leftover cake in the refrigerator if not in use.</li>
//               <li>The cake should be consumed within 48 hours.</li>
//             </ul>
//           </div>

//           <p className="font-semibold text-gray-700 text-center mt-3 text-sm">
//             🎂 Enjoy your cake! 🎂
//           </p>
//         </div>
//       </div>

//       {/* RELATED Products */}
//       <RelatedProducts
//         category={productData.category}
//         subCategory={productData.subCategory}
//       />
//     </div>
//   ) : (
//     <div className="opacity-0"> </div>
//   );
// };

// export default Product;

import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import RelatedProducts from '../components/RelatedProducts';
import ProductReviews from '../components/ProductReviews';
import { ProductSkeleton, ProductReviewsSkeleton, LoadingSpinner } from '../components/LoadingSkeletons';

const Product = () => {
  const { products, currency, addToCart } = useContext(ShopContext);
  const { productId } = useParams();
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState(''); // no default selection
  const [shape, setShape] = useState(''); // no default selection
  const [crumbFlavor, setCrumbFlavor] = useState(''); // no default selection
  const [isEggless, setIsEggless] = useState(false);
  const [servingSize, setServingSize] = useState('');
  const [averageRating, setAverageRating] = useState(0);
  const [numReviews, setNumReviews] = useState(0);
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setIsEggless(item.isEggless);
        // setImage(item.image[0]);
        // Do not preselect any size; initialize to an empty string.
        setSize('');
        setServingSize('');
        setShape('');
        setCrumbFlavor('');
        console.log(item);
        return null;
      }
    });
  };

  useEffect(() => {
    if (size && productData && productData.sizes && productData.sizes[size]) {
      setServingSize(productData.sizes[size].serves);
    }
  }, [size, productData]);

  const handleSizeSelect = (selectedSize) => {
    setSize(selectedSize);
    if (productData && productData.sizes && productData.sizes[selectedSize]) {
      setServingSize(productData.sizes[selectedSize].serves);
    } else {
      setServingSize(getServingSize(selectedSize));
    }
  };

  const handleEgglessChange = () => {
    setIsEggless(!isEggless);
  };

  // Fetch product reviews/rating
  const fetchProductRating = async () => {
    try {
      const response = await fetch(`${backendURL}/api/product/${productId}/reviews`);
      const data = await response.json();
      if (data.success) {
        setAverageRating(data.averageRating || 0);
        setNumReviews(data.numReviews || 0);
      }
    } catch (err) {
      console.error('Error fetching rating:', err);
    }
  };

  useEffect(() => {
    fetchProductData();
    fetchProductRating();
  }, [productId, products]);

  // Update allergens based on isEggless selection
  const updatedAllergens = productData
    ? isEggless
      ? productData.Allergens.replace(/Egg,?\s*/i, '')
      : productData.Allergens
    : '';

  // Show skeleton while loading product data
  if (!productData) {
    return (
      <div className="border-t-2 pt-10 m-5">
        <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
          <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
            <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
              <ProductSkeleton />
            </div>
            <div className="w-full sm:w-[80%] rounded">
              <ProductSkeleton />
            </div>
          </div>
          <div className="flex-1">
            <ProductSkeleton />
          </div>
        </div>
        <div className="mt-20">
          <div className="border px-5 py-5 rounded">
            <ProductReviewsSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 m-5 mt-[9vh]">
      {/* Product Data  */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/*  Product IMAGES - ALL  */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          {/* Product IMAGES - SMALL */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {/* {
              productData.image.map((item, index)=>( 
                <img onCLick={()=>setImgae(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer rounded' alt='AltImages'/>
              ))
            } */}
          </div>

          {/* Product IMAGE - MAIN */}
          <div className="w-full sm:w-[80%] rounded">
            {/* <img className="w-full h-auto" src={image} alt="MainImage" /> */}
            <img className="w-full h-auto" src={image} alt="MainImage" />
          </div>
        </div>

        {/* Product INFO */}
        <div className="flex-1">
          {/* Product - NAME */}
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

          {/* STARS & Review COUNT */}
          <div className="flex items-center gap-1 mt-2">
            {/* STARS */}
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Review COUNT */}
            <p className="pl-2 text-sm text-gray-600">
              {averageRating > 0 ? `${averageRating.toFixed(1)} ` : ''}({numReviews} {numReviews === 1 ? 'review' : 'reviews'})
            </p>
          </div>

          {/* Products - Currency & Price */}
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData.sizes[size]?.price || productData.price}
          </p>

          {/* Products - Description */}
          <p className="mt-t text-gray-500 md:w-4/5">
            {productData.description}
          </p>

          {/* Is Eggless */}
          <div className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              id="eggless-option"
              checked={isEggless}
              onChange={handleEgglessChange}
              className="w-4 h-4"
            />
            <label htmlFor="eggless-option" className="text-gray-700">
              Eggless
            </label>
          </div>

          {/* Sizes */}
          <div className="flex flex-col gap-4 my-8">
            <p>Pick An Upgarde:</p>
            <div className="flex gap-2">
              {productData.sizes &&
                Object.keys(productData.sizes).map((key, index) => (
                  <button
                    onClick={() => handleSizeSelect(key)}
                    className={`border py-2 px-4 bg-gray-100 rounded ${
                      key === size ? 'border-orange-500' : ''
                    }`}
                    key={index}
                  >
                    {key}
                  </button>
                ))}
            </div>
          </div>

          {/* Crumb Flavor */}
          {productData.crumbFlavor && productData.crumbFlavor.length > 0 && (
            <div className="flex flex-col gap-4 my-8">
              <p>Select Crumb Flavor:</p>
              <div className="flex gap-2 flex-wrap">
                {productData.crumbFlavor.map((item, index) => (
                  <button
                    onClick={() => setCrumbFlavor(item)}
                    className={`border py-2 px-4 bg-gray-100 rounded ${
                      item === crumbFlavor ? 'border-orange-500' : ''
                    }`}
                    key={index}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Select Shape */}
          {productData.shape && productData.shape.length > 0 && (
            <div className="flex flex-col gap-4 my-8">
              <p>Select Shape:</p>
              <div className="flex gap-2 flex-wrap">
                {productData.shape.map((item, index) => (
                  <button
                    onClick={() => setShape(item)}
                    className={`border py-2 px-4 bg-gray-100 rounded ${
                      item === shape ? 'border-orange-500' : ''
                    }`}
                    key={index}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart - BUTTON */}
          <button
            onClick={() =>
              addToCart(productData._id, isEggless, size, crumbFlavor, shape)
            }
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700 rounded"
          >
            ADD TO CART
          </button>

          {/* POLICIES */}
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>-Made with Fresh & High Quality Products</p>
            <p>-No Exchange/ No Refund Policy</p>
          </div>
        </div>
      </div>

      {/* Product Details & REVIEW */}
      <div className="mt-20">
        {/* Headings - Description & Reviews */}
        <div className="flex flex-wrap gap-2 mb-4">
          <b className="border px-5 py-3 text-sm rounded">
            Product Details
          </b>
          <b className="border px-5 py-3 text-sm rounded bg-gray-100">
            Reviews
          </b>
        </div>

        {/* Reviews Section */}
        <div className="border px-5 py-5 rounded mt-1 mb-6">
          <ProductReviews productId={productId} />
        </div>

        {/* Description Box */}
        <div className="flex flex-col gap-3 border px-5 py-5 text-xs text-gray-600 rounded mt-1">
          {/* Product Details */}
          <div>
            <h2 className="font-semibold text-gray-800 text-sm">
              Product Details:
            </h2>
            <hr />
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>
                <span className="font-medium text-gray-700">Type:</span>{' '}
                {productData.category}
              </li>
              <li>
                <span className="font-medium text-gray-700">Flavour:</span>{' '}
                {productData.flavour}
              </li>
              <li>
                <span className="font-medium text-gray-700">Portion Qty:</span>{' '}
                {productData.sizes[size]?.portion}
              </li>
              <li>
                <span className="font-medium text-gray-700">Weight:</span>{' '}
                {productData.sizes[size]?.weight}
              </li>
              {shape && (
                <li>
                  <span className="font-medium text-gray-700">Shape:</span>{' '}
                  {shape}
                </li>
              )}
              <li>
                <span className="font-medium text-gray-700">Serves:</span>{' '}
                {servingSize}
              </li>
            </ul>
          </div>

          {/* Allergens */}
          <div>
            <h2 className="font-semibold text-gray-800 text-sm mt-3">
              Allergens:
            </h2>
            <hr />
            <p className="mt-2">{updatedAllergens}</p>
          </div>

          {/* Delivery Information */}
          <div>
            <h2 className="font-semibold text-gray-800 text-sm mt-3">
              Delivery Information:
            </h2>
            <hr />
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>
                Your cake will arrive beautifully fresh for your occasion. We
                recommend storing it in the refrigerator before consumption.
              </li>
              <li>
                We recommend opening the box upon handover and before our
                delivery executive leaves.
              </li>
            </ul>
          </div>

          {/* Care Instructions */}
          <div>
            <h2 className="font-semibold text-gray-800 text-sm mt-3">
              Care Instructions:
            </h2>
            <hr />
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Upon receiving the cake, refrigerate it immediately.</li>
              <li>
                Cream cake should be kept at room temperature for some time to
                develop the best flavour and texture before consumption.
              </li>
              <li>
                Slice and serve the cake at room temperature and ensure it is
                not exposed to heat.
              </li>
              <li>
                Keep cakes away from direct sunlight, moisture, and heat, as
                they may fade or melt.
              </li>
              <li>Avoid keeping the cake on top of any electronic items.</li>
              <li>Store leftover cake in the refrigerator if not in use.</li>
              <li>The cake should be consumed within 48 hours.</li>
            </ul>
          </div>

          <p className="font-semibold text-gray-700 text-center mt-3 text-sm">
            🎂 Enjoy your cake! 🎂
          </p>
        </div>
      </div>

      {/* RELATED Products */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"> </div>
  );
};

export default Product;
