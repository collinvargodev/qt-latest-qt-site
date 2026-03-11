import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import {setPageView} from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: "Non-Discrimination Policy - QuickTutor",
  description: "QuickTutor is committed to building a world where people from every background feel comfortable learning and teaching. Our commitment rests on two foundational principles that apply both to QuickTutor’s Tutors and Learners: Tolerance and Respect."
}


export default class Support extends Component {
	componentDidMount() {
		setPageView('/community/support');
	}

	render() {
		return (
			<div class="body-nick">
			<Header />
			<DocumentMeta {...META} />
			<div class="containPage terms old-global-css body-content">
			<article class="legal-body">
				<h1>
					<span class="display-inline-block">Non-Discrimination Policy</span>
				</h1>
				<div><strong  class="legal-header">QuickTutor’s Nondiscrimination Policy: Our Commitment</strong></div>

				<p><strong>Effective January 2020</strong></p>
				<p>QuickTutor, LLC, (“QuickTutor”) is committed to a global community, dedicated to knowledge transfer at the highest level through bringing the world a little closer, in real-time. Through the QuickTutor® Platform, not only will users be able to share their passion and knowledge but also get help with anything they need with the tap of a button. Our community is highly diverse and consists of people from virtually every country in the world. The QuickTutor® Platform is an initiator of Tutor-Learner relationships, new experiences, and perhaps lasting personal relationships between individuals of vast cultures, values, and norms.</p>
				<p>QuickTutor is committed to building a world where people from every background feel comfortable learning and teaching. Our commitment rests on two foundational principles that apply both to QuickTutor’s Tutors and Learners: <strong>Tolerance and Respect</strong>.
				<br />
				While we cannot control the actions of others, it is of utmost important to us that we try to remove all forms of unlawful bias, discrimination, hate, and intolerance from our Platform. QuickTutor, Learners, Tutors, and anyone interested in using our services agrees to read and act in compliance with the following policy to realize our mission is to ensure everyone can have access to learning and anyone can be a Tutor because everyone is great at something.</p>
				<ol>
				<li><strong>Tolerance</strong> – While highly subjective, we define tolerance in a very serious way. When a person joins QuickTutor® as a Learner or Tutor, they agree to our tolerance requirement, that includes, but is not limited to, prohibition of prejudice, racism, and hatred. These disgusting acts have no place on our Platform or in our community. While Tutors and Learners are required to follow all applicable laws that prohibit discrimination based on such factors as race, religion, national origin, and others listed below, we try to do more than just follow the minimum requirements established by law.</li>
				<li><strong>Respect</strong> – At all times, the QuickTutor® community must respect each other in all forms of communication, messaging, photos, video-call Sessions, and in-person Sessions. QuickTutor understands and appreciates that cultural norms and local laws vary around the world and expects that all QuickTutor® users abide local laws and engage with each other respectfully as well. By connecting people from different backgrounds, areas, and cultures, QuickTutor understands and appreciates the common characteristics shared by all people.</li>
				</ol>

				<div class="legal-section">
				<div><strong class="legal-header">Guidance for Tutors in the United States:</strong></div>
				<ol class="purple">
					<li><strong class="legal-subheader">Race, Color, Ethnicity, National Origin, Religion, Sexual Orientation, Gender Identity, or Marital Status</strong></li>
				</ol>

				<ul>
				<li><strong>Tutors shall not:</strong></li>

				<ul>
					<li>Decline a Learner based on race, color, ethnicity, national origin, religion, sexual orientation, gender identity, or marital status.</li>
					<li>Impose any different terms or conditions based on race, color, ethnicity, national origin, religion, sexual orientation, gender identity, or marital status.</li>
					<li>Make any virtual or verbal statement that discourages or indicates a preference for or against a Learner regarding race, color, ethnicity, national origin, religion, sexual orientation, gender identity, or marital status.</li>
				</ul>
				</ul>

				</div>


				<ol start="2" class="purple">
					<li><strong>Gender Identity</strong></li>
					<p>QuickTutor will not assign a gender identity to its’ users.</p>
				</ol>
				<ul>
					<li><strong>Tutors shall not:</strong>
					<ul>
						<li>Decline to Tutor a Learner based on gender.</li>
						<li>Impose any different terms or conditions based on gender.</li>
						<li>Make any virtual or verbal statement that discourages or indicates a preference for or against a Learner regarding gender.</li>
					</ul>
					</li>
				</ul>
				<ol class="purple">
				<li><strong>Age and Familial Status</strong></li>
				</ol>
				<ul>
				<li><strong>Tutors shall not</strong>:
				<ul>
				<li>Impose any different terms or conditions or decline a Learner a Session based on the Learner’s age or familial status, where prohibited by law.</li>
				</ul>
				</li>
				<li><strong>Tutors may:</strong>
				<ul>
				<li>Provide factually accurate information about their certifications, experience and expertise in various forms either in their bio or through messaging.</li>
				</ul>
				</li>
				</ul>
				<ol start="2" class="purple">
				<li><strong>Disability</strong></li>
				</ol>
				<ul>
				<li><strong>Tutors shall not</strong>:
				<ul>
				<li>Decline a Learner based on an actual or perceived disability, impairment.</li>
				<li>Treat a Learner any differently than anyone else, based solely on the reason that a Learner may have a disability.</li>
				<li>Inquire about the existence or severity of a Learner’s disability, or the means used to accommodate any disability. If, however, a potential Learner brings up his or her disability, a Tutor may, and should, discuss the Learner’s specific needs.</li>
				<li>Prohibit or limit the use of mobility devices, except where such devices cannot be safely utilized.</li>
				<li>Charge more because the Learner has a disability.</li>
				<li>Make any statement regarding the Learner’s disability in a negative manner.</li>
				<li>Refuse to communicate with Learners who have hearing impairments, vision impairments, etc.</li>
				<li>Refuse to provide reasonable scheduling flexibility when Learners with disabilities request modest changes.</li>
				</ul>
				</li>
				</ul>
				<ol start="3" class="purple">
				<li><strong>Personal Preferences</strong></li>
				</ol>
				<ul>
				<li><strong>Tutors may:</strong>
				<ul>
				<li>Except as noted above, Tutors may decline Sessions with Learners based on matters that are not prohibited by law. For example, except where prohibited by law, Tutors can decline to Tutor Learners who smoke, schedule issues, etc.</li>
				<li>Require Learners to respect restrictions on foods or drinks consumed during the Session (e.g., a Learner brings peanuts to a Session with a Tutor who has a severe peanut allergy – the Tutor may request that Learners do not bring peanuts to in-person Sessions). These restrictions should be stated clearly in your biography as a Tutor or communicated clearly to Learners through the messaging system.</li>
				<li>Nothing in this policy prevents a Tutor from turning down a Learner because of a character trait that is not protected under the civil rights laws or closely associated with a protected class. For example, a Tutor may turn down a Learner who wants to smoke during a Session or use derogatory language.</li>
				</ul>
				</li>
				</ul>
				<p><strong>When Learners are denied Sessions</strong>
				<br />
				Tutors should keep in mind that no one likes to be denied for a Tutoring Session. While a Tutor may have articulated and lawful reasons for turning down a potential Learner, it may cause a Learner to feel excluded and embarrassed.
				<br />
				Tutors should make every effort to tutor as many Learners as possible. Tutors who have a legible pattern of rejecting Learner Sessions from a specific group or class of people affects the QuickTutor® Platform. QuickTutor may warn and/or suspend Tutors from the QuickTutor® Platform who have a historical pattern of rejecting Learner Sessions in violation of this Guidance.</p>
				<p>
					<strong>CONTACT:</strong>
					&nbsp;<strong><a href="mailto:support@quicktutor.com" class="purple-text no-underline">support&#64;quicktutor.com</a></strong> <strong>with any questions or suspected violation(s) of this Guidance.</strong>
				</p>
				</article>
				</div>
				<Footer />
			</div>
		)
	}

}
