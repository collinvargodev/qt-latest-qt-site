import { h, Component } from 'preact';
import Product from '../../components/shop/product'
import fetch from 'whatwg-fetch'
import { Link } from 'preact-router/match';
import { shopClient } from '../../components/app';
import Cart from '../../components/shop/cartWrapper';
import Footer from '../../components/footer';

import Helmet from "preact-helmet";

class Shop extends Component {
  constructor(props) {
    super(props)

    this.state = {
      products: [],
    }
  }

  componentWillMount() {
    shopClient.product.fetchQuery({collection_id: 36555259963, sort_by: ['manual']}).then((products) => {
      this.setState({products})
      // Hack: I don't think there is a way to get product images besides
      // querying to get a collection in this API. Therefore, to avoid
      // excess collection queries (they take time), I will simply store
      // all of the products on the window.
      window.products = products;
    })
  }

  render ({}, { products }) {
    return (
      <div className="page page__shop thin old-global-css">

     <h1 class="gradient old-global-css">  Official Merchandise<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/212585/footer-tutor.png" /></h1>
        <Helmet
          htmlAttributes={{lang: "en", amp: undefined}} // amp takes no value
          title="Shop"
          titleTemplate="QuickTutor - %s" />

        <div className="variants">    {products.map((product, i) => (
            <Product key={i} product={product} onClick={window.addToCart} />
          ))} </div>
        <br />

        <div class="clearfix"></div>
        <br />
        <Footer />
      </div>
    )
  }
}

export default Shop
