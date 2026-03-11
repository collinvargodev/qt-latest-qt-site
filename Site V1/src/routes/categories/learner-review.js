import { h, Component } from 'preact';
import SwipeableViews from 'react-swipeable-views';
import { virtualize } from "react-swipeable-views-utils";
import { mod } from "react-swipeable-views-core";

const VirtualizeSwipeableViews = virtualize(SwipeableViews);

const imgUrls = [
	"/assets/icons/1.png", 
	"/assets/icons/2.png",
	"/assets/icons/3.png",
	"/assets/icons/4.png"
];

const slideData = [
	{
		image: '/assets/qt-cdn/best-tutors/Jessica_D.png',
		name: 'Jessica D.',
		job_title: 'Dog Training Tutor',
		date: 'Listening',
		point: 4.5,
		description: 'I love QuickTutor because not only can I connect with people who need my expertise with their pets, but I am able to switch over to the learner app and find my niece and nephew tutors whenever they are struggling in school. The platform is very helpful!',
	},
	{
		image: '/assets/qt-cdn/best-tutors/Jaida_H.png',
		name: 'Jaida H.',
		job_title: 'Algebra Tutor',
		date: 'Listening',
		point: 4.7,
		description: 'QuickTutor has been my life saver! It’s made my pursuit for learning easier, and keeps extra cash coming into my bank account! It’s a great way for me to connect with other people of my profession and it’s especially helpful when I need help on homework late at night!',
	},
	{
		image: '/assets/qt-cdn/best-tutors/Aliyah_P.png',
		name: 'Aliyah P.',
		job_title: 'Biology Tutor',
		date: 'Listening',
		point: 4.5,
		description: 'I had never tutored before and QuickTutor gave me all the tools I needed to become a successful biology tutor. It is a blessing to be able to use my degree to help others further their understanding of biology and earn extra money for myself.',
	},
	// {
	// 	image: '/assets/qt-cdn/best-tutors/Marissa_H.png',
	// 	name: 'Marissa H.',
	// 	job_title: 'CA Tourist Tutor',
	// },
	{
		image: '/assets/qt-cdn/best-tutors/Ariana_R.png',
		name: 'Ariana R.',
		job_title: 'Makeup tutor',
		date: 'Listening',
		point: 4.5,
		description: 'Having an outlet for my greatest passion has brought a new light to my life. Yes, QuickTutor helps pay the bills — but connecting with a few new people every week and sharing my passion with them is my favorite new hobby! There’s nothing better than chatting about and teaching people how to do their makeup.',
	},
	{
		image: '/assets/qt-cdn/best-tutors/Amelia_P.png',
		name: 'Amelia P.',
		job_title: 'Fashion Tutor',
		date: 'Listening',
		point: 4.5,
		description: 'Fashion is something that has always intrigued me. When I first downloaded QuickTutor I was only dabbling with fashion, I connected with an incredible tutor named Kristine who I spent dozens of hours with over video call. Her advice, input and friendship has changed my life. After a few months with Kristine, I decided to become a tutor and I’ve made a few hundred dollars already!',
	},
	{
		image: '/assets/qt-cdn/best-tutors/Bobby_K.png',
		name: 'Robby K.',
		job_title: 'Artist & Lacrosse Player',
		date: 'Listening',
		point: 4.5,
		description: 'Without QuickTutor I would have failed my chemistry final for sure. All it took was one search and I found a chemistry tutor who also went to State. I asked him if he wanted to meet up at the library to help me out and he agreed. I had my dad send me some money and it was all she wrote. Louis helped me pass my final exam with flying colors.',
	},
	{
		image: '/assets/qt-cdn/best-tutors/David_R.png',
		name: 'David R.',
		job_title: 'Model & Photographer',
		date: 'Jan 2019',
		description: 'A platform where I can share my knowledge and also get paid to teach others the things I am good at feels too good to be true at Times. I love connecting with new people and chatting on this app! Every day is a new experience and I can’t wait to see what the future holds for the platform',
	},
	{
		image: '/assets/qt-cdn/best-tutors/Marcus_B.png',
		name: 'Max B.',
		job_title: 'Programming Tutor',
		date: 'Jan 2019',
		point: 4.5,
		description: 'Being able to share the programming skills I’ve acquired throughout the years is an incredible thing. For me, there are very few things more enjoyable than seeing a young student’s eyes light up when they complete their first interface design.',
	}
];

