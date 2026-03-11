import { h, Component } from 'preact';
import SwipeableViews from 'react-swipeable-views';
import { virtualize } from "react-swipeable-views-utils";
import { mod } from "react-swipeable-views-core";
import slideData from './tutors';

const VirtualizeSwipeableViews = virtualize(SwipeableViews);
const ITEMS_PER_SLIDE = 5;
const imgUrls = [
	"/assets/icons/1.png", 
	"/assets/icons/2.png",
	"/assets/icons/3.png",
	"/assets/icons/4.png"
];

const styles = {
  slide: {
    width: '20%'
  },
  mobileSlide: {
  	width: '50%'
  }
}


const displayData = Object.assign([], slideData);
displayData.push({
	image: '/assets/qt-cdn/best-tutors/Jessica_D.png',
	name: 'Jessica D.',
	job_title: 'Dog Trainer Tutor',
	date: 'Oct 2018',
	description: 'I love QuickTutor because not only can I connect with people who need my experDse with their pets, but I am able to switch over to the learner app and find my niece and nephew tutors whenever they are struggling in school. The plaEorm is very helpful!',
});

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



function slideRenderer(params) {
  const { index, key } = params;
  const item = slideData[mod(index, 8)];

  return (
	<div class="swipe-item" key={index}>
    	<div class="carousel-item">
	    	<div class="carousel-item__header">
		        <div class="flex-wrap">
		            <div class="header-image">
		            	<img class="background-img" src={item.image} />
		            </div>
		            <div class="header-profile">
	                	<div class="header-profile__name">
	                		<span>{item.name}</span>
	                		<span class="header-profile-seperator">|</span>
	                		<span class="header-profile-jobtitle">{item.job_title}</span>
	                	</div>
	                	<div class="flex-wrap">
	                		<div class="header-profile__birth">{item.date}</div>
	                	</div>
		            </div>
			    </div>
	    	</div>
			<div class="tutor-description">
				{item.description}
			</div>
			<div class="star-group">
		    	<img src="/assets/icons/star.svg" />
		    	<img src="/assets/icons/star.svg" />
		    	<img src="/assets/icons/star.svg" />
		    	<img src="/assets/icons/star.svg" />
		    	<img src="/assets/icons/star.svg" />
		    </div>
		</div>
	</div>
  );
}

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
			currentImageIndex: 0,
			doubleImageIndex: 0,
			isMobileView: this.props.isMobile,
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
		let i = lastIndex+1;
		if (lastIndex > index) {
			i = lastIndex - 1;
		}
		if (Math.ceil(slideData.length / 2) <= i) {
			i = 0;
		}
		
		if (index < 0 ) {
			i = Math.ceil(slideData.length / 2);
		}
		
		this.setState({ currentImageIndex: i });
	}

	handleDoubleSwipe(index, lastIndex) {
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
		let isMobileView = this.state.isMobileView;

		return (
			<div class={`${this.props.className}`}>
				<div class="inner-fullwidth">
					{
						!isMobileView 
							? (
								<h3 class="h1-nick">
									Learn from the largest global community of expert tutors.
								</h3>
							  ) 
							: null
					}
					
					<div class="carousel-section">
						{
							!isMobileView
								? (
									<Arrow direction={ this.state.isFirst ? 'left first': 'left'} clickFunction={this.previousSlide} />
								  )
								: null
						}
						<ImageSlide self={self} window={window} />
						{
							!isMobileView
								? (
									<Arrow direction={ this.state.isLast ? 'right last' : 'right'} clickFunction={this.nextSlide} />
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
	const currentImageIndex = self.state.currentImageIndex;

	const carouselData = [];
	const carouselDoubleData = [];
	for (let i = 0; i< slideData.length / 2; i += 1) {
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

	if (self.state.isMobileView) {
		return (
			<div class="mobile-carousel-content">
				<h3 class="h1-nick">
					Learn from the largest global community of expert tutors.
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
				</SwipeableViews>
			</div>
		)
	} else {
		return (
			<div class="carousel-content">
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
	    				    	<div class={`carousel-item`}>
											<div class="carousel-item-content">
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
								</div>
	        			)
		        		
		        	})
				}
				</SwipeableViews>
				{/*
					<ul class={`carouselDots`}>
						{ carouselDoubleData }
					</ul>
				*/}
			</div>
		)
	}
}
