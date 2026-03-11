import { h, Component } from 'preact';
import { Element , scroller } from 'react-scroll'
import Footer from '../../components/footer';
import Header from '../../components/newHeader';
import DocumentMeta from 'react-document-meta';
import Testimonials from '../../components/carousel/new-testimonials';
import Accordion from '../../components/accordion';
import {TUTOR_TESTIMONIALS} from '../../components/carousel/tutors';
import {isMobile, setPageView} from '../../assets/js/utils';
import style from '../newLearn/learn.css';

const arrowIconOpenUrl = '/assets/icons/arrow-down.svg';
const arrowIconCloseUrl = '/assets/icons/cross@1x.svg';
const slideData = [
  {
    image: '/assets/qt-cdn/how-it-work/build_profile.png',
    header: 'Create',
    description: 'Create your profile, decide your hourly rate, and add up to twenty different topics you’d like to tutor!',
    class: 'build_profile',
  },
  {
    image: '/assets/qt-cdn/how-it-work/tutor-connect.png',
    header: 'Connect',
    description: 'Manage payments and scheduling with your current clientele and find new clients to connect with and tutor!',
    class: 'connect',
  },
  {
    image: '/assets/qt-cdn/how-it-work/get-paid.png',
    header: 'Tutor',
    description: 'Scheduling up to thirty days in advance. Start sessions early at any time. Do what you do best and get paid!',
  }
]

const META = {
  title: 'Tutor - QuickTutor',
  description: 'Explore how QuickTutors around the world earn a living through the App.'
}

const HANDBOOK_DATA = [
  {
    title: 'Create your schedule',
    paragraph: 'You can tutor whenever you want – day or night, 365 days a year. When you tutor is always up to you so that it won’t interfere with the most important things in life. Sessions can be scheduled as early as fifteen minutes in the future or up to thirty days in advance.',
    icon: '../../assets/icons/Time@1x.svg'
  },
  {
    title: 'Earn what you want',
    paragraph: 'With QuickTutor you can charge whatever you’d like and each session can be any price. For your first fifteen hours of tutoring, we will take 10% of your fare. After that, we’ll just take 7.5% of your fare.',
    icon: '../../assets/icons/Earn@1x.svg'
  },
  {
    title: 'A biz management tool',
    paragraph: 'Tap and tutor. All you have to do is build up your profile and wait. Learners will send you connection requests, and once you accept them, you can coordinate session details and accept session requests from learners. You can also send photos back and forth in case they have a quick question before a session.',
    icon: '../../assets/icons/Settings@1x.svg'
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
      },
      {
        subTitle: 'Preferences & Policies',
        subParagraph: 'You set your own subjects, rate, schedule, policies, and preferences. Your profile is the face of your business.'
      }
    ],
    icon: '../../assets/icons/Settings@1x.svg',
    isList: true
  }
]


export default class Home extends Component {
  state = {
    active: null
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
    let isTap = false;
    if (window.location.hash) {
      scroller.scrollTo(`${window.location.hash}`)
    }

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

    setPageView('/tutor');
  }


  handleSetActive = url => {
    window.location.hash = url
  }

