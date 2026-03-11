import { h, Component } from 'preact';
import DocumentMeta from 'react-document-meta';
import Header from '../components/newHeader';
import Footer from '../components/footer';
import { setPageView } from '../assets/js/utils';

const META = {
  title: 'Contact Us - QuickTutor',
  description: "Is there something you'd like to talk to us about? Feel free to reach out at any of the emails provided below!."
}


export default class ContactUs extends Component {
  componentDidMount() {
    setPageView('/contact');
  }

  render() {
    const { markdown } = this.state;
    return (
      <div>
        <Header />
        <DocumentMeta {...META} />
        <div id="contact-page" class="containPage old-global-css body-nick body-content">
          <article id="contact-css" class="legal-body">
            <div class="learner-section-nick content-left">
              <div class="static-center">
                <h3 class="static-header">Contact Us</h3>
                <h4 class="static-subheader">We’re all ears (and eyes) and we look forward to hearing from you!</h4>
              </div>
            </div>
            <div class="learner-section-nick content-left">
              <div class="legal-section">
                <h2 id="help-support" class="subitem-title">Help &amp; Support</h2>
                <p class="subitem-description">For any app-related issues or technical questions, don’t be shy – please get in touch. Our tech support team doesn’t bite – we promise!</p>
                <span class="subitem-email">
                  <a href="mailto:support@quicktutor.com" class="purple-text no-underline">support@quicktutor.com</a>
                </span>
              </div>

              <div class="legal-section">
                <h2 id="press" class="subitem-title">Bug Bounty Program</h2>
                <p class="subitem-description">We reward any users who find bugs or technical issues with our platform with $10.00, $25.00, and $100.00 QT learning gift cards depending on the urgency and importance level of the technical issue found.</p>
                <span class="subitem-email">
                  Please submit all bugs to – 
                  <a href="mailto:press@quicktutor.com" class="purple-text no-underline"> iosdev@quicktutor.com</a>
                </span>
              </div>

              <div class="legal-section">
                <h2 id="user-stories" class="subitem-title">User Stories</h2>
                <p class="subitem-description">Share your experiences of using QuickTutor! Record a video on your phone, drop it in an email, and we might even feature you on our social media accounts!
                  <br/>
                  We want to share your story with the world and demonstrate how everyone can truly learn anything and teach anyone … anytime, anywhere! What’s the craziest subject you’ve learned on QT? Tell us about your first ever learning or teaching session!
                  <br/>
                  If we feature your video online, we’ll be sure to make it worth your while (did someone say “freebies”!?).</p>
                <span class="subitem-email">
                  <a href="mailto:userstories@quicktutor.com" class="purple-text no-underline">userstories@quicktutor.com</a>
                </span>
              </div>

              <div class="legal-section">
                <h2 id="partnerships" class="subitem-title">Partnerships</h2>
                <p class="subitem-description">
                  <i class="fa fa-music"></i>
                  &nbsp; Islands in the stream
                  <br/>
                  That is what we are
                  <br/>
                  No one in-between
                  <br />
                  How can we be wrong
                  <br />
                  Sail away with me to another world
                  <br />
                  And we rely on each other, ah-ah ...&nbsp;
                  <i class="fa fa-music"></i>
                </p>
                <span class="subitem-email">
                  <a href="mailto:partners@quicktutor.com" class="purple-text no-underline">partners@quicktutor.com</a>
                </span>
              </div>

              <div class="legal-section">
                <h2 id="company-address-" class="subitem-title">Media Enquiries</h2>
                <p class="subitem-description">For all media and press enquiries, please drop us a line at:<br/></p>
                <span class="subitem-email">
                  <a href="mailto:support@quicktutor.com" class="purple-text no-underline">media@quicktutor.com</a>
                </span>
              </div>
            </div>
           </article>
           <Footer />
        </div>
      </div>
    );
  }
}
