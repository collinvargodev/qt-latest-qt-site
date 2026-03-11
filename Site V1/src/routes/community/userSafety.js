import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import { setPageView } from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: "User Safety Tips - QuickTutor",
  description: "Effective April 2019. Understand that anyone who is able to commit identity theft or steal an SSN can also falsify a profile, so we suggest you consider the following."
}


export default class UserSafety extends Component {
  componentDidMount() {
    setPageView('/community/user-safety');
  }

  render() {
    return (
      <div class="body-nick">
      <Header />
      <DocumentMeta {...META} />
      <div class="containPage terms old-global-css body-content">
      <article class="legal-body">
        <h1>
          <span class="display-inline-block">User Safety Tips</span>
        </h1>
        <p><strong>Effective January 2020</strong></p>
        <div class="legal-section" >
          <p>Understand that anyone who is able to commit identity theft or steal an SSN can also falsify a profile, so we suggest you consider the following:</p>
        </div>

        <p class="no-margin-bottom"><strong class="legal-subheader">Introduction :</strong></p>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Keep Conversations in the Messaging System:</strong>
          </p>
          <p>QuickTutor® invented its unique connection and messaging system to provide all users with security and choice. On QuickTutor®, a Learner has to send a connection request to a Tutor, and then that Tutor has to accept the connection request in order for the users to message each other and set-up tutoring sessions. This is so Tutors have the choice of who they would like to work with, and session information can be shared privately, if desired. The QuickTutor® messaging system allows you to communicate and set-up tutoring sessions, without having to give away any personal or private information like your phone number or email. Keeping your conversations in the messaging system is a safer way to protect yourself.</p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Keep payments secure through QuickTutor®:</strong>
          </p>
          <p>Never facilitate transactions outside of the QuickTutor® application. Not only is this inconvenient for both tutors and learners, this is detrimental to the QuickTutor® community. A session must occur through the app in order for tutors to build a rating and have reviews, which will bring them more customers. It is also in violation of the
            &nbsp;<strong><a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>
            </strong> and <strong><a href="/legal/tutor-payment-policy" class="purple-text no-underline" target="_blank">Payment Terms Of Service</a></strong> if a Tutor collects or requests payment directly from the Learners by cash, check, or otherwise, for tutoring or anything else. In order to maintain all user’s safety and ensure Tutor payment and security, keep payments through the app.
          </p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Too good to be true? Find another tutor/learner!:</strong>
          </p>
          <p>We’ve all had that gut feeling. Sometimes an in-person tutoring session might just seem too good to be true. We’ll leave it up to you! Make sure your comfortable going to every in-person session you attend.</p>
        </div>

        <p class="no-margin-bottom">
          <strong class="legal-subheader">For Our Tutors:</strong>
        </p>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Meet in public (for in-person tutoring):</strong>
          </p>
          <p>If you choose to have an in-person session with a Learner, always tell a friend, family member, or classmate where you are going and when you will be back. Always provide your own transportation to and from your lesson and meet in a public place with people around such as a coffee shop, library, or fast-food restaurant.</p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Never disclose private information:</strong>
          </p>
          <p>Never disclose private information like your last name, e-mail address, home address, phone number, or other information in your biography or through the messaging system. Immediately stop communicating with and report any Tutor or Learner who pressures you for private or financial information or attempts in any way to manipulate you into revealing private information.</p>
        </div>

        <p class="no-margin-bottom">
          <strong class="legal-subheader">For our Learners:</strong>
        </p>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Review Learner feedback:</strong>
          </p>
          <p>Look at the Learner reviews section of a Tutor’s profile by tapping the “See All” button to the right of their rating and reviews (1 to 5 stars).</p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Meet in public (for in-person tutoring):</strong>
          </p>
          <p>If you choose to have an in-person session with a Tutor, always tell a friend, family member, or classmate where you are going and when you will be back. Always provide your own transportation to and from your session and meet in a public place with people around such as a library or coffee shop.</p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Adults must attend sessions with their minor Learners:</strong>
          </p>
          <p>QuickTutor® may eventually have parent/guardian and minor accounts, but for now an adult should always be present for tutoring sessions if a learner is under the age of eighteen.</p>
        </div>

        <div class="legal-section">
          <p>
            <strong class="legal-subheader">Never disclose Private Information:</strong>
          </p>
          <p>Never disclose private information like your last name, e-mail address, home address, phone number, or other information in your biography or through the messaging system. Immediately stop communicating with and report any Tutor or Learner who pressures you for private or financial information or attempts in any way to manipulate you into revealing private information.</p>
        </div>

        </article>
      </div>
      <Footer />
      </div>
    )
  }

}
