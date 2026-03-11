import {Component } from 'preact';
import { route } from 'preact-router';
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import './index.css';

var whiteLogo = require("../../../assets/images-nick/logo.svg");

export default class NotFoundPage extends Component {
	redirectTo = routeTo => {
		this.closeModal()
		route(routeTo, true)
	}

  render() {
  	return (
		<div>
			<Header />
			<div class="errorPage">
				{/* <a href="/" class={style.errorLogoWrapper}>
					<img src={whiteLogo} class={style.errorLogo} />
				</a> */}
				<div class="errorBackground">
				</div>
				<div class='errorContent'>
					<div class='errorContentBigTitle'>404</div>
					<div class='errorContentTitle'>Error</div>
					<div class='errorContentDescription'>
						Oops! Something went wrong.<br />
						We couldn’t find the page<br />
						you were looking for.<br />
					</div>
					<div class='errorContentGoHome'>
						<a href="/" class='goHomeLink'>
							Go home
							<img src="/assets/icons/right-purple@1x.svg" class='purpleArrow' />
						</a>
					</div>
				</div>
			</div>
			<Footer />
		</div>
  	)
  }
}