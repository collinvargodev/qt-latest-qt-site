import { h, Component } from 'preact';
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

const showStar = (rating) => {
	const starCounts = Math.floor(rating / 1);
	const decimal = rating % 1;

	let starElements = [];
	for (let i = 0; i < ITEMS_PER_SLIDE; i += 1) {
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

const Arrow = ({ direction, clickFunction, glyph }) => (
	<div 
		class={ `testimonial-arrow ${direction}` } 
		onClick={ clickFunction }>
		<div class="testimonial-arrow__btn">
			<img src="/assets/icons/arrow-down-purple.svg" />
		</div>
	</div>
);


export default class Testimonials extends Component {
	constructor (props) {
		super(props);
		
		this.state = {
			currentImageIndex: 0,
			doubleImageIndex: 0,
			isMobileView: false,
			isFirst: false,
			isLast: false,
		};
		
		this.nextSlide = this.nextSlide.bind(this);
		this.previousSlide = this.previousSlide.bind(this);
		this._onResize = this._onResize.bind(this);
		this.handleSwipe = this.handleSwipe.bind(this);
		this.handleDoubleSwipe = this.handleDoubleSwipe.bind(this);


		let reactSwipeEl;
	}

	componentDidMount() {
		window.addEventListener('resize', this._onResize);
	}

	_onResize() {
		if (window.innerWidth < 1024) {
			if (this.state.isMobileView === false) {
				this.setState({ isMobileView: true });
			}
		} else {
			if (this.state.isMobileView === true) {
				this.setState({ isMobileView: false });
			}
		}
	}

	componentWillUnmount() {
		clearInterval(this.interval);
	}
	
	previousSlide (type=null) {
		const slideData = this.props.slideData;
		let lastIndex = slideData.length / 2 - 1;
		if (type) {
			lastIndex = slideData.length / ITEMS_PER_SLIDE - 1;
		}
		const currentImageIndex = this.state.doubleImageIndex;
		const shouldResetIndex = currentImageIndex === 0;
		const index =  shouldResetIndex ? lastIndex : currentImageIndex - 1;
		const isFirst = shouldResetIndex ? true : false;
		
		this.setState({
			doubleImageIndex: index,
		});
	}
	
	nextSlide (type=null) {
		const slideData = this.props.slideData;
		let lastIndex = slideData.length / 2 - 1;
		if (type) {
			lastIndex = slideData.length / ITEMS_PER_SLIDE - 1;
		}
		const currentImageIndex = this.state.doubleImageIndex;
		const shouldResetIndex = (currentImageIndex >= lastIndex);
		const index =  shouldResetIndex ? 0 : currentImageIndex + 1;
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
		const slideData = this.props.slideData;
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
		
		this.setState({ currentImageIndex: i });
	}

	handleDoubleSwipe(index, lastIndex) {
		const slideData = this.props.slideData;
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
		let isMobileView = false;
		if (window.innerWidth < WIDTH_TO_CHECK) {
			isMobileView = true;
		}

		return (
			<div class={`${this.props.className}`}>
				<div class="inner-fullwidth">		
					<div class="carousel-section">
						<ImageSlide self={self} window={window} />
						{
							!isMobileView
								? (
									<div class="arrow-section">
										<Arrow direction={ this.state.isFirst ? 'left first': 'left'} clickFunction={this.previousSlide} />
										<Arrow direction={ this.state.isLast ? 'right last' : 'right'} clickFunction={this.nextSlide} />
									</div>
								  )
								: null
						}
					</div>
				</div>
			</div>
		);
	}
}

const ImageSlide = ({ url, self, window }) => {
	const _this = self;
	const slideData = self.props.slideData;
	const currentImageIndex = self.state.currentImageIndex;

	const carouselData = [];
	const carouselDoubleData = [];
	for (let i = 0; i< slideData.length; i += 1) {
		if (_this.state.currentImageIndex == i) {
			carouselData.push(
				<li 
					class={`singleDot active`} 
					onClick={() => _this.setState({ currentImageIndex: i })}
					>
				</li>
			)
		} else {
			carouselData.push(
				<li 
					class={`singleDot`}
					onClick={() => _this.setState({ currentImageIndex: i })}
				></li>
			)
		}
	}

	for (let i = 0; i< slideData.length / ITEMS_PER_SLIDE; i += 1) {
		if (_this.state.doubleImageIndex == i) {
			carouselDoubleData.push(
				<li 
					class={`singleDot active`}
					onClick={() => _this.setState({ doubleImageIndex: i })}
					>
				</li>
			)
		} else {
			carouselDoubleData.push(
				<li 
					class={`singleDot`}
					onClick={() => _this.setState({ doubleImageIndex: i })}
				></li>
			)
		}
	}

	if (window.innerWidth < WIDTH_TO_CHECK) {
		return (
			<div class="mobile-carousel-content testimonial-content">
				<h3 class="h1-nick text-center">
					Testimonials
				</h3>
				<SwipeableViews
				enableMouseEvents
				slideStyle={styles.mobileSlide}
				asEvent={true}
				index={self.state.currentImageIndex}
				slideCount={slideData.length / 2}
				onChangeIndex={self.handleSwipe}>
		        {
		        	slideData.map((item, idx) => {
		        		
	        			return (
		        			<div class={idx === currentImageIndex ? "swipe-item" : "swipe-item"} key={idx}>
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
				{/* <ul class={`carouselDots`}>
					{ carouselData }
				</ul> */}
			</div>
		)
	} else {
		return (
			<div class="carousel-content testimonial-content">
				<h3 class="h1-nick text-center">
					Testimonials
				</h3>
		    <SwipeableViews
					enableMouseEvents
					asEvent={true}
					slideStyle={styles.slide}
					index={self.state.doubleImageIndex}
					slideCount={slideData.length / ITEMS_PER_SLIDE}
					onChangeIndex={self.handleDoubleSwipe}
				>
		        {
		        	slideData.map((item, idx) => {
								const itemOrder = idx % 5;
	        			return (
		        			<div class={idx === currentImageIndex ? `swipe-item item-${itemOrder}` : `swipe-item swipe-item item-${itemOrder}`} key={idx}>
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
	}
}
