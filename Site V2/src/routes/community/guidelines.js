import { h, Component } from 'preact';
// import DocumentTitle from 'react-document-title';
import Footer from '../../components/footer';
import Header from '../../components/newHeader';
import {setPageView} from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: "Community Guidelines - QuickTutor",
  description: "Welcome to the QuickTutor® community. If you follow all of our rules, are honest, kind and respectful to others – you’ll be welcome here. If you choose not to follow the rules, you may be temporarily or even permanently banned."
}


export default class Guidelines extends Component {
  componentDidMount() {
    setPageView('/community/community-guidelines');
  }

  render() {
    return (
      <div>
        <Header />
        <DocumentMeta {...META} />
        <div class="purple-background body-nick body-content">
          <div class="containPage terms old-global-css">

            <article class="legal-body">
              <h1>
                <span class="display-inline-block">Community Guidelines</span>
              </h1>

              <p><strong>Effective January 2020</strong></p>
              <p>
                <strong class="legal-subheader">Introduction</strong></p>
                <p>Welcome to the QuickTutor® community. If you follow all of our rules, are honest,
                kind and respectful to others – you’ll be welcome here. If you choose not to follow
                the rules, you may be temporarily or even permanently banned.
                <br />
                Everyone is held to the same standard on QuickTutor®. We require you to be
                considerate, think before you do, and abide by our community guidelines both on and offline.
                </p>
              
              <div class="legal-section">
                <p><strong class="legal-subheader">Photos and Video Calling</strong></p>
                <p>QuickTutor® has zero tolerance for inappropriate behavior facilitated through
                sending photos or over video call tutoring sessions. This is the quickest way
                to be banned from our services, forever.</p>
              </div>

              <div class="legal-section">
                <p><strong class="legal-subheader">Nudity or Sexual Content</strong></p>
                <p>QuickTutor® is a community built for learning and teaching. Do not upload
                provocative or nude profile pictures, send inappropriate photos, or do
                anything sexual or inappropriate during video call tutoring sessions.</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Violent or Graphic Content</strong>
                <p>We do not tolerate violent or graphic photos or biographies containing
                graphic information on QuickTutor®. We will remove any such content that
                we identify. Any content that we see as harmful to others in our community
                may be removed, and/or result in a user being permanently banned. With this
                in mind, please remember this when posting hunting and fishing photos, as
                other users may find your images of deceased animals offensive.</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Adults Only</strong>
                <p>QuickTutor® is an application for people eighteen (18) years of age and
                older. While parents may create accounts to find Tutors for their children,
                we do not allow anyone below the age of eighteen (18) to create a profile.
                When it comes to tutoring sessions, no children should be unaccompanied by an adult.</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Copyright Infringement</strong>
                <p>If it doesn’t belong to you, it shouldn’t be present on your QuickTutor®
                account. Do not upload content to your account that someone else owns the
                rights to, if they have not given you permission to do so. We may delete
                content from your profile that does not belong to you.</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Private Information</strong>
                <p>Initially, QuickTutor® needs your phone number and email for authentication
                purposes. Please do not publish a phone number on your account in any way,
                this includes your biography. QuickTutor® invented its unique connection and
                messaging system to provide all users with security and choice. On QuickTutor®,
                a learner has to send a connection request to a Tutor, and then that Tutor has
                to accept the connection request in order for the users to message and set-up
                tutoring sessions. This is so Tutors have the choice of who they would like to
                work with, and session information can be shared privately, if desired. Having
                private information of any sort, such as phone numbers, social security numbers,
                addresses, passwords or financial information in your biography or photos is highly
                discouraged and may result in you being permanently banned from QuickTutor® .</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Inappropriateness</strong>
                <p>All users, please remember that there is another human on the other end of the screen.
                QuickTutor® has a zero-tolerance policy for any disrespectful behavior or inappropriateness.
                If you are disrespectful, offensive, threatening or rude to another user, we reserve
                the right to permanently ban your account.</p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Hate &amp; Harassment</strong>
                <p>QuickTutor® has a zero-tolerance policy on hate speech. Any content that promotes
                hate or violence against individuals or groups based on race or ethnicity,
                religion, disability, gender, age, nationality, sexual orientation or gender
                identity is strictly prohibited and will result in you being permanently banned.
                </p>
                <p>
                Any report that we receive that involves stalking, threats, bullying, scamming,
                intimidation, or revealing other people’s private information is taken extremely
                seriously. Any user who distributes screenshots taken of other people’s profiles
                or messages may be subject to being banned. QuickTutor® reserves the right to
                permanently banned any user that has exhibited behavior that is threatening,
                or intentionally harmful or to other users.
                </p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Reporting through Messaging System</strong>
                <p>In order to report a User through the messaging system, select the flag icon located in the upper right corner of your messages with that user, and then tap “report”.
                </p>
              </div>

              <div class="legal-section">
                <strong class="legal-subheader">Outside of QuickTutor®:</strong>
                <p>If need be, contact local law enforcement.</p>
              </div>

              <p>
                <strong>
                  <a href="mailto:support@quicktutor.com" class="purple-text no-underline">support@quicktutor.com</a>
                </strong>
              </p>

              <p>CLICK 
                &nbsp;<strong><a href="/community/user-safety" class="purple-text no-underline" target="_blank">HERE</a></strong>&nbsp;
                FOR TIPS ON TUTORING SESSION SAFETY.
              </p>
            </article>
          </div>
          <Footer />
        </div>
      </div>
    )
  }

}