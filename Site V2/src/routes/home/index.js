import { h, Component } from 'preact';
import { Link } from 'preact-router';
import firebase from 'firebase';
import toastr from 'toastr'
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentMeta from 'react-document-meta';
import Carousel from '../../components/carousel/index';
import MobileCarousel from '../../components/carousel/new-index';
import { isMobile, setPageView } from '../../assets/js/utils';

const rightSideImage = require("../../assets/icons/right@1x.svg");

const academicsImage = require("../../assets/qt-cdn/community/Academics@3x.png");
const artsImage = require("../../assets/qt-cdn/community/The_Arts@3x.png");
const techImage = require("../../assets/qt-cdn/community/Tech@3x.png");
const lifestyleImage = require("../../assets/qt-cdn/community/Lifestyle@3x.png");
const autoImage = require("../../assets/qt-cdn/community/Auto@3x.png");
const remedialImage = require("../../assets/qt-cdn/community/Remedial@3x.png");
const tradesImage = require("../../assets/qt-cdn/community/Trades@3x.png");
const healthImage = require("../../assets/qt-cdn/community/Health@3x.png");
const businessImage = require("../../assets/qt-cdn/community/Business@3x.png");
const outdoorsImage = require("../../assets/qt-cdn/community/Outdoors@3x.png");
const sportImage = require("../../assets/qt-cdn/community/Sport@3x.png");
const languageImage = require("../../assets/qt-cdn/community/Language@3x.png");

const academicsTitle = 'Academics';
const artsTitle = 'The Arts';
const techTitle = 'Technology';
const lifestyleTitle = 'Lifestyle';
const autoTitle = 'Auto';
const remedialTitle = 'Remedial';
const tradesTitle = 'Trades';
const healthTitle = 'Health';
const businessTitle = 'Business';
const outdoorsTitle = 'Outdoors';
const sportTitle = 'Sports & Games';
const languageTitle = 'Language';

let scrollCount = 0;
const WIDTH_TO_CHECK = 1200;

const META = {
  title: 'QuickTutor - Learn Anything. Teach Anyone.',
  description: "Learn anything with the tap of a button, online or in-person. Or earn money teaching the things you're good at."
}


export default class Home extends Component {
  constructor(props) {
    super(props)

    this.state = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      showText: false,
      learnerHoverState: false,
      tutorHoverState: false,
      isMobile: isMobile(),
      is1024width: false
    };

    if (window.innerWidth < 1025) {
			this.setState({ is1024width: true });
		}

    this.handleResize = this.handleResize.bind(this);
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    window.addEventListener('scroll', this.handleScroll);
    setPageView('/');
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll(event) {
    const menu = document.getElementById('menu')
    const picture = document.getElementById('first-screen')


    if (window.pageYOffset > 10) {
      // scrolled more than first screen
      menu.classList.add('white')
    } else {
      menu.classList.remove('white')
    }
  }

  changeEmail = (e) => {
    this.setState({ email: e.target.value });
  }

  onChangePhone = e => {
    const r = /^\+?[\d-]*$/
    if (r.test(e.target.value)) {
      this.setState({ phone: e.target.value })
    }
    this.setState()
  }

  keyPress = e => {
    if (e.keyCode === 13) {
      this.send();
    }
  }


  send = () => {
    const r = /^[0-9a-z-\.]+\@[0-9a-z-]{2,}\.[a-z]{2,4}$/i
    const { name, email, phone, subject } = this.state
    const phoneReg = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im

    if (!phoneReg.test(email)) {
      return toastr.error('Phone incorrect')
    } else {
      firebase.database().ref('phoneListForGetApp').push({ email }).then(() => {
        this.setState({ showText: true })
        toastr.success('Thanks for signing up!')
      })
    }
  }


  scrollDown = () => {
    scrollCount += 25;
    if (window.pageYOffset < document.getElementById('change').clientHeight){
      window.scrollTo(0,scrollCount);
      window.requestAnimationFrame(() => {
        this.scrollDown();
      });
    }
  };

  onClickDown = () => {
    window.requestAnimationFrame(() => {
      scrollCount = window.pageYOffset;
      this.scrollDown()
    });
  }

  onClickJoin = () => {
    window.requestAnimationFrame(() => {
      scrollCount = window.pageYOffset;
      this.scrollDown()
    });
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

    if (window.innerWidth < 1025) {
			this.setState({ is1024width: true });
    }
    else this.setState({ is1024width: false });
	}

