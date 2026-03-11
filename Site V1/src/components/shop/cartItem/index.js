import { h, Component } from 'preact';

export default class CartItem extends Component {

  render({productImage, item, onChange}) {

    return (
      <div class="cart-item">
          <div class="cart-item__content">
          <div class="cart-item__content-row">
            { productImage ? <img class="cart-product-image"  src={productImage}/>
              : <p class="dark-text-nick">Loading...</p> }
            <div class="middle-cart-content">
              <h3>{item.title} {item.variant.title}</h3>
              <div class="cart-item__quantity-container">
                <button onClick={() => onChange(item.id, item.quantity -1)} class="btn--seamless quantity-decrement" type="button"><span>-</span><span class="visuallyhidden">Decrement</span></button>
                <input class="cart-item__quantity" type="number" min="0" aria-label="Quantity" value={item.quantity} /><span>{item.quantity}</span>
                <button onClick={() => onChange(item.id, item.quantity + 1)} class="btn--seamless quantity-increment" type="button"><span>+</span><span class="visuallyhidden">Increment</span></button>
              </div>
            </div>
            <div>
              <span class="cart-item__price">${item.variant.price}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
