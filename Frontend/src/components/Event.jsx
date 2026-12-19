import React, { useState, useEffect } from 'react';
import { axiosInstance as axios } from '../axios.js';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from './Cards';

function Event() {
   const [book, setBook] = useState([]);
   const list = book; // Assuming 'book' is the list to filter

   useEffect(() => {
      const getBook = async () => {
         try {
            const res = await axios.get("/book"); // Ensure this line is correct
            console.log('Fetched data:', res.data); // Log the fetched data
            setBook(res.data);  
         } catch (error) {
            console.log(error); // Log the actual error message
         }
      }
      getBook();
   }, []);

   const filterData = list.filter((data) => data.category && typeof data.category === 'string' && data.category.trim() === "Event");
   console.log('Filtered data:', JSON.stringify(filterData, null, 2)); // Log the filtered data in a readable format

   var settings = {
      dots: true,
      infinite: false,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 3,
      initialSlide: 0,
      responsive: [
         {
            breakpoint: 1024,
            settings: {
               slidesToShow: 3,
               slidesToScroll: 3,
               infinite: true,
               dots: true
            }
         },
         {
            breakpoint: 600,
            settings: {
               slidesToShow: 2,
               slidesToScroll: 2,
               initialSlide: 2
            }
         },
         {
            breakpoint: 480,
            settings: {
               slidesToShow: 1,
               slidesToScroll: 1
            }
         }
      ]
   };
  
   return (
      <div className="slider-container">
         <Slider {...settings}>
            {filterData.map((item) => (
               <Cards item={item} key={item.id}/>
            ))}
         </Slider>
      </div>
   );
}

export default Event;
