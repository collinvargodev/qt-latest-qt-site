import { h, Component } from 'preact';
import DocumentMeta from 'react-document-meta';
import Header from '../components/newHeader';
import Footer from '../components/footer';
import firebase from 'firebase';
import toastr from 'toastr';
import { setPageView } from '../assets/js/utils';

const META = {
  title: "Android - QuickTutor"
}


export default class Home extends Component {
  state = {
    email: '',
  }

  send = () => {
    const r = /^[0-9a-z-\.]+\@[0-9a-z-]{2,}\.[a-z]{2,4}$/i
    const { name, email, phone, subject } = this.state
    const phoneReg = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im

    if (!r.test(email)) {
      return toastr.error('Email incorrect')
    } else {
      firebase.database().ref('waitList').push({ email }).then(() => {
        this.setState({ showText: true, email : '' })
        toastr.success('Thanks for signing up!');
      })
    }
  }

  keyPress = e => {
    if (e.keyCode === 13) {
      this.send();
    }
  }

  changeEmail = (event) => {
    this.setState({ email: event.target.value });
  }

  componentDidMount() {
    setPageView('/android');
  }

  render() {
    return (
      <div>
        <Header />
        <DocumentMeta {...META} />
        <div class="waitlist-wrapper body-nick body-content">
          <div class="waitlist-section">
            <div class="waitlist-logo">
              <img src="/assets/icons/android-waitlist.png" />
            </div>
            <div class="android-page signup-email-section">
              <div class="inner-box">
                <div class="signup-wrapper waitlist-signup">
                  <div class="waitlist-google-badge text-center">
                    <img src="/assets/icons/google-play-badge.svg" />
                  </div>
                  <div class="tag-name">
                    <div>We're coming to the</div>
                    <div>Google Play Store!</div>
                  </div>
                  <div class="tag-description">Join the launch waitlist.</div>
                  <div class="waitlist-logo mobile">
                    <img src="/assets/icons/android-waitlist.png" />
                  </div>
                  <div class="signup-email-box">
                    <div class="signup-email-content">
                      <div class="custom-singup-input">
                        <div class="signup-label">Your email</div>
                        <input 
                          autocomplete="false"
                          type="text" 
                          class="signup-input"
                          onChange={this.changeEmail}
                          onKeyDown={this.keyPress}
                          placeholder="example@gmail.com" />
                      </div>
                      <div class="subscribe-btn-wrapper">
                        <div class="subscribe-btn" onClick={this.send}>Sign Up</div>
                      </div>
                    </div>
                  </div>
                  <div class="subscribe-btn-wrapper mobile">
                    <div class="subscribe-btn" onClick={this.send}>Sign Up</div>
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
