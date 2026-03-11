import { h, Component } from 'preact';
import { Element } from 'react-scroll'
import Header from '../../components/newHeader'
import Footer from '../../components/footer'
import Testimonials from '../../components/carousel/new-testimonials';
import Accordion from '../../components/accordion';
import {LERANER_TESTIMONIALS} from '../../components/carousel/tutors';
import {isMobile, setPageView} from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';


import style from './learn.css';
import { defaultCipherList } from 'constants';


const arrowIconOpenUrl = '/assets/icons/arrow-down.svg';

const slideData = [
  {
    image: '/assets/qt-cdn/how-it-work/search.png',
    header: 'Search',
    description: 'Search for any subject topic or idea and find a tutor that fits you.',
    class: 'search',
  },
  {
    image: '/assets/qt-cdn/how-it-work/connect.png',
    header: 'Connect',
    description: 'Connect, message, and schedule with just a few taps. You can also send photos, documents, and videos!',
    class: 'connect',
  },
  {
    image: '/assets/qt-cdn/how-it-work/learn.png',
    header: 'Learn',
    description: 'Schedule online or in-person sessions up to thirty days in advance or instantly call an expert!',
    class: 'learn',
  }
]

const HANDBOOK_DATA = [
  {
    title: 'Learning made easy',
    paragraph: 'Learn anything, from anyone, anywhere, at any time. Connect to anyone in your area or all over the world, negotiate a price, and begin learning. You can learn in person or through instant video calling. You can schedule a session as soon as 15 minutes in advance or late as 30 days in advance.',
    icon: '../../assets/icons/Calendar@1x.svg'
  },
  {
    title: 'Thousands of Subjects',
    paragraph: 'QuickTutor has over 9,000 subjects divided into twelve categories with seventy-two subcategories.\
                We offer tutoring in any academic subject, skill, hobby, language, or talent \
                you can think of! From auto and health to tech and remedial education - we aim \
                to educate all of world. We also have a submit queue in which anyone can submit a subject \
                they believe should be available to learn or teach!',
    icon: '../../assets/icons/Flame@1x.svg'
  },
  {
    title: 'Easy profile setup',
    paragraph: [
      {
        subTitle: 'Profile Pictures',
        subParagraph: 'Upload one-to-four pictures of yourself. Note: all user profile pictures are subject to moderation. No nudity.'
      },
      {
        subTitle: 'Biography',
        subParagraph: 'Make sure your bio clearly describes you, what you need, and what you are looking for in a tutor.'
      }
    ],
    icon: '../../assets/icons/Settings@1x.svg',
    isList: true
  }
]

