import { h, Component } from 'preact';
import Swiper from 'react-id-swiper';
import Variant from '../../components/shop/variantItem';
import fetch from 'whatwg-fetch';
import { Link } from 'preact-router';
import Cart from '../../components/shop/cartWrapper';
import Helmet from "preact-helmet";
import { shopClient } from '../../components/app';

class Item extends Component {
  constructor(props) {
    super(props)

    this.state = {
      products: [],
    }
  }

  componentWillMount() {
    shopClient.product.fetchQuery({collection_id: 36555259963, sort_by: ['manual']}).then((products) => {
      this.setState({products})
    })
  }

  changeUrl = (url, addition) => url.split('.jpeg').join(`${addition}.jpeg`)

  render ({}, { products }) {
		const params = {
			slidesPerView: 1,
			spaceBetween: 10,
      grabCursor:true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
			pagination: {

				clickable: true
			},

			breakpoints: {
        1024: {
          slidesPerView: 1,
          spaceBetween: 40
        },
        768: {
          slidesPerView: 1,
          spaceBetween: 30
        },
        640: {
          slidesPerView: 1,
          spaceBetween: 20
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 10
				}
			}
		};

    const currentIndex = products.findIndex(product => product.handle === this.props.handle)
    const product = products[currentIndex]
    if (!product) { return false }
    const next = currentIndex + 1 <= products.length - 1 ? currentIndex + 1 : 0
    const prev = currentIndex - 1 >= 0 ? currentIndex - 1 : products.length - 1

    return (
			<div>

      <div className="page page__shop item">
      {/* <h1 class="gradient">  Official Merchandise<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/212585/footer-tutor.png" /></h1>  */}

			<Helmet
              htmlAttributes={{lang: "en", amp: undefined}} // amp takes no value
              title={product.title}
               titleTemplate="QT Shop - %s" />

      	<div className="variants">
          <div class="col-12 left mobile-col-12 ahhhh productItem">

			    <div class="variants_contain item shop_item_layout">
					<div class="gallery left">
					<Swiper key={product.id} {...params}>
    			  {product.images.map((image, k) =>
    			   <div key={product.id + k}  style={{background: `url(${this.changeUrl(image.src, '_700x')}) no-repeat center center`, width: '100%', height: '45vh', backgroundSize: 'cover'}}>
			       </div>

				)}

</Swiper>


</div>
					<div class="shop-product-details">
            <h3 class="shop-product-title">{product.title}</h3>
            <h2 class="center-align">

            { product.variants[0].available === false
              ? <span></span>
              : <span> </span>
            }

            </h2>

<div class="outer">
  <div class="inner">
            {product.variants.map((variant, i) =>
			        <Variant
			          onClick={window.addToCart}
			          variant={variant}
			          key={i}
			          isRoute={false}
			        />
            )}
            </div>
            </div>
						</div>


<div class="clearfix"></div>
<div class=" nxtprv">
<Link class="back old-global-css" href="/shop">Return to Shop</Link>
<br />

  <div class="flex align-center">
    <Link class="right-align old-global-css" href={`/shop/${products[prev].handle}`}>
      <svg fill="#8550E6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/><path d="M0 0h24v24H0z" fill="none"/></svg>
      Previous
    </Link>

    <Link class="old-global-css" href={`/shop/${products[next].handle}`}>
      Next
      <svg fill="#8550E6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/><path d="M0 0h24v24H0z" fill="none"/></svg>
    </Link>
  </div>

</div>

			  </div>
			</div>

        </div>
				<div class="clearfix"></div>

      </div>
			</div>
    )
  }
}

export default Item