  render() {
    return (
      <div>
        <Header />
        <div lang="en" class="everything body-nick">
          <DocumentMeta {...META} />
          <div class="body-content">
            <div class="banner-wrapper">
              <div class="flex-nick banner">
                <div class="banner__left">
                  <img src="/assets/qt-cdn/backgrounds/tutor-badge.png" class="banner-badge" />
                </div>
                <div class={`aboveTheFoldSection tutorBackground banner__right`}>
                  <h2 class="h2-nick add-subheader-here"></h2>
                  <img src="/assets/qt-cdn/backgrounds/tutor-badge.png" class="banner-badge mobile" />
                </div>
              </div>
              <div class="banner-text">Teach Anyone.</div>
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

            <div class="section-nick" id="overview">
              <div class="flex-nick learner-section-nick">
                <h1 class="h1-nick">Overview</h1>
                <div class="section-item">
                  <div class="example-div-nick">
                    <div class="example-div-item">
                      <img class="example-img-nick" src="/assets/icons/you-in-control.svg"></img>
                      <h2 class="example-header-nick h2-nick">You’re in control</h2>
                      <p class="grey-text-nick">You’re in charge of your unique tutoring business. You set your own subjects, rate, schedule, policies, and preferences.</p>
                    </div>
                  </div>
                </div>

                <div class="section-item">
                  <div class="example-div-nick">
                    <div class="example-div-item">
                      <img class="example-img-nick" src="/assets/icons/simplicity.svg"></img>
                      <h2 class="example-header-nick h2-nick">Simplicity</h2>
                      <p class="grey-text-nick">QuickTutor makes it simple to earn money and reach new people all over the world who are looking for your help.</p>
                    </div>
                  </div>
                </div>

                <div class="section-item">
                  <div class="example-div-nick">
                    <div class="example-div-item">
                      <img class="example-img-nick" src="/assets/icons/make-money.svg"></img>
                      <h2 class="example-header-nick h2-nick">Earn money teaching</h2>
                      <p class="grey-text-nick">Never worry about getting paid for your work. We have safe and secure automatic billing and instant payouts.</p>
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
              slideData={TUTOR_TESTIMONIALS}
            /> */}
            {/*------------------How it works begin-------------------*/}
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
                        <div class="item-card__description">{slideData[0].description}</div>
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
            {/*--------------------how it works end-------------------------*/}
            <Element name="tutor-handbook" class="section-nick white-section-nick accordian-section">
              <h3 class="handbook-title h1-nick">Tutor Handbook</h3>

              <div class="handbook">
                <div class="container">
                  <Accordion  data={HANDBOOK_DATA}/>
                </div>
              </div>
            </Element>
            
            {/* <Element name="tutor-handbook" class="section-nick white-section-nick accordian-section">
              <h3 class="handbook-title h1-nick">Tutor Handbook</h3>

              <div class="handbook">

                <div class="accordian">
                  <ul>

                    <li class="accordian-header-line flex align-center">
                      <input type="checkbox" checked="0"/>
                      <img class="handbook-icon" src="../../assets/icons/Time@1x.svg" />
                      <h3 class="accordian-header">Create your schedule</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />
                      <div class="artlist">
                        <div class="artlist_content">
                        <p class="accordian-text">You can tutor whenever you want – day or night, 365 days a year. When you tutor is always up to you so that it won’t interfere with the most important things in life. Sessions can be scheduled as early as fifteen minutes in the future or up to thirty days in advance.</p>
                        </div>
                      </div>
                    </li>

                    <li class="accordian-header-line flex align-center">
                      <input type="checkbox" checked="0"/>
                      <img class="handbook-icon" src="../../assets/icons/Earn@1x.svg" />
                      <h3 class="accordian-header">Earn what you want</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />

                      <div class="artlist">
                        <div class="artlist_content">
                          <p class="accordian-text">With QuickTutor you can charge whatever you’d like and each session can be any price. For your first fifteen hours of tutoring, we will take 10% of your fare. After that, we’ll just take 7.5% of your fare.</p>
                        </div>
                      </div>
                    </li>

                    <li class="accordian-header-line flex align-center">
                      <input type="checkbox" checked="0" />
                      <img class="handbook-icon" src="../../assets/icons/Check@1x.svg" />
                      <h3 class="accordian-header">A biz management tool</h3>
                      <img 
                        class="arrow-icon"
                        src={ arrowIconOpenUrl }
                        alt="arrow-icon" />

                      <div class="artlist">
                        <div class="artlist_content">
                          <p class="accordian-text">Tap and tutor. All you have to do is build up your profile and wait. Learners will send you connection requests, and once you accept them, you can coordinate session details and accept session requests from learners. You can also send photos back and forth in case they have a quick question before a session.</p>
                        </div>
                      </div>
                    </li>

                    <li class="accordian-header-line flex align-center">
                      <input type="checkbox" checked="0" />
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
                          <p class="accordian-text">Make sure your bio clearly describes you, your experience/expertise, lists any certifications you may have, and what you are looking for in a learner.</p>

                          <h4 class="accordian-subheader">Preferences & Policies</h4>
                          <p class="accordian-text">You set your own subjects, rate, schedule, policies, and preferences. Your profile is the face of your business.</p>

                        </div>
                      </div>
                    </li>

                  </ul>
                </div>
              </div>
              </Element> */}

            <Footer />
          </div>
        </div>
      </div>
    );
  }
}