const META = {
  title: 'Learn - QuickTutor',
  description: 'Connect with experts in over 9,000+ different subjects, topics and ideas..'
}

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      active: null,
      tab1: false,
      tab2: false,
      tab3: false
    }
  }

  touchEvent = (evt) => {
    if (evt.target.parentElement.className.indexOf('activeopen') > -1) {
      evt.target.parentElement.classList.remove('activeopen');
      evt.target.parentElement.classList.add('activeclose');
    } else {
      evt.target.parentElement.classList.add('activeopen');
      evt.target.parentElement.classList.remove('activeclose');
    }
  }

  componentDidMount() {
    const self = this;
    jQuery(".accordian-header-line").removeClass('activeopen').addClass('activeclose');
    if (isMobile()) {
      jQuery(".accordian-header-line").on('click', function (evt) {
        self.touchEvent(evt);
      });
    } else {
      jQuery(".accordian-header-line").on('click', function (evt) {
        self.touchEvent(evt);
      });
    }

    setPageView('/learn');
  }

  changeAccordianStatus(e) {
    switch (e) {
      case "1":
        this.setState({ tab1: !this.state.tab1 });
        break;

      case "2":
        this.setState({ tab2: !this.state.tab2 });
        break;

      default:
        this.setState({ tab3: !this.state.tab3 });
        break;
    }
  }

  render() {
    var settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1
    };

    return (
      <div>
        <Header />
        <div class="everything body-nick">
        <DocumentMeta {...META} />
        <div class="body-content">
          <div class="banner-wrapper">
            <div class="flex-nick banner">
              <div class="banner__left">
                <img src="/assets/qt-cdn/backgrounds/learner-badge.png" class="banner-badge" />
              </div>
              <div class={`aboveTheFoldSection learnBackground banner__right`}>
                <h2 class="h2-nick add-subheader-here"></h2>
                <img src="/assets/qt-cdn/backgrounds/learner-badge.png" class="banner-badge mobile" />
              </div>
            </div>
            <div class="banner-text">Learn Anything.</div>
            <div class="banner__footer">
              <div class="appstore-badge">
                <a href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" target="_blank">
                  <img src="/assets/icons/Download@1x.svg" />
                </a>
                <a href="/android" target="_blank">
                  <img src="/assets/icons/google-play-badge.svg" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="section-nick" id="overview">
          <div class="flex-nick learner-section-nick">
            <h1 class="h1-nick">Overview</h1>
            <div class="section-item">
              <div class="example-div-nick">
                <div class="example-div-item">
                  <img class="example-img-nick" src={ '../../../assets/icons/instantly.svg' }></img>
                  <h2 class="example-header-nick h2-nick">Literally anything</h2>
                  <p class="grey-text-nick">Find a tutor for anything. From pottery or chemistry, to travel guidance and physical fitness, our twelve categories sum up life.</p>
                </div>
              </div>
            </div>
            <div class="section-item">
              <div class="example-div-nick">
                <div class="example-div-item">
                  <img class="example-img-nick" src={ '../../../assets/icons/online-person.svg' }></img>
                  <h2 class="example-header-nick h2-nick">Online or in person</h2>
                  <p class="grey-text-nick">Schedule sessions in person or online for a specific subject, day/time, and price. Sessions occur directly in the app through meet-up or video call.</p>
                </div>
              </div>
            </div>
            <div class="section-item">
              <div class="example-div-nick">
                <div class="example-div-item">
                  <img class="example-img-nick" src={ '../../../assets/icons/a-tutor-fit.svg' }></img>
                  <h2 class="example-header-nick h2-nick">Teaching that fits you</h2>
                  <p class="grey-text-nick">Find a tutor that fits your price, distance, and availability. No subscriptions or upfront payments. Only pay for the time you need.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
        {/* <div class="carousel-section title-section">
          <div class="title">Testimonials</div>
        </div>
        <Testimonials
          className="section-nick carousel-part dark-background-color"
          slideData={LERANER_TESTIMONIALS}
        /> */}

        <div class="how-it-works">
          <hr class="purple-divider" />
          <div class="inner-fullwidth">
            <div class="inner-content">
              <div class="title-section">
                <div class="title">How It Works</div>
                <div class="description">Available on the App Store</div>
              </div>
              <div class="grid-section column-3 column-1">
                <div class="section-item">
                  <img class="item-card__avatar" src={slideData[0].image}></img>
                  {/* <div class="item-card__avatar" style={{ 'backgroundImage': `url(${slideData[0].image})` }}></div> */}
                  <div class="item-card">
                    <div class="item-card__title">{slideData[0].header}</div>
                    <div class="item-card__description">
                      {slideData[0].description}
                    </div>
                  </div>
                </div>
                <div class="section-item">
                  <img class="item-card__avatar" src={slideData[1].image}></img>
                  {/* <div class="item-card__avatar" style={{ 'backgroundImage': `url(${slideData[1].image})` }}></div> */}
                  <div class="item-card">
                    <div class="item-card__title">{slideData[1].header}</div>
                    <div class="item-card__description">{slideData[1].description}</div>
                  </div>
                </div>
                <div class="section-item">
                  <img class="item-card__avatar video-call" src={slideData[2].image}></img>
                  {/* <div class="item-card__avatar" style={{ 'backgroundImage': `url(${slideData[2].image})` }}></div> */}
                  <div class="item-card">
                    <div class="item-card__title">{slideData[2].header}</div>
                    <div class="item-card__description">{slideData[2].description}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr class="purple-divider second" />
        </div>

        <Element name="learner-handbook" class="section-nick white-section-nick accordian-section">
          <h3 class="handbook-title h1-nick">Learner Handbook</h3>
          <div class="handbook">
            <div class="container">
              <Accordion  data={HANDBOOK_DATA}/>
            </div>
          </div>
        </Element>
        {/* <Element name="learner-handbook" class="section-nick white-section-nick accordian-section">
          <h3 class="handbook-title h1-nick">Learner Handbook</h3>
            <div class="handbook">
              <div class="container">
                <div class="accordian">
                  <ul>
                    <li 
                      class="accordian-header-line flex align-center"
                    >
                      <input type="checkbox" name="handbook_1_open" checked="0" value="1" />
                      <img class="handbook-icon" src="../../assets/icons/Calendar@1x.svg" />
                      <h3 class="accordian-header">Learning made easy</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />

                      <div class="artlist">
                        <div class="artlist_content">
                          <p class="accordian-text">Learn anything, from anyone, anywhere, at any time. Connect to anyone in your area or all over the world, negotiate a price, and begin learning. You can learn in person or through instant video calling. You can schedule a session as soon as 15 minutes in advance or late as 30 days in advance.</p>
                        </div>
                      </div>
                    </li>

                    <li 
                      class="accordian-header-line flex align-center"
                    >
                      <input type="checkbox" name="handbook_2_open" checked="0" value="2" />
                      <img class="handbook-icon" src="../../assets/icons/Flame@1x.svg" />
                      <h3 class="accordian-header">Thousands of Subjects</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />

                      <div class="artlist">
                        <div class="artlist_content">
                          <p class="accordian-text">
                            QuickTutor has over 9,000 subjects divided into twelve categories with seventy-two subcategories.
                            We offer tutoring in any academic subject, skill, hobby, language, or talent
                            you can think of! From auto and health to tech and remedial education - we aim
                            to educate all of world. We also have a submit queue in which anyone can submit a subject
                            they believe should be available to learn or teach!
                          </p>
                        </div>
                      </div>
                    </li>

                    <li 
                      class="accordian-header-line flex align-center"
                    >
                      <input type="checkbox" name="handbook_3_open" checked="0" value="3" />
                      <img class="handbook-icon" src="../../assets/icons/Settings@1x.svg" />
                      <h3 class="accordian-header">Easy profile setup</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />

                      <div class="artlist">
                        <div class="artlist_content">
                          <h4 class="accordian-subheader">Profile Pictures</h4>
                          <p class="accordian-text">Upload one-to-four pictures of yourself. Note: all user profile pictures are subject to moderation. No nudity.</p>
                          <h4 class="accordian-subheader">Biography</h4>
                          <p class="accordian-text">Make sure your bio clearly describes you, what you need, and what you are looking for in a tutor.</p>
                          </div>
                      </div>
                    </li>


                  </ul>
                </div>
              </div>
            </div>
          </Element> */}

        <Footer />
        </div>
      </div>
    );
  }
}
