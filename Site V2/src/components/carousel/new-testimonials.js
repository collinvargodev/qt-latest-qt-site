import { h, Component } from 'preact';
import Slider from "react-slick";
import { isMobile } from '../../assets/js/utils';
import SwipeableViews from 'react-swipeable-views';

const WIDTH_TO_CHECK = 1200; // variable to check mobile view
const ITEMS_PER_SLIDE = 2;

const styles = {
  slide: {
    width: '40%'
  },
  mobileSlide: {
  	width: '100%'
  }
}

const generateRandom = () => {
	return Math.random().toString().substring(2, 10);
}

const WEB_SETTING = {
	dots: false,
	infinite: false,
	arrows: false,
	className: 'slider variable-width',
	speed: 600,
	slidesToShow: 2.5,
	slidesToScroll: 1,
	variableWidth: true,
	swipe: false
};

const MOBILE_SETTING = {
	dots: false,
	infinite: true,
	arrows: false,
	speed: 300,
	slidesToShow: 1,
	slidesToScroll: 1
};

const Arrow = ({ direction, clickFunction, glyph }) => (
	<div 
		class={ `testimonial-arrow ${direction}` } 
		onClick={ clickFunction }>
		<div class="testimonial-arrow__btn">
			<img src="/assets/icons/arrow-down-purple.svg" />
		</div>
	</div>
);



export default class Carousel extends Component {
	constructor (props) {
		super(props);

		this.state = {
			isMobile: isMobile(),
			currentIndex: 0,
			isFirst: true,
			isLast: false,
			slideData: this.props.slideData,
			slideDataDesktop: this.props.slideData
		}

		this.handleResize = this.handleResize.bind(this);
		this.nextSlide = this.nextSlide.bind(this);
		this.previousSlide = this.previousSlide.bind(this);
		this.handleSwipe = this.handleSwipe.bind(this);
		this.handleDoubleSwipe = this.handleDoubleSwipe.bind(this);
	}

	componentDidMount() {
		window.addEventListener('resize', this.handleResize);
	}

	handleResize(e) {
		let isMobile = false;

		if (window.outerWidth < WIDTH_TO_CHECK) {
			isMobile = true;
		}

		if (isMobile !== this.state.isMobile) {
			this.setState({ isMobile: isMobile });
		}
	}

	beforeChange = (oldIndex, newIndex) => {
		if (newIndex == 0) {
			$("#carousel-sec").removeClass("slick--hidden");
		} else {
			$("#carousel-sec").addClass("slick--hidden");
		}

		this.changeSlide(newIndex);
	}

	afterChange = index => {
		this.setState({ currentIndex: index });
	}

	changeSlide = (idx) => {
		if (!this.state.isMobile) {
			let param = { 
				isFirst: this.state.isFirst, 
				isLast: this.state.isLast
			};

			if (window.outerWidth > 1550) {
				if (idx >= this.props.slideData.length - 3) {
					param.isLast = true;
				} else {
					param.isLast = false;
				}
			} else {
				if (idx >= this.props.slideData.length - 2) {
					param.isLast = true;
				} else {
					param.isLast = false;
				}
			}

			

			if (idx <= 0) {
				param.isFirst = true;
			} else {
				param.isFirst = false;
			}

			this.setState(param);
		}
	}

	slickNext = () => {
		if (!this.state.isLast) this.slider.slickNext();
	}

	slickPrev = () => {
		if (!this.state.isFirst) this.slider.slickPrev()
	}

	previousSlide (type=null) {
		const slideData = this.state.slideDataDesktop;
		let lastIndex = slideData.length / 2 - 1;
		if (type) {
			lastIndex = slideData.length / ITEMS_PER_SLIDE - 1;
		}
		const currentIndex = this.state.doubleImageIndex;
		const shouldResetIndex = currentIndex === 0;
		const index =  shouldResetIndex ? lastIndex : currentIndex - 1;
		const isFirst = shouldResetIndex ? true : false;
		
		this.setState({
			doubleImageIndex: index,
		});
	}
	
