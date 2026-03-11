import { h, Component } from 'preact';
import { Link } from 'preact-router/match';
import { route } from 'preact-router';
import Cart from '../shop/cartWrapper';
import style from './header.css';
import 'font-awesome/css/font-awesome.min.css'; 

var whiteLogo = require("../../../assets/images-nick/logo-white.png");

export default class Header extends Component {
	constructor(props) {
		super(props);

		this.state = {
			modalIsOpen: false
	  }

		this.handleClick = this.handleClick.bind(this);
	}


	closeModal = () => {
		this.setState({ modalIsOpen: false })
	}

	redirectTo = routeTo => {
		this.closeModal()
		route(routeTo, true)
	}

	componentWillMount = () => {
   		document.body.style.margin = 0;
		document.body.style.padding = 0;
	}

	componentDidMount() {
		document.addEventListener('mousedown', this.handleClick);
	}

	handleClick(event) {
		// IF:
		// - The header ref exists.
		// - The mouse click is outside the header.
		// - The mouse click is not on the X button that closes the header (these conflict otherwise)
		// - The mouse click is not on a link (for some reason this code makes the links not clickable on mobile)
		// Then, close the header.

    if ((!this.headerDropdown ||
			!this.headerDropdown.contains(event.target)) &&
			!this.headerButtonRef.contains(event.target) &&
			event.target.className.includes("#") &&
			!event.target.className.includes("navbar-link")) {
        this.toggleModal();
    }
	}

	toggleModal = () => {
		if (this.modalIsOpen) {
			debugger
			$("body").addClass('open-menu')
		} else {
			$("body").removeClass('open-menu')
		}

		this.setState({ modalIsOpen: !modalIsOpen});
	}


