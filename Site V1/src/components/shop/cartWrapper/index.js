import { h, Component } from 'preact';
import Cart from '../cart'

import { shopClient } from '../../app'

class CartWrapper extends Component {
  constructor(props) {
    super(props)

    this.state = {
    	cart: '',
    	showCart: false,
    }

    window.addToCart = this.addToCart.bind(this);
    this.hideCart = this.hideCart.bind(this);
    this.showCart = this.showCart.bind(this);
    this.updateItem = this.updateItem.bind(this);
  }

  componentWillMount() {
  	const cartIdFromStorage = localStorage.getItem('ej-cart')

  	if (cartIdFromStorage) {
  		shopClient.checkout.fetch(cartIdFromStorage)
      .then(cart => {
       	this.setState({cart})
		  })
      .catch(e => localStorage.removeItem('ej-cart'))
  	} else {
  		shopClient.checkout.create().then(cart => {
        this.setState({cart})

    		localStorage.setItem('ej-cart', cart.id)
      });
  	}
  }

  addToCart(variant, quantity) {
    const checkoutId = this.state.cart.id // ID from a previous checkout.create call
    const lineItems = [
      {variantId: variant.id, quantity },
    ];

    shopClient.checkout.addLineItems(checkoutId, lineItems).then((cart) => {
      this.setState({showCart: true, cart})
    });
  }

  updateItem(id, quantity) {
    const checkoutId = this.state.cart.id // ID from a previous checkout.create call
    const lineItems = [
      {id, quantity },
    ];

    shopClient.checkout.updateLineItems(checkoutId, lineItems).then((cart) => {
      this.setState({showCart: true, cart})
    });
  }

  hideCart() {
  	this.setState({showCart: false})
  }

  showCart() {
  	this.setState({showCart: true})
  }

  render({  }, { cart, showCart }) {
    return (
      <div class="col-12 left variant_item">
        {cart && Boolean(cart.lineItems.length) && <div class="cartBtn old-global-css"><button class="old-global-css" onClick={this.showCart}>Cart <img class="shopping-cart-icon" src="https://icon.now.sh/shopping_cart/ffffff"/></button> </div>}

        {showCart &&
          <Cart
            cart={cart}
            onHide={this.hideCart}
            onChange={this.updateItem} />
        }
     </div>
    )
  }
}

export default CartWrapper