	nextSlide (type=null) {
		const slideData = this.state.slideDataDesktop;
		let lastIndex = slideData.length / 2 - 1;
		if (type) {
			lastIndex = slideData.length / ITEMS_PER_SLIDE - 1;
		}
		const currentIndex = this.state.doubleImageIndex;
		const shouldResetIndex = (currentIndex >= lastIndex);
		const index =  shouldResetIndex ? 0 : currentIndex + 1;
		const isLast = shouldResetIndex ? true : false;

		this.setState({
			doubleImageIndex: index,
		});
	}

	onSwiped(direction) {
		const change = direction === 'RIGHT' ? 'RIGHT' : 'LEFT';
		if (change === 'RIGHT') {
			this.previousSlide();
		} else {
			this.nextSlide();
		}
	}

	handleSwipe(index, lastIndex) {
		const slideData = this.state.slideDataDesktop;
		let i = lastIndex+1;
		if (lastIndex > index) {
			i = lastIndex - 1;
		}
		if (slideData.length <= i) {
			i = 0;
		}
		
		if (index < 0 ) {
			i = slideData.length;
		}
		
		this.setState({ currentIndex: i });
	}

	handleDoubleSwipe(index, lastIndex) {
		const slideData = this.state.slideDataDesktop;
		let i = lastIndex+1;
		if (lastIndex > index) {
			i = lastIndex - 1;
		}
		if (Math.ceil(slideData.length / ITEMS_PER_SLIDE) <= i) {
			i = 0;
		}

		if (lastIndex < 0 ) {
			i = Math.ceil(slideData.length / ITEMS_PER_SLIDE);
		}

		this.setState({ doubleImageIndex: i });
	}

	render () {
		const self = this;
		const settings = this.state.isMobile ? MOBILE_SETTING : WEB_SETTING;
		let slideData = this.props.slideData;

		if (this.state.isMobile || window.outerWidth < WIDTH_TO_CHECK) {
			return (
				<div class="carousel-section mobile-carousel-content testimonial-content">
					<SwipeableViews
						enableMouseEvents
						slideStyle={styles.mobileSlide}
						asEvent={true}
						index={self.state.currentIndex}
						slideCount={slideData.length / 2}
						onChangeIndex={self.handleSwipe}>
						{
							slideData.map((item, idx) => {
								
								return (
									<div class={idx === this.state.currentIndex ? "swipe-item" : "swipe-item"} key={idx}>
												<div class="testimonial">
													<div>
														<div class="speech-bubble">{`"${item.message}"`}</div>
													</div>
													<div class="testimonial-profile">
														<div class="flex-wrap">
															<img class="testimonial-profile__avatar" src={item.image} />
															<div class="testimonial-profile__content">
																<div class="profile-name">
																	<span>{item.name}</span>
																</div>
																<div class="flex-wrap">
																	<div class="profile-title">{item.location}</div>
																</div>
															</div>
												</div>
													</div>
												</div>	
										</div>
								)
								
							})
							}
				</SwipeableViews>
			</div>
		)
	} else {

		return (
			<div class="overflow-hidden">
				<div class="carousel-part padding-0" id="carousel-sec">
				<div class="carousel-content testimonial-content">
					<Slider
						ref={slider => (this.slider = slider)}
						{...settings}
						beforeChange={this.beforeChange}
						afterChange={this.afterChange}
					>
							{
								slideData.map((item, idx) => {
									return (
										<div class="swipe-item" key={idx}>
											<div class="testimonial">
												<div>
													<div class="speech-bubble">{`"${item.message}"`}</div>
												</div>
												<div class="testimonial-profile">
													<div class="flex-wrap">
														<img class="testimonial-profile__avatar" src={item.image} />
														<div class="testimonial-profile__content">
															<div class="profile-name">
																<span>{item.name}</span>
															</div>
															<div class="flex-wrap">
																<div class="profile-title">{item.location}</div>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									)									
								})
							}
						</Slider>
					</div>
					
				</div>
				<div class="carousel-section padding-0 carousel-sec">
					<div class="arrow-section">
						<Arrow direction={ this.state.isFirst ? 'left first': 'left'} clickFunction={() => this.slickPrev()} />
						<Arrow direction={ this.state.isLast ? 'right last' : 'right'} clickFunction={() => this.slickNext()} />
					</div>
				</div>
			</div>
		)
	}
}
}