import { h, Component } from 'preact';
import Slider from "react-slick";
import slideData from './tutors';
import { isMobile } from '../../assets/js/utils';

const generateRandom = () => {
	return Math.random().toString().substring(2, 10);
}

const showStar = (rating) => {
	const starCounts = Math.floor(rating / 1);
	const decimal = rating % 1;

	let starElements = [];
	for (let i = 0; i < 5; i += 1) {
		// debugger
		switch(true) {
			case (i < starCounts):
				starElements.push(<img key={generateRandom()} src="/assets/icons/stars/1.png" />);
				break;
	
			case (i > starCounts):
				starElements.push(<img key={generateRandom()} src="/assets/icons/stars/0.png" />);
				break;

			case (i == starCounts):
				let imgUrl = '';

				switch(true) {
					case (decimal === 0):
						imgUrl = '/assets/icons/stars/0.png';
						break;

					case (decimal < 0.5):
						imgUrl = '/assets/icons/stars/0.25.png';
						break;

					case (decimal === 0.5):
						imgUrl = '/assets/icons/stars/0.5.png';
						break;
					
					case (decimal > 0.5 && decimal < 1):
						imgUrl = '/assets/icons/stars/0.75.png';
						break;

					default: 
						imgUrl = '/assets/icons/stars/1.png';
						break;

				}

				starElements.push(<img key={generateRandom()} src={imgUrl} />);
				break;

			default: break;
		}
	}

	return starElements;
}

const WEB_SETTING = {
	dots: false,
	infinite: true,
	arrows: false,
	speed: 0,
	slidesToShow: 5,
	slidesToScroll: 1
};

const MOBILE_SETTING = {
	dots: false,
	infinite: true,
	arrows: false,
	speed: 500,
	slidesToShow: 2,
	slidesToScroll: 1
};

const Arrow = ({ direction, clickFunction, glyph }) => (
	<div 
		class={ `slide-arrow-btn ${direction}` } 
		onClick={ clickFunction }>
		<div class="round-slider">
			<img src="/assets/icons/arrow-down-purple.svg" />
		</div>
	</div>
);


export default class Carousel extends Component {
	constructor (props) {
		super(props);

		this.state = {
			isMobile: isMobile(),
			currentIndex: 0
		}

		this.handleResize = this.handleResize.bind(this);
	}

	componentDidMount() {
		window.addEventListener('resize', this.handleResize);
	}

	handleResize(e) {
		let isMobile = false;

		if (window.innerWidth < 1200) {
			isMobile = true;
		}

		if (isMobile !== this.state.isMobile) {
			this.setState({ isMobile: isMobile });
		}
	}

	changeIndex = index => {
		this.setState({ currentIndex: index });
	}

	getRelativeOrder = (idx, currentIndex) => {
		if (currentIndex > slideData.length - 5 && currentIndex < slideData.length) {
			if (idx < 10) {
				idx = idx + slideData.length;
			}
		}

		return idx - currentIndex;
	}

	changeSlide = (idx) => {
		this.slider.slickGoTo(idx);
	}

	render () {
		const settings = this.state.isMobile ? MOBILE_SETTING : WEB_SETTING;
		const contentClass = this.state.isMobile ? 'mobile-carousel-content' : 'carousel-content'

		return (
			<div class={`${this.props.className}`}>
				<div class="inner-width">
					<h3 class="h1-nick">
						Learn from the largest global community of expert tutors.
					</h3>
					<div class="carousel-section">
						{
							!this.state.isMobile
								? (
									<Arrow direction="left" clickFunction={() => this.changeSlide(this.state.currentIndex - 1)} />
									)
								: null
						}	
						<div class={contentClass}>
							<Slider
								ref={slider => (this.slider = slider)}
								{...settings}
								afterChange={this.changeIndex}
							>	
							{
								slideData.map((item, idx) => {
									const itemOrder = this.getRelativeOrder(idx, this.state.currentIndex)
									return (
										<div
											key={idx}
											class={ this.state.isMobile ? 'swipe-item' : `swipe-item item-${itemOrder}`}
										>
											<div class="carousel-item">
												<div class="carousel-item__header">
														<div class="flex-wrap">
																<div class="header-image">
																	<img
																		class="background-img"
																		src={item.image && item.image !== ''? item.image: '/assets/qt-cdn/tutor/no-user.png' }
																	/>
																</div>
													</div>
												</div>
											<div class="tutor-description">
												<div class="header-profile">
																	<div class="header-profile__name">
																		<span>{item.name}</span>
																		<span class="header-profile-jobtitle">{item.price}</span>
																	</div>
																	<div class="flex-wrap">
																	<div class="header-profile__birth">{item.job_title}</div>
																</div>
															</div>
												<div class="star-group">
													{showStar(item.star)}
													<span className="tutor-rating">{item.ratings}</span>
												</div>
											</div>
										</div>
									</div>
									)
								})
							}
							</Slider>
						</div>
						{
							!this.state.isMobile
								? (
									<Arrow direction="right" clickFunction={() => this.changeSlide(this.state.currentIndex + 1)} />
									)
								: null
						}
					</div>
				</div>
			</div>
		)
	}
}