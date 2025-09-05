import Carousel from 'react-bootstrap/Carousel';
import style from "./banner.module.css"

function Banner() {
  return (
    <Carousel>
      <Carousel.Item>
        <img src="Banner/1.avif" className={style['banner']} text="First slide" />
        <Carousel.Caption>
          <h3>Perfume</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
      <img src="Banner/2.jpg" className={style['banner']} text="First slide" />
        <Carousel.Caption>
          <h3>Perfume</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
      <img src="Banner/3.jpg" className={style['banner']} text="First slide" />
        <Carousel.Caption>
          <h3>Perfume</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;