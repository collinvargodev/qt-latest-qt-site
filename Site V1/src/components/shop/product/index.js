import { h, Component, render } from 'preact';
import Variant from '../variant'
import { Link } from 'preact-router/match';



const Product = ({ product, onClick }) => (

  <div class="col-3 left mobile-col-12 productItem vinyl everything old-global-css">


    <div class="variants_contain col-12 left everything old-global-css">

      {product.variants.slice(0,1).map((variant, i) =>
      <div>
        <Variant
          onClick={onClick}
          variant={variant}
          key={i}
          isRoute={product.variants.length > 1}
          productTitle={product.title}
          handle={product.handle}
        />

        <div>

        {product.images.slice(0, 1).map((image, k) =>

          <div>


            <Link class="addToCart old-global-css" href={`/shop/${product.handle}`}>
            <img src={image.src} style="width:100%;" />

<br />

<h3 class="old-global-css product-title-nick">{product.title}</h3>


<small>
{ product.variants[0].available === false
  ? <span>sold out</span>
  : <span> $ {product.variants[0].price}</span>
}

</small>

<div class="card-buy-button">Add to cart</div>

</Link>

          </div>

        )}
        </div>
        </div>

      )}



  </div>
  </div>
)

export default Product