  render(props, {name, email, phone, subject, showText}) {
    return (
      <div>
        <Header />
        <div class="body-nick everything">
          <DocumentMeta {...META} />
          <div class="section-nick intro-banner body-content">
            <div class="intro-section-nick background-pattern-nick">
              <div class="home-applist-wrapper">
                <a href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" class="download-app" target="_blank">
                  <img class="appstore-button-nick" src="/assets/icons/Download@1x.svg" />
                </a>
                <a href="/android" class="download-app" target="_blank">
                  <img class="appstore-button-nick" src="/assets/icons/google-play-badge.svg" />
                </a>
              </div>
              

            </div>
            <div class="intro-description">
              <div class="intro-description__item">
                <div class="intro-nick">
                  <h2>Learn Anything</h2>
                  <Link 
                    href="/learn" 
                    class="active-link"
                  >
                    <span>Learn
                      <img src={'/assets/icons/right@1x.svg'} />
                    </span>
                  </Link>
                </div>
              </div>
              <div class="intro-description__item">
                <div class="intro-nick">
                  <h2>Teach Anyone</h2>
                  <Link 
                    href="/tutor"
                    class="active-link"
                  >
                    <span>Teach
                      <img src={'/assets/icons/right@1x.svg'} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div class="section-nick learner-section-nick">
            <div class="flex-nick content-center" id="how-it-works">
              {/* <h1 class="h1-nick">Overview</h1> */}

              <div class="section-item">
                <div class="example-div-nick">
                  <div class="example-div-item">
                    <img class="example-img-nick" src={ '../../../assets/icons/you-in-control.svg' }></img>
                    <h2 class="example-header-nick h2-nick">Learn instantly</h2>
                    <p class="grey-text-nick">Get a tutor with the tap of a button. Connect, message, and schedule sessions. Payments are simple and easy.</p>
                  </div>
                </div>
              </div>
              <div class="section-item">
                <div class="example-div-nick">
                  <div class="example-div-item">
                    <img class="example-img-nick" src={ '../../../assets/icons/online-person.svg' }></img>
                    <h2 class="example-header-nick h2-nick">Anything, anytime</h2>
                    <p class="grey-text-nick">Learn or teach anything, at anytime — in person or online with the tap of a button.</p>
                  </div>
                </div>
              </div>
              <div class="section-item">
                <div class="example-div-nick">
                  <div class="example-div-item">
                    <img class="example-img-nick" src={ '../../../assets/icons/a-tutor-fit.svg' }></img>
                    <h2 class="example-header-nick h2-nick">Anyone can teach</h2>
                    <p class="grey-text-nick">Tutors set their own prices, work on their own schedule, and are provided tools to earn more money. Anyone can tutor.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* {
            (this.state.isMobile || window.outerWidth < WIDTH_TO_CHECK)
              ? (<MobileCarousel className="section-nick carousel-part main-background-color" isMobile={this.state.isMobile} />)
              : <Carousel className="section-nick carousel-part main-background-color" />
          } */}
          
          {/*---------------------------- proud of tutor------------------------------------*/}

          <div class="section-nick intro-community white-section-nick">
            <div class="hero-section" id="hero-section-before">
              <h1 class="h1-nick">Infinite Possibilities</h1>
              <h2 class="h2-nick add-subheader-here"></h2>
            </div>
            <div class="image-panel">
              <div class="image-group-wrapper big-screen">
                <div class="image-group">
                  <div class="image-item">
                    <a href="/categories/arts">
                      <img src={artsImage} class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/stack.svg" />
                        </div>
                        <span>{ artsTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/technology">
                      <img src={ techImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/tv.svg" />
                        </div>
                        <span>{ techTitle }</span>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="image-group">
                  <div class="image-item">
                    <a href="/categories/auto">
                      <img src={ autoImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/car.svg" />
                        </div>
                        <span>{ autoTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/remedial">
                      <img src={ remedialImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/remedial.svg" />
                        </div>
                        <span>{ remedialTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/academics">
                      <img src={ academicsImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/academics.svg" />
                        </div>
                        <span>{ academicsTitle }</span>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="image-group">
                  <div class="image-item">
                    <a href="/categories/trades">
                      <img src={ tradesImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/auto.png" />
                        </div>
                        <span>{ tradesTitle }</span>
                      </div>
                    </a>
                  </div>
                  <a href="/learn" class="image-item double-image" style={this.state.is1024width ? 'display:none' : 'display:flex'}>
                    <div class="double-image-title">Learn</div>
                    <div class="right-button-wrapper">
                      <span class="right-button">
                        <img style="transform: rotate(180deg);" src={rightSideImage} />
                      </span>
                    </div>
                  </a>
                  <a href="/tutor" class="image-item double-image" style={this.state.is1024width ? 'display:flex' : 'display:none'}>
                      <div class="double-image-title right">Teach</div>
                      <div class="left-button-wrapper"  >
                        <span class="right-button">
                          <img src={rightSideImage} />
                        </span>
                      </div>
                  </a>
                </div>
              </div>
              <div class="image-group-wrapper big-screen">
                <div class="image-group">
                  <a href="/learn" class="image-item double-image" style={this.state.is1024width ? 'display:flex' : 'display:none'}>
                    <div class="double-image-title">Learn</div>
                    <div class="right-button-wrapper">
                      <span class="right-button">
                        <img style="transform: rotate(180deg);" src={rightSideImage} />
                      </span>
                    </div>
                  </a>
                  <a href="/tutor" class="image-item double-image" style={this.state.is1024width ? 'display:none' : 'display:flex'}>
                      <div class="double-image-title right">Teach</div>
                      <div class="left-button-wrapper"  >
                        <span class="right-button">
                          <img src={rightSideImage} />
                        </span>
                      </div>
                  </a>
                  <div class="image-item">
                    <a href="/categories/sportsandgames">
                      <img src={ sportImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/sport.svg" />
                        </div>
                        <span>{ sportTitle }</span>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="image-group">
                  <div class="image-item">
                    <a href="/categories/business">
                      <img src={ businessImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/briefcase.svg" />
                        </div>
                        <span>{ businessTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/outdoors">
                      <img src={ outdoorsImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/compass.svg" />
                        </div>
                        <span>{ outdoorsTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/language">
                      <img src={ languageImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/single-message.svg" />
                        </div>
                        <span>{ languageTitle }</span>
                      </div>
                    </a>
                  </div>
                </div>
                <div class="image-group">
                  <div class="image-item">
                    <a href="/categories/lifestyle">
                      <img src={lifestyleImage} class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/single-user.svg" />
                        </div>
                        <span>{ lifestyleTitle }</span>
                      </div>
                    </a>
                  </div>
                  <div class="image-item">
                    <a href="/categories/healthandwellness">
                      <img src={ healthImage } class="community-image" />
                      <div class="community-name">
                        <div class="community-icon-wrapper">
                          <img class="community-icon" src="/assets/icons/community-icons/heartbeat.svg" />
                        </div>
                        <span>{ healthTitle }</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div class="image-group-wrapper" id="mobile-screen">
                <div class="inner-fullwidth">
                  <div class="community_exec">
                    <div class="community-item">
                      <a href="/categories/arts">
                        <div class="community-logo the-arts"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/stack.svg" />
                          </div>
                          <span>{ artsTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/auto">
                        <div class="community-logo auto"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/car.svg" />
                          </div>
                          <span>{ autoTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/technology">
                        <div class="community-logo tech"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/tv.svg" />
                          </div>
                          <span>{ techTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/remedial">
                        <div class="community-logo remedial"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/remedial.svg" />
                          </div>
                          <span>{ remedialTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/trades">
                        <div class="community-logo trades"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/auto.png" />
                          </div>
                          <span>{ tradesTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/academics">
                        <div class="community-logo academics"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/academics.svg" />
                          </div>
                          <span>{ academicsTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/business">
                        <div class="community-logo business"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/briefcase.svg" />
                          </div>
                          <span>{ businessTitle }</span>
                        </div>
                      </a>
                    </div>
                    <Link href="/tutor" class="double-image">
                      <div class="double-image__text">Teach</div>
                      <span class="double-image__icon">
                        <img src="/assets/icons/right@1x.svg"/>
                      </span>
                    </Link>
                    <Link href="/learn" class="double-image">
                      <div class="double-image__text right">Learn</div>
                      <span class="double-image__icon left">
                        <img style="transform: rotate(180deg);" src="/assets/icons/right@1x.svg" />
                      </span>
                    </Link>
                    <div class="community-item">
                      <a href="/categories/lifestyle">
                        <div class="community-logo lifestyle"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/single-user.svg" />
                          </div>
                          <span>{ lifestyleTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/outdoors">
                        <div class="community-logo outdoors"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/compass.svg" />
                          </div>
                          <span>{ outdoorsTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/healthandwellness">
                        <div class="community-logo health"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/heartbeat.svg" />
                          </div>
                          <span>{ healthTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/language">
                        <div class="community-logo language"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/single-message.svg" />
                          </div>
                          <span>{ languageTitle }</span>
                        </div>
                      </a>
                    </div>
                    <div class="community-item">
                      <a href="/categories/sportsandgames">
                        <div class="community-logo sport"></div>
                        <div class="community-item__name">
                          <div class="community-icon-wrapper">
                            <img class="community-icon" src="/assets/icons/community-icons/sport.svg" />
                          </div>
                          <span>{ sportTitle }</span>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="gradient-border"></div>
            {/* you are in a good company section */}
            <div class="section-nick learner-section-nick good-company">
              <div class="company-section">
                <div class="company-section__item">
                  <div class="company-logo">
                    <img src="/assets/icons/FAQ.png"></img>
                  </div>
                  <div class="company-title">Frequently asked questions</div>
                  <div class="company-desc">
                    Support is just a tap away. We can also answer any questions you might have in our FAQ section.
                  </div>
                  <div class="company-link">
                    <a href="/faq">Get help <img src="/assets/icons/right-purple@1x.svg" /></a>
                  </div>
                </div>
                <div class="company-section__item">
                  <div class="company-logo">
                    <img src="/assets/icons/Why_QT.png"></img>
                  </div>
                  <div class="company-title">Why QuickTutor?</div>
                  <div class="company-desc">
                    Turn your knowledge into dollars & become your own boss today.
                  </div>
                  <div class="company-link">
                    <a href="/why-qt">Learn more <img src="/assets/icons/right-purple@1x.svg" /></a>
                  </div>
                </div>
              </div>
            </div>

            {/* <div class="section-nick learner-section-nick good-company get-app-section">
              <div class="company-section">
                <div class="app-section-logo">
                  <div class="get-phone-logo hidden--mobile">
                    <img src="/assets/icons/simplicity.svg"></img>
                  </div>
                  <div class="get-phone-logo hidden--desktop">
                    <img src="/assets/qt-cdn/how-it-work/build_profile.png"></img>
                  </div>
                </div>
                <div class="app-section-phone">
                  <div class="signup-email-section">
                    <div class="inner-box">
                      <div class="signup-wrapper">
                        <div class="tag-name">
                          <div>Get The App</div>
                        </div>
                        <div class="tag-description">Download the app to get started.</div>
                        <div class="signup-email-box">
                          <div class="signup-email-content">
                            <div class="custom-singup-input">
                              <div class="signup-label">Your phone number</div>
                              <input 
                                type="text" 
                                class="signup-input" 
                                onChange={this.changeEmail}
                                onKeyDown={this.keyPress}
                                placeholder="(123) 456-7890" />
                            </div>
                            <div class="subscribe-btn-wrapper">
                              <div class="subscribe-btn" onClick={this.send}>Text Me The App</div>
                            </div>
                          </div>
                        </div>
                        <div class="tag-extra">We'll only text you once!</div>
                        <div class="subscribe-btn-wrapper mobile">
                          <div class="subscribe-btn" onClick={this.send}>Text Me The App</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>



          {/* <div class="email-wrapper">
            <div class="email-section-content">
              <div class="email-title">
                Stay up to date with <br class="break-tag" />
                everything going on!
              </div>
              <div class="signup-email-section">
                <div class="inner-box">
                  <div class="signup-wrapper">
                    <div class="signup-email-box">
                      <div class="signup-email-content">
                        <div class="custom-singup-input">
                          <div class="signup-label">Your email</div>
                          <input 
                            type="text" 
                            class="signup-input" 
                            onChange={this.changeEmail}
                            onKeyDown={this.keyPress}
                            placeholder="example@gmail.com" />
                        </div>
                        <div class="subscribe-btn-wrapper">
                          <div class="subscribe-btn" onClick={this.send}>Subscribe</div>
                        </div>
                      </div>
                    </div>
                    <div class="subscribe-btn-wrapper mobile">
                      <div class="subscribe-btn" onClick={this.send}>Subscribe</div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="email-extra">
                Sign up for our email list to receive promotional content including information on new platform feature and version releases, promotional events, limited time offers and other goodies!
                By entering your email, you are also agreeing to QuickTutor's <a href="/legal/terms-of-service" target="_blank" class="purple-text underline">Service Terms of Use</a>, <a href="/legal/privacy-policy" target="_blank" class="purple-text underline">Privacy Policy</a>, <a href="/legal/tutor-payment-policy" target="_blank" class="purple-text underline">Payments Terms of Service</a>, and <a href="/community/support" target="_blank" class="purple-text underline">Non-Discrimination Policy</a>.
              </div>
            </div>
          </div> */}
          <Footer />
        </div>
      </div>
    );
  }
}