	render(props, {modalIsOpen}) {
		// On mobile, if the header dropdown is open, disable scrolling of background.
		let isMobile = false;
		if(window.innerWidth < 500) {
			isMobile = true;

			if (this.state.modalIsOpen) {
				document.body.classList.add("no-scroll");
			} else {
				document.body.classList.remove("no-scroll");
			}
		}

		let subNav = '';

		if (window.location.pathname === '/learn') {
			subNav = (
					<div class="inNav">
						<Link activeClass="active" className="nav-1" to="overview" smooth={true} offset={-115} duration={500} onSetActive="overview" >
							Overview
						</Link>
						<Link activeClass="active" className="nav-2" to="how-it-works-section" smooth={true} offset={-113} duration={500} onSetActive="how-it-works-section" >
							How It Works
						</Link>
						<Link activeClass="active" className="nav-3 button--handbook" to="learner-handbook" smooth={true} offset={-115} duration={500} onSetActive="learner-handbook" >
							Learner Handbook
						</Link>
					</div>
				)
		} else if (window.location.pathname === '/tutor') {
			subNav = (
					<div class="inNav">

						<Link activeClass="active" classname="nav-1" to="overview" smooth={true} offset={-115} duration={500} onSetActive="overview" >
							Overview
						</Link>

						<Link activeClass="active" className="nav-2" to="how-it-works-section" smooth={true} offset={-113} duration={500} onSetActive="how-it-works-section" >
							How It Works
						</Link>

						<Link activeClass="active" className="nav-3 button--handbook" to="tutor-handbook" smooth={true} offset={-115} duration={500} onSetActive="tutor-handbook" >
							Tutor Handbook
						</Link>

					</div>
				)
		}


		return (
			<header class={`header old-global-css ${modalIsOpen ? 'open' : ''}`}>
				<nav 
					id="menu"
					class={
						this.props.isScrolled
							? `newNavbar ${style.isScrolled}` 
							: `newNavbar `
					}
				>
					<div class="flex nav-container">
						<Link href="/" className="white"><img class="logo" src={ whiteLogo }/></Link>
						<div class="navbar-links">
							<Link className="navbar-link" activeClassName="active LearnTutorLink" href="/learn">Learn</Link>
							<Link className="navbar-link" activeClassName="active LearnTutorLink" href="/tutor">Tutor</Link>
						</div>
					</div>

					<button id="mobile-btn" ref={function(node) {this.headerButtonRef = node}.bind(this)} class={`hamburger-btn ${modalIsOpen ? 'hamburger-cross' : ''}`} onClick={() => this.toggleModal()}>
						<img src={!this.state.modalIsOpen ? '/assets/icons/burger@1x.svg' : '/assets/icons/cross@1x.svg'} />
					</button>
				</nav>
				<div class={`sidemenu webview ${this.state.modalIsOpen ? 'open-menu': ''}`}>
					<div class="close-item">
						<div class="user-profile">
							<img src="/assets/icons/icon.png" />
						</div>
						<span class="close-time-item" onClick={() => this.toggleModal() }>
							<i class="fa fa-close-thin"></i>
						</span>
					</div>
					{ subNav }
					<div class="sidemenu-content">
						<div class="sidemenu-item">
							<div class="icon-wrapper">
								<div class="logo-round-wrapper">
									<img class={style.menuIcon} src="/assets/icons/email.svg" />
								</div>
							</div>
							<div class="sidemenu-section-nick">
								<div class="sidemenu-section-item">
									<h3 class="">Contact</h3>
								</div>
								<div class="sidemenu-section-item">
									<Link href="#" onClick={() => this.redirectTo('/jobs')}>Careers</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link href="#" onClick={() => this.redirectTo('/contact')}>Contact Us</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link href="#" onClick={() => this.redirectTo('/partners')}>Partners</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link href="#" onClick={() => this.redirectTo('/leadership')}>Leadership</Link>
								</div>
							</div>
						</div>
						<div class="sidemenu-item">
							<div class="icon-wrapper">
								<div class="logo-round-wrapper">
									<img class={style.menuIcon} src="/assets/icons/couple.svg" />
								</div>
							</div>
							<div class="sidemenu-section-nick">
								<div class="sidemenu-section-item">
									<h3 class="">Community</h3>
								</div>
								<div class="sidemenu-section-item">
									<a 
										href="https://medium.com/quicktutor"
										target="_blank"
									>
										Blog
									</a>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/community/community-guidelines')}>Community Guidelines</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/community/user-safety')}>User Safety</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/community/support')}>Non-Discrimination Policy</Link>
								</div>
							</div>
						</div>
						<div class="sidemenu-item">
							<div class="icon-wrapper">
								<div class="logo-round-wrapper">
									<img class={style.menuIcon} src="/assets/icons/file.svg" />
								</div>
							</div>
							<div class="sidemenu-section-nick">
								<div class="sidemenu-section-item">
									<h3 class="">Legal</h3>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/legal/privacy-policy')}>Privacy Policy</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/legal/terms-of-service')}>Service Terms of Use</Link>
								</div>
								<div class="sidemenu-section-item">
									<Link onClick={() => this.redirectTo('/legal/tutor-payment-policy')}>Payments Terms of Service</Link>
								</div>
							</div>
						</div>
						<div class="sidemenu-item">
							<div class="download-app">
								<a href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" target="_blank">
									<img class="appstore-button-nick" src="/assets/icons/Download@1x.svg" />
								</a>
							</div>
						</div>
						<div class="sidemenu-item">
							<div class="social-list">
								<a target="_blank" class="sidemenu-social-icon-nick" href="https://facebook.com/QuickTutor">
									<img 
										class="partner-facebook-icon-nick"
										src="/assets/icons/facebook-color.svg" 
										alt="facebook-icon"
									/>
								</a>

								<a target="_blank" class="sidemenu-social-icon-nick" href="https://instagram.com/quicktutor">
									<img 
										class="partner-instagram-link-nick"
										src="/assets/icons/instagram-color.svg" 
										alt="instagram-icon" 
									/>
								</a>

								<a target="_blank" class="sidemenu-social-icon-nick" href="https://twitter.com/QuickTutor">
									<img 
										class="partner-twitter-link-nick"
										src="/assets/icons/twitter-color.svg" 
										alt="twitter-icon" 
									/>
								</a>

								<a target="_blank" class="sidemenu-social-icon-nick" href="https://www.youtube.com/channel/UC6GswwTk1Sb3xREZ9OvEsPA?view_as=subscriber">
									<img
										class="partner-youtube-link-nick"
										src="/assets/icons/youtube-color.svg" 
										alt="youtube-icon" 
									/>
								</a>

								<a target="_blank" class="sidemenu-social-icon-nick" href="https://www.linkedin.com/company/quicktutor">
									<img 
										class="partner-linkedin-link-nick"
										src="/assets/icons/linkedin-color.svg"
										alt="linkedin-icon" 
									/>
								</a>
							</div>
						</div>
						<div class="sidemenu-item">
							<span class="extra-text">
								Made with &nbsp;&nbsp;
								<i class='fa fa-heart heartColor'></i>
								&nbsp;&nbsp; in Michigan
							</span>
						</div>
					</div>
				</div>
				<Cart />
			</header>
		);
	}
}