const displayData = Object.assign([], slideData);
displayData.push({
	image: '/assets/qt-cdn/best-tutors/Jessica_D.png',
	name: 'Jessica D.',
	job_title: 'Dog Trainer Tutor',
	date: 'Oct 2018',
	point: 4.8,
	description: 'I love QuickTutor because not only can I connect with people who need my experDse with their pets, but I am able to switch over to the learner app and find my niece and nephew tutors whenever they are struggling in school. The plaEorm is very helpful!',
});

const styles = {
  slide: {
    width: '50%'
  },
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
			<img src="/assets/icons/arrow-down-white.svg" />
		</div>
	</div>
);


export default class Carousel extends Component {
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
		const {slideData} = this.props;
		let lastIndex = slideData.length - 1;
		if (type) {
			lastIndex = slideData.length / 2 - 1;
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
		const {slideData} = this.props;
		let lastIndex = slideData.length - 1;
		if (type) {
			lastIndex = slideData.length / 2 - 1;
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

    handleSwipe(index) {
    	this.setState({ currentImageIndex: index, doubleImageIndex: index / 2 });
    }

    handleDoubleSwipe(index, lastIndex) {
    	if (index > 3) {
    		index = 0;
    	}

    	if (index < 1 && lastIndex == index) {
    		index = 4;
    	}
    	this.setState({ doubleImageIndex: index, currentImageIndex: index * 2 });
    }

    changeIndex(index, type) {
    }
	
	render () {
		const self = this;
		let isMobileView = false;
		if (window.innerWidth < 1024) {
			isMobileView = true;
		}

		return (
			<div class={`${this.props.className}`}>
				<div class="inner-fullwidth">
					<div class="carousel-section">
						<ImageSlide self={self} window={window} />
					</div>
				</div>
			</div>
		);
	}
}

const ImageSlide = ({ url, self, window }) => {
	const _this = self;
	const {slideData} = self.props;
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

	for (let i = 0; i< slideData.length / 2; i += 1) {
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


	if (window.innerWidth < 1024) {
		return (
			<div class="mobile-carousel-content">
				<div class="content-item__title mobile">Learner Reviews</div>
				<SwipeableViews
					enableMouseEvents
					asEvent={true}
					index={self.state.currentImageIndex}
					slideCount={8}
					onChangeIndex={self.handleSwipe}
				>
		        {
		        	slideData.map((item, idx) => {
		        		
	        			return (
		        			<div class={idx === currentImageIndex ? "swipe-item" : "swipe-item"} key={idx}>
	    				    	<div class="carousel-item">
	    					    	<div class="carousel-item__header">
	    						        <div class="flex-wrap">
														<div class="header-image">
															<img class="background-img" src={item.image} />
														</div>
														<div class="header-profile">
																<div class="header-profile__name">
																	<span>{item.name}</span>
																	<div class="star-group">
																		<img src="/assets/icons/star.svg" />
																		<img src="/assets/icons/star.svg" />
																		<img src="/assets/icons/star.svg" />
																		<img src="/assets/icons/star.svg" />
																		<img src="/assets/icons/star.svg" />
																	</div>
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
	    						</div>
	    					</div>
	        			)
		        		
		        	})
				}
				</SwipeableViews>
				<ul class={'carouselDots'}>
					{ carouselData }
				</ul>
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
					slideCount={3}
					onChangeIndex={self.handleDoubleSwipe}
				>
		        {
		        	slideData.map((item, idx) => {
		        		
	        			return (
		        			<div class={idx === currentImageIndex ? "swipe-item" : "swipe-item"} key={idx}>
	    				    	<div class="carousel-item">
	    					    	<div class="carousel-item__header">
	    						        <div class="flex-wrap">
	    						            <div class="header-image">
	    						            	<img class="background-img" src={item.image} />
	    						            </div>
	    						            <div class="header-profile">
	    					                	<div class="header-profile__name">
	    					                		<span>{item.name}</span>
																		<div class="star-group">
																			<img src="/assets/icons/star.svg" />
																			<img src="/assets/icons/star.svg" />
																			<img src="/assets/icons/star.svg" />
																			<img src="/assets/icons/star.svg" />
																			<img src="/assets/icons/star.svg" />
																		</div>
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
	    						</div>
	    					</div>
	        			)
		        		
		        	})
				}
				</SwipeableViews>
				<ul class={'carouselDots'}>
					{ carouselDoubleData }
				</ul>
			</div>
		)
	}
}
