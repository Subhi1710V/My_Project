import React from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import temple from '../../assets/enduser_home.jpg';
// import temple1 from '../../assets/Kanyakumari.jpg';
import temple2 from '../../assets/header_image.jpg';
import temple3 from '../../assets/meenakshi.jpg';
import temple4 from '../../assets/temple4.jpg'
// import temple5 from '../../assets/dashboard.jpg';


function HeroCarousel() {
    const settings = {
        dots: false,
        infinite: true,
        autoplay: true,
        speed: 1500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1
                }
            }

        ]


    };
    const temples = [temple, temple2, temple3, temple4]
    return (
        <div className='hero-carousel'>
            <Slider {...settings}>
                {temples.map((herotemple, idx) => (
                    <div key={idx}>
                        <img src={herotemple} alt={`Temple ${herotemple + 1}`}
                            className='hero-image' style={{ width: "100%", objectFit: "cover", height: "550px" }} />
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default HeroCarousel