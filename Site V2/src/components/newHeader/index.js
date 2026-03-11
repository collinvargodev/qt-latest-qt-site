import { h, Component } from 'preact';
import { Link } from 'preact-router/match';
import { route } from 'preact-router';
import Cart from '../shop/cartWrapper';
import style from './header.css';
import 'font-awesome/css/font-awesome.min.css';

var whiteLogo = require("../../../assets/images-nick/new_logo.svg");
var whiteActiveLogo = require("../../../assets/images-nick/new_logo_active.svg");


export default class Header extends Component {
	constructor(props) {
		super(props);

		this.state = {
			modalIsOpen: false,
			isScrolled: false,
	  }

		this.handleClick = this.handleClick.bind(this);
		this.handleScroll = this.handleScroll.bind(this);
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
		window.addEventListener('scroll', this.handleScroll);

		const getAppElement = document.getElementById('getapp-wrapper');
		const getAppTipsElement = document.getElementById('getapp-tips');

		getAppElement.onmouseover = () => {
			getAppTipsElement.classList.add('active');
			getAppElement.classList.add('active');
		}

		getAppElement.onmouseleave = () => {
			getAppTipsElement.classList.remove('active');
			getAppElement.classList.remove('active');
		}

		const IS_IPAD = navigator.userAgent.match(/iPad/i) != null;
		const IS_IPHONE = (navigator.userAgent.match(/iPhone/i) != null) || (navigator.userAgent.match(/iPod/i) != null);

		if (IS_IPAD || IS_IPHONE) {

			$('.sidemenu-social-icon-nick').on('click touchend', function() { 
				var link = $(this).attr('href');   
				window.open(link,'_blank'); // opens in new window as requested

				return false; // prevent anchor click    
			});     
		}
	}

	changeRoute(event) {
		if (event.target.href)
		route(event.target.href, true);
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

	handleClick(event) {
		// IF:
		// - The header ref exists.
		// - The mouse click is outside the header.
		// - The mouse click is not on the X button that closes the header (these conflict otherwise)
		// - The mouse click is not on a link (for some reason this code makes the links not clickable on mobile)
		// Then, close the header.
		try {
		    if (
				!this.headerButtonRef.contains(event.target) &&
				event.target.className.includes("#") &&
				!event.target.className.includes("navbar-link")
			) {
		        this.toggleModal();
		    }
		} catch(e) {
			
		}
	    
	}

	toggleModal = () => {
		if (!this.state.modalIsOpen) {
			$("body").addClass('open-menu')
		} else {
			$("body").removeClass('open-menu')
		}

		this.setState({ modalIsOpen: !this.state.modalIsOpen});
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
						<Link activeClass="active" className="nav-1" href="/tutor" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="overview" >
							Tutor
						</Link>
						<Link activeClass="active" className="nav-2" target="_blank" href="https://medium.com/quicktutor" onClick={this.changeRoute} smooth={true} offset={-113} duration={500} onSetActive="how-it-works-section" >
							Blog
						</Link>
						<Link activeClass="active" className="nav-3 button--handbook" href="/android" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="learner-handbook" >
							Android
						</Link>
					</div>
				)
		} else {
			if (window.location.pathname === '/tutor') {
				subNav = (
						<div class="inNav">
	
							<Link activeClass="active" classname="nav-1" href="/learn" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="overview" >
								Learn
							</Link>
	
							<Link activeClass="active" className="nav-2" href="blog" onClick={this.changeRoute} smooth={true} offset={-113} duration={500} onSetActive="how-it-works-section" >
								Blog
							</Link>
	
							<Link activeClass="active" className="nav-3 button--handbook" href="/android" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="tutor-handbook" >
								Android
							</Link>
	
						</div>
					)
			}

			if (window.location.pathname === '/') {
				subNav = (
						<div class="inNav">
	
							<Link activeClass="active" classname="nav-1" href="/learn" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="overview" >
								Learn
							</Link>
	
							<Link activeClass="active" className="nav-2" href="/tutor" onClick={this.changeRoute} smooth={true} offset={-113} duration={500} onSetActive="how-it-works-section" >
								Tutor
							</Link>
	
							<Link activeClass="active" className="nav-3 button--handbook" href="/android" onClick={this.changeRoute} smooth={true} offset={-115} duration={500} onSetActive="tutor-handbook" >
								Android
							</Link>
	
						</div>
					)
			}
		}

		return (
			<header class={`header old-global-css ${modalIsOpen ? 'open' : ''}`}>
				<nav 
					id="menu"
					class={
						this.state.isScrolled
							? `newNavbar is-scrolled` 
							: `newNavbar `
					}
				>
					<div class="flex nav-container">
						<Link href="/" className="white" onClick={this.changeRoute}><img class="logo" src={ window.location.pathname.split('/')[1] !=='categories' && this.state.isScrolled? whiteActiveLogo : whiteLogo }/></Link>
						<div class="navbar-links">
							<Link className="navbar-link" activeClassName="active LearnTutorLink" href="/learn" onClick={this.changeRoute}>Learn</Link>
							<Link className="navbar-link" activeClassName="active LearnTutorLink" href="/tutor" onClick={this.changeRoute}>Teach</Link>
						</div>
					</div>
					<div 
						id="getapp-wrapper"
						class={ this.state.isScrolled ? 'getapp-wrapper show' : 'getapp-wrapper' }>
						<div class="getapp-button" id="getapp-button">
							<span class="getapp-text">Get the app</span>
						</div>
						<div class="getapp-tips" id="getapp-tips">
							<div class="triangle-up"></div>
							<div class="tips-wrapper">
								<a 
									class="getap-tips-text" 
									href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8"
								>
									<img src="/assets/icons/apple.svg" />
								</a>
								<a class="tips-seperator">|</a>
								<a href="/android" class="getap-tips-text">
									<img src="/assets/icons/google.svg" />
								</a>
							</div>
						</div>
					</div>
					<button id="mobile-btn" ref={function(node) {this.headerButtonRef = node}.bind(this)} class={`hamburger-btn ${modalIsOpen ? 'hamburger-cross' : ''}`} onClick={() => this.toggleModal()}>
						<img src={!this.state.modalIsOpen ? '/assets/icons/burger@1x.svg' : '/assets/icons/cross@1x.svg'} />
					</button>
				</nav>
				<div class={`sidemenu webview ${this.state.modalIsOpen ? 'open-menu': ''}`}>
					<div class="close-item">
						<div class="user-profile">
						</div>
						<span class="close-time-item" onClick={() => this.toggleModal() }>
							<i class="fa fa-close-thin"></i>
						</span>
					</div>
					{/* { subNav } */}
					<div class="sidemenu-content flex-wrap">
						<div class="align-self-center m-t-15 full-width">
							<div class="sidemenu-item">
								<div class="sidemenu-section-nick">
									<div class="sidemenu-section-item">
										<h3 class="">About Us</h3>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/careers">Careers</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/contact">Contact Us</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/faq">FAQ</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/why-qt">Why QuickTutor?</a>
									</div>
								</div>
							</div>
							<div class="sidemenu-item">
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
										<a target="_blank" href="/community/community-guidelines">Community Guidelines</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/community/user-safety">User Safety</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/community/support">Non-Discrimination Policy</a>
									</div>
								</div>
							</div>
							<div class="sidemenu-item">
								<div class="sidemenu-section-nick">
									<div class="sidemenu-section-item">
										<h3 class="">Legal</h3>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/legal/privacy-policy">Privacy Policy</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/legal/terms-of-service">Service Terms of Use</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/legal/tutor-payment-policy">Payments Terms of Service</a>
									</div>
									<div class="sidemenu-section-item">
										<a target="_blank" href="/legal/ita">Independent Tutor Agreement</a>
									</div>
								</div>
							</div>
							<div class="sidemenu-item">
								<span class="extra-text">
									Made with &nbsp;&nbsp;
									<a href="https://www.michigan.org/" target="_blank">
										<i class="fa fa-heart heartColor"></i>
									</a>
									&nbsp;&nbsp; in Michigan
								</span>
							</div>
							<div class="sidemenu-item download-app-item">
								<div class="download-app flex-wrap">
									<a href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" target="_blank">
										<img class="appstore-button-nick" src="/assets/icons/Download@1x.svg" />
									</a>
									<a href="/android" target="_blank">
										<img class="googlestore-button-nick" src="/assets/icons/google-play-badge.svg" />
									</a>
								</div>
							</div>
							<div class="sidemenu-item">
								<div class="social-list">
									<a target="_blank" class="sidemenu-social-icon-nick twitter-icon-nick" href="https://twitter.com/QuickTutor">
										<img 
											src="/assets/icons/twitter-color.svg" 
											alt="twitter-icon" 
										/>
									</a>

									<a target="_blank" class="sidemenu-social-icon-nick linkedin-icon-nick" href="https://www.linkedin.com/company/quicktutor">
										<img 
											src="/assets/icons/linkedin-color.svg"
											alt="linkedin-icon" 
										/>
									</a>

									<a target="_blank" class="sidemenu-social-icon-nick instagram-icon-nick" href="https://instagram.com/quicktutor">
										<img 
											src="/assets/icons/instagram-color.svg" 
											alt="instagram-icon" 
										/>
									</a>

									<a target="_blank" class="sidemenu-social-icon-nick youtube-icon-nick" href="https://www.youtube.com/channel/UC6GswwTk1Sb3xREZ9OvEsPA?view_as=subscriber">
										<img 
											src="/assets/icons/youtube-color.svg" 
											alt="twitter-icon" 
										/>
									</a>

									<a target="_blank" class="sidemenu-social-icon-nick facebook-icon-nick" href="https://facebook.com/QuickTutor">
										<img 
											src="/assets/icons/facebook-color.svg" 
											alt="facebook-icon" 
										/>
									</a>
									
								</div>
							</div>
							<div class="sidemenu-item padding-0">
								<div class="sidebar-partner-logo">
									<a
						                href="https://www.bbb.org/us/mi/rochester-hls/profile/education/quicktutor-0332-90034102"
						                class="footer-green-icon"
						                target="_blank"
						            >
										<img class="bbb-logo" src="/assets/icons/BBB.png" />
									</a>
									<a
						                href="https://www.naturalcapitalpartners.com/solutions/solution/carbon-neutrality"
						                class="footer-green-icon"
						                target="_blank"
						            >
										<img class="footer-green-icon" src="/assets/icons/green.png" />
									</a>
								</div>
							</div>
							<p class="copyright-text">&#169; {(new Date).getFullYear()} QuickTutor, LLC. All Rights Reserved.</p>
						</div>
					</div>
				</div>
				<Cart />
			</header>
		);
	}
}
