import { h, Component } from 'preact';
import CartItem from '../cartItem'
import Helmet from "preact-helmet";
import { shopClient } from '../../app';

const PRODUCTS_LOADING_STATUS = "001_PRODUCTS_LOADING";
const PRODUCTS_FINISHED_STATUS = "002_PRODUCTS_FINISHED";

export default class Cart extends Component {

  constructor(props) {
    super(props);

    this.state = {
      "imagesLoaded": false
    }
  }

  populateStateWithImages(products, cart) {
    /*
    Accepts:
      products: a collection of products from the ShopifyBuy library
      cart: a cart object from the ShopifyBuy library (shopify wrapper)

      Loops through the products until it finds one that matches each lineItem
      in the cart and then stores the image in our state.
    */
    for(var i = 0; i < products.length; i++) {
      for(var j = 0; j < cart.lineItems.length; j++) {
        let item = cart.lineItems[j];
        let product = products[i];

        if(product.id == item.variant.product.id) {
          var matchingImage = products[i].images[0].src;
          this.setState({[product.id]: matchingImage});
        }
      }
    }
    this.setState({"imagesLoaded": true});
  }

  updateImages(cart) {
    /*
    If window.products is undefined, makes query to store our collection of
    items on it.

    After the response is received, updates state with product images.
    */
    if(!window.products) {
      window.products = PRODUCTS_LOADING_STATUS;
      shopClient.product.fetchQuery({collection_id: 36555259963, sort_by: ['manual']}).then((products) => {
        // Hack: I don't think there is a way to get product images besides
        // querying to get a collection in this API. Therefore, to avoid
        // excess collection queries (they take time), I will simply store
        // all of the products on the window.
        window.products = products;
        this.populateStateWithImages(products, cart);
      });
    } else if(window.products == PRODUCTS_LOADING_STATUS || this.state.imagesLoaded == true){
      // If query is still loading or image is already found, do nothing.
    } else {
      // Else, if the window.products is a valid/ready collection...
      this.populateStateWithImages(window.products, cart);
    }
  }

  render() {
    var {onHide, onChange, cart} = this.props;

    this.updateImages(cart);

    return (
      <div>
        <div class="btn--close-overlay old-global-css" onClick={onHide}></div>
          <div class="cart js-active">

            <Helmet
              htmlAttributes={{lang: "en", amp: undefined}} // amp takes no value
              title="Cart"
              titleTemplate="Shop - %s" />
            <div class="cart-section cart-section--top">
              <button class="btn--close old-global-css" onClick={onHide}>
                <img src="https://icon.now.sh/x" />
              </button>
            </div>
          <div class="cart-form">
            <div class="cart-item-container cart-section">
              <h2 class="old-global-css">Cart</h2>
              {cart.lineItems.map((item, i) => <CartItem productImage={this.state[item.variant.product.id] ? this.state[item.variant.product.id] : false} item={item} onChange={onChange} />)}
            </div>

            <div class="cart-bottom">
              <div class="cart-info clearfix cart-section">
                <div class="type--caps cart-info__total cart-info__small">Total</div>
                <div class="cart-info__pricing">
                  <span class="cart-info__small cart-info__total"><small>USD</small></span>
                  <span class="pricing pricing--no-padding">${cart.totalPrice}</span>
                </div>
              </div>
              <div class="cart-actions-container cart-section type--center">
                <div class="cart-discount-notice cart-info__small">Shipping and discount codes are added at checkout.</div>
                <a class="qt-checkout-button" href={cart.webUrl}><div class="btn btn--cart-checkout old-global-css">Checkout</div></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
