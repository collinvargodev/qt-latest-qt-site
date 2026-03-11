import { h, Component } from 'preact';
import { Router, route, Route } from 'preact-router';

import Header from './newHeader';
import Home from '../routes/home';
import Tutor from '../routes/newTutor';
import Learn from '../routes/newLearn';

import Jobs from '../routes/jobs';
import Contact from '../routes/contact';
import ShopifyBuy from 'shopify-buy'
import Ita from '../routes/ITA';
import WaitList from "../routes/waitlist";
import FAQ from '../routes/FAQ/index';
import WhyQt from '../routes/why-qt';

import Guidelines from '../routes/community/guidelines';
import UserSafety from '../routes/community/userSafety';
import Support from '../routes/community/support';

import Privacy from '../routes/legal/privacy';
import Payments from '../routes/legal/payments';
import Service from '../routes/legal/service';
import ITA from '../routes/legal/ita';

import NotFoundPage from './not-found/index';
import LangauageCategory from '../routes/categories/language';
import HealthCategory from '../routes/categories/health';
import AutoCategory from '../routes/categories/auto';
import RemedialCategory from '../routes/categories/remedial';
import BusinessCategory from '../routes/categories/business';
import ArtsCategory from '../routes/categories/arts';
import OutdoorsCategory from '../routes/categories/outdoors';
import SportsCategory from '../routes/categories/sports';
import LifestyleCategory from '../routes/categories/lifestyle';
import TradesCategory from '../routes/categories/trades';
import AcademicsCategory from '../routes/categories/academics';
import TechnologyCategory from '../routes/categories/technology';

import routes from './routes';

if (module.hot) {
	require('preact/debug');
}

export const shopClient = ShopifyBuy.buildClient({
	accessToken: '2990c85060ed0d00c6690ffb9ef5da28',
	domain: 'quicktutor.myshopify.com',
	appId: '6'
});


class Redirect extends Component {
  componentWillMount() {
    route(this.props.to, true);
  }

  render() {
    return null;
  }
}

export default class App extends Component {

	constructor() {
		super();
	
		this.state = {
			currentUrl: null,
			isScrolled: false,
		}

		this.handleScroll = this.handleScroll.bind(this);
	}

	handleRoute = e => {
		this.setState({currentUrl: e.url})
		window.scrollTo(0, 0);
	};

	componentDidMount() {
		// check if a user scrolls the page
		window.addEventListener('scroll', this.handleScroll);
	}

	handleScroll(event) {
		let isScrolled = false;

		if (window.scrollY > 50) {
			isScrolled = true;

			if (!this.state.isScrolled) {
				this.setState({ isScrolled });
			}
		} else {
			isScrolled = false;
			this.setState({ isScrolled });
		}
	}

	isRouteAllow() {
		let isMatch = false;
		for (let i = 0; i < routes.length; i += 1) {
			if (window.location.pathname === routes[i]) {
				isMatch = true;
				break;
			}
		}

		return isMatch;
	}

	render() {
		const { currentUrl, isScrolled } = this.state

		let pageHeaderClass;
		if(currentUrl == "/" || !currentUrl) {
			pageHeaderClass = "header-home"
		} else if(currentUrl == "/learn") {
			pageHeaderClass = "header-learn"
		} else if(currentUrl == "/tutor") {
			pageHeaderClass = "header-tutor"
		} else if(currentUrl == "/partners") {
			pageHeaderClass = "header-partners"
		} else {
			pageHeaderClass = ""
		}

		// Don't show the header on the ITA pdf page.
		let header;
		if(currentUrl != "/ita.pdf") {
			header = (
				<Header headerName={pageHeaderClass} isScrolled={isScrolled} />
			);
		} else {
			header = null;
		}

		return (
			<div id="app" class={!currentUrl || currentUrl === '/' ? 'home' : `not ${pageHeaderClass}`}>
				<Router onChange={this.handleRoute}>
					<Home path="/" />

					<Tutor path="/tutor" />
					<Route path="/learn" component={Learn} />
					<Jobs path="/careers" />
					<Contact path="/contact" />
					<Redirect path="/legal" to="/legal/t-o-s" />
					<Redirect path="/community" to="/community/support" />

					<Guidelines path="/community/community-guidelines" />
					<UserSafety path="/community/user-safety" />
					<Support path="/community/support" />

					<Privacy path="/legal/privacy-policy" />
					<Payments path="/legal/tutor-payment-policy" />
					<Service path="/legal/terms-of-service" />
					<ITA path="/legal/ita" />
					<FAQ path="/faq" />
					<WhyQt path="/why-qt" />

					<Ita path="/ita.pdf" />

					<LangauageCategory path="/categories/language" />
					<HealthCategory path="/categories/healthandwellness" />
					<AcademicsCategory path="/categories/academics" />
					<AutoCategory path="/categories/auto" />
					<BusinessCategory path="/categories/business" />
					<RemedialCategory path="/categories/remedial" />
					<OutdoorsCategory path="/categories/outdoors" />
					<TechnologyCategory path="/categories/technology" />
					<ArtsCategory path="/categories/arts" />
					<SportsCategory path="/categories/sportsandgames" />
					<TradesCategory path="/categories/trades" />
					<LifestyleCategory path="/categories/lifestyle" />

					<WaitList path="/android" />
					<NotFoundPage default />
				</Router>
			</div>
		);
	}
}
