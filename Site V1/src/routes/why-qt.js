import { h, Component } from 'preact';
import { Link } from 'preact-router';
import Header from '../components/newHeader';
import Footer from '../components/footer';
import DocumentMeta from 'react-document-meta';
import { setPageView } from '../assets/js/utils';

const META = {
  title: 'Why QuickTutor - QuickTutor',
  description: "Discover why tutors, parents, and students are choosing to go beyond tutoring."
}

export default class WhyQt extends Component {
  constructor() {
    super();
    this.state = {
      searchKey: ''
    }
  }

  componentDidMount() {
    setPageView('/why-qt');
  }

  render() {
    return (
      <div class="body-nick">
        <DocumentMeta {...META} />
        <Header />
        <div class="whyqt body-content">
          <div class="md-screen whyqt-content">
            <div class="whyqt-content__header">
              <div class="header-title">The new way to tutor.</div>
              <div class="header-description">Becoming a QuickTutor enables you to earn smarter with real-time information. With the lowest service fee in the industry, QuickTutor is dedicated to ensuring tutors and educators can provide for themselves, while also providing easier use, reliability and safety.</div>
            </div>
            <div>
              <img class="whyqt-banner" src="/assets/qt-cdn/whyqt/main.png" alt="whyqt page banner" />
            </div>
            <div class="whyqt-content__content">
              <div class="whyqt-item">
                <div class="whyqt-desc-section">
                  <div class="md-title">Track your statistics with a glance</div>
                  <div class="md-description">Easily track your earnings, sessions, and hours on a weekly, monthly, quarterly and yearly basis through the tutor dashboard. View your session history in your profile tab.</div>
                </div>
                <div class="whyqt-image-section track-your-earnings"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/track-your-earnings.png" />
                </div>
              </div>
              <div class="whyqt-item even">
                <div class="whyqt-desc-section right mobile">
                  <div class="md-title">Schedule & manage your sessions with ease</div>
                  <div class="md-description">Schedule and manage all your tutoring sessions through our unique messaging & scheduling system. You can start your sessions manually or wait for them to begin automatically.</div>
                </div>
                <div class="whyqt-image-section schedule-your-sessions left"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/schedule-your-sessions.png" />
                </div>
                <div class="whyqt-desc-section right">
                  <div class="md-title">Schedule & manage your sessions with ease</div>
                  <div class="md-description">Schedule and manage all your sessions through our unique messaging & scheduling system. You can start your sessions early or wait for them to begin automatically.</div>
                </div>
              </div>
              <div class="whyqt-item">
                <div class="whyqt-desc-section">
                  <div class="md-title">Built for trust</div>
                  <div class="md-description">QuickTutor was built for trust by enabling both learners and tutors to leave ratings and reviews after every session. You can view your ratings & reviews by tapping on your profile tab and viewing your profile.</div>
                </div>
                <div class="whyqt-image-section build-up-your-ratings"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/build-up-your-ratings.png" />
                </div>
              </div>
              <div class="whyqt-item even">
                <div class="whyqt-desc-section right mobile">
                  <div class="md-title">Learn how to use the app</div>
                  <div class="md-description">Whether it's your first time tutoring or you've been with us from the very beginning, we're always here to help! Checkout the tutor handbook located in the help section of your profile tab on the tutor side of the QuickTutor App.</div>
                </div>
                <div class="whyqt-image-section tutor-in-person left"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/tutor-in-person.png" />
                </div>
                <div class="whyqt-desc-section right">
                  <div class="md-title">Learn how to use the app</div>
                  <div class="md-description">Whether it's your first time tutoring or you've been with us from the very beginning, we're always here to help! Checkout the tutor handbook located in the help section of your profile tab on the tutor side of the QuickTutor App.</div>
                </div>
              </div>
              <div class="whyqt-item">
                <div class="whyqt-desc-section">
                  <div class="md-title">We'll always keep you updated. </div>
                  <div class="md-description">QuickTutor will always keep you up to date on everything going on &mdash; whether it's through our site, email updates, or notifications on your tutor dashboard. We'll never leave you behind. </div>
                </div>
                <div class="whyqt-image-section keep-you-updating"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/keep-you-updating.png" />
                </div>
              </div>
              <div class="whyqt-item even">
                <div class="whyqt-desc-section right mobile">
                  <div class="md-title">Tutor from home</div>
                  <div class="md-description">With QuickTutor, online tutoring has never been easier. You can tutor from the comfort of your own home or when you're on-the-go. QuickTutor's live video calling is always in 4k (Ultra HD). </div>
                </div>
                <div class="whyqt-image-section tutor-without-leave left"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/tutor-without-leave.png" />
                </div>
                <div class="whyqt-desc-section right">
                  <div class="md-title">Tutor from home</div>
                  <div class="md-description">With QuickTutor, online tutoring has never been easier. You can tutor from the comfort of your own home or when you're on-the-go. QuickTutor's live video calling is always in 4k (Ultra HD). </div>
                </div>
              </div>
              <div class="whyqt-item">
                <div class="whyqt-desc-section">
                  <div class="md-title">Your safety is our safety</div>
                  <div class="md-description">More than anything, we value your safety as a tutor. QuickTutor was built for safety with internal GPS tracking for in-person sessions, two user reporting systems; one for messaging and one for sessions, and in-depth user profiles. 
                    Be sure to read our&nbsp;
                    <a href="/community/user-safety" target="_blank">User Safety Tips</a>
                    &nbsp;before meeting your clients for in-person sessions. 
                  </div>
                </div>
                <div class="whyqt-image-section your-safety"></div>
                <div>
                  <img class="whyqt-image-tag" src="/assets/qt-cdn/whyqt/your-safety.png" />
                </div>
              </div>
              <div class="whyqt-quicktutor">
                <div class="md-title">Getting Started</div>
                <div class="wrapper">
                  <ul class="StepProgress">
                    <li class="StepProgress-item">
                      <strong>Open your QuickTutor App</strong>
                      Your QuickTutor profile is always visible to learners. You'll have to build your profile up so you can begin receiving connection requests and tutoring. 
                    </li>
                    <li class="StepProgress-item"><strong>Build up your profile</strong>
                      To build an attractive profile, upload four profile pictures that correlate with what you teach and show who you are. In your biography you should provide your future clientele with as much information about you and your experience as possible.
                    </li>
                    <li class="StepProgress-item">
                      <strong>Invite your friends, family and current clientele</strong>
                      Tell your friends and family about QuickTutor and invite your current tutoring clientele to join the app and begin having sessions with you so you can build up your ratings and reviews, organically.
                    </li>
                    <li class="StepProgress-item">
                      <strong>Share your tutor username</strong>
                      You can share your tutor username pretty much anywhere. Your username is one of the various ways we've equipped you to market yourself. Try sharing it to Facebook, Twitter, or Instagram. Learners can add you by typing in your username on the app!
                    </li>
                    <li class="StepProgress-item">
                      <strong>Time to Tutor</strong>
                      By now you should have a few connection requests from eager users ready to learn. Don't sweat it, this is what you're here for. Just do what you do best and turn your knowledge into dollars!
                    </li>
                  </ul>
                </div>
              </div>
              <div class="whyqt-download-section">
                <div class="whyqt-category">
                  <img src="/assets/qt-cdn/whyqt/whyqt-category.png" />
                </div>
                <div class="whyqt-begin">
                  <div class="whyqt-begin__content">
                    <div class="md-title">Become a QuickTutor</div>
                    <div class="md-description">Download the QuickTutor iOS Platform in the Apple App Store today for free. QuickTutor will be launching on Android this Summer.</div>
                    <div class="whqt-download-btn-group">
                      <a 
                        href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" 
                        class="app-btn"
                      >
                        <span>Download for iOS 
                          <img src={'/assets/icons/right@1x.svg'} />
                        </span>
                      </a>
                      <Link 
                        href="/android" 
                        class="app-btn"
                      >
                        <span>Download for Android 
                          <img src={'/assets/icons/right@1x.svg'} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
}
