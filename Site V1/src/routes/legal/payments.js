import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import { setPageView } from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: "Payment Terms Of Service - QuickTutor",
  description: "Please read these Payments Terms of Service carefully as they contain important information about your legal rights, remedies and obligations. By using the Payment Services, you agree to comply with and be bound by these Payments Terms of Service."
}

export default class Payments extends Component {
  componentDidMount() {
    setPageView('/legal/tutor-payment-policy');
  }

  render() {
    return (
      <div class="body-nick">
      	<Header />
        <DocumentMeta {...META} />
        <div class="containPage terms old-global-css body-content">
	        <article class="legal-body">

		        <h1>
		        	<span class="trademark-wrapper">
			            QuickTutor <span class="trademark">®</span>
			          </span>
		        	<span class="display-inline-block">Payments Terms of Service</span>
		        </h1>
		        <p class="legal-section">
		        	<strong>Effective January 2020</strong>
		        </p>
		        <p>Please read these Payments Terms of Service carefully as they contain important information about your legal rights, remedies and obligations. By using the Payment Services, you agree to comply with and be bound by these Payments Terms of Service.</p>
		        <p>Please Note: Section 19 of these Payments Terms of Service contains an arbitration clause and class action waiver that applies to all QuickTutor users. If your Country of Residence (as defined below) is the United States, this provision applies to all disputes with QuickTutor Payments. It affects how disputes with QuickTutor Payments are resolved. By accepting these Payments Terms of Service, you agree to be bound by this arbitration clause and class action waiver. Please read it carefully.</p>
		        <p>These Payments Terms of Service (“Payments Terms”) constitute a legally binding agreement (“Agreement”) between you and QuickTutor Payments governing the Payment Services (defined below) conducted through or in connection with the QuickTutor® Platform.</p>
		        <p>When these Payments Terms mention “QuickTutor Payments,” “we,” “us,” or “our,” it refers to the QuickTutor Payments company you are contracting with for Payment Services, which is be QuickTutor, LLC (“QuickTutor Payments US”)</p>
		        <p>The QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a> (“QuickTutor Terms”) separately govern your use of the QuickTutor® Platform. All capitalized terms have the meaning set forth in the QuickTutor Terms unless otherwise defined in these Payments Terms.</p>
		        <p>In certain situations, customers may be required to enter into unique payment processing agreements with QuickTutor Payments. To the extent that there is a conflict between these Payment Terms and terms and conditions set forth in any relevant payment processing agreement, the latter terms and conditions will take precedence, unless specified otherwise.</p>
		        <p>Our collection and use of personal information in connection with your access to and use of the Payment Services is described in QuickTutor’s <a href="/legal/privacy-policy" class="purple-text no-underline" target="_blank">Privacy Policy</a>.</p>
						<div class="legal-section">
		        	<strong class="legal-subheader">1. Scope and Use of the Payment Services</strong><br />
		        	<p>
								1.1 QuickTutor Payments provides payments services to Users, including payment collection services, payments and payouts, in connection with and through the QuickTutor® Platform (“Payment Services”).
							</p>
              <p>
                1.2 QuickTutor Payments may restrict the availability of the Payment Services, or certain services or features thereof, to carry out maintenance measures that ensure the proper or improved functioning of the Payment Services. QuickTutor Payments may improve, enhance and modify the Payment Services and introduce new Payment Services from time to time.
							</p>
              <p>
                1.3 The Payment Services may contain links to or be supplied by third-party websites or resources (“Third-Party Services”). Such Third-Party Services are subject to different terms and conditions and privacy practices and Users should review them independently. QuickTutor Payments is not responsible or liable for the availability or accuracy of such Third-Party Services, or the content, products, or services available from such Third-Party Services. Links to such Third-Party Services are not an endorsement by QuickTutor Payments of such Third-Party Services.
							</p>
              <p>
                1.4 You may not use the Payment Services except as authorized by United States law, the laws of the jurisdiction that is your Country of Residence, and any other applicable laws. In particular, but without limitation, the Payment Services may not be used to send or receive funds: (i) into any United States embargoed countries; or (ii) to anyone on the U.S. Treasury Department’s list of Specially Designated Nationals or the U.S. Department of Commerce’s Denied Persons List or Entity List. You represent and warrant that: (i) neither you nor your Tutor Services are located or take place in a country that is subject to a U.S. Government embargo, or that has been designated by the U.S. Government as a “terrorist supporting” country; and (ii) you are not listed on any U.S. Government list of prohibited or restricted parties. In addition to complying with the above, you must also comply with any relevant export control laws in your local jurisdiction.
							</p>
              <p>
                1.5 Your access to or use of certain Payment Services may be subject to, or require you to accept, additional terms and conditions. If there is a conflict between these Payments Terms and terms and conditions applicable for a specific Payment Service, the latter terms and conditions will take precedence with respect to your use of or access to that Payment Service, unless specified otherwise.
							</p>
						</div>
						<div class="legal-section">
		        	<strong class="legal-subheader">2. Key Definitions</strong><br />
							<p>
								“Country of Residence” means the jurisdiction associated with your QuickTutor Account as determined by QuickTutor’s assessment of your residence using various data attributes associated with your QuickTutor Account.
								“Payout” means a payment initiated by QuickTutor Payments to a Tutor for services (such as a Session) performed in connection with the QuickTutor® Platform.
								“Payment Method” means a financial instrument that you have added to your QuickTutor Account, such as a credit card, debit card, or PayPal account.
								“Payout Method” means a financial instrument that you have added to your QuickTutor Account, such as a PayPal account, direct deposit, a prepaid card, or a debit card (where available).
							</p>
						</div>
						<div class="legal-section">
		        	<strong class="legal-subheader">3. Modification of these Payments Terms</strong><br />
							<p>
								QuickTutor Payments reserves the right to modify these Payments Terms at any time in accordance with this provision. If we make changes to these Payments Terms, we will post the revised Payments Terms on the QuickTutor® Platform and update the “Last Updated” date at the
								top of these Payments Terms. We will also provide you with notice by email of the modification at least ten (10) days before the date they become effective. If you disagree with the revised Payments Terms, you may terminate this Agreement with immediate effect. We will inform you about your right of refusal and your right to terminate this Agreement in the notification email. If you do not terminate your Agreement before the date the revised Terms become effective, your continued use of the Payment Services will constitute acceptance of the revised Payments Terms.
							</p>
						</div>
						<div class="legal-section">
		        	<strong class="legal-subheader">4. Eligibility, User Verification</strong><br />
							<p>
								4.1 You must be at least 18 years old and able to enter into legally binding contracts to use the Payment Services. By using the Payment Services you represent and warrant that you are 18 or older.
							</p>
              <p>
                4.2 If you are agreeing to these Payments Terms on behalf of a company or other legal entity, you represent and warrant that you have the authority to bind that company or other legal entity to these Payments Terms and, in such event, “you” and “your” will refer and apply to that company or other legal entity.
							</p>
              <p>
                4.3 QuickTutor Payments may make access to and use of certain areas or features of the Payment Services subject to certain conditions or requirements, such as completing a verification process or meeting specific eligibility criteria.
							</p>
              <p>
                4.4 We may make inquiries we consider necessary to help verify or check your identity or prevent fraud. Towards this end, you authorize QuickTutor Payments to screen you against third party databases or other sources and request reports from service providers. In some jurisdictions, we have a legal obligation to collect identity information to comply with antimoney laundering regulations. This may include (i) asking you to provide a form of government identification (e.g., driver’s license or passport), your date of birth, your address, and other information; (ii) requiring you to take steps to confirm ownership of your email address, Payment Methods or Payout Methods; or (iii) attempting to screen your information against third-party databases. QuickTutor Payments reserves the right to close, suspend, or limit access to the Payment Services in the event we are unable to obtain or verify any of this information.
							</p>
						</div>
						<div class="legal-section">
		        	<strong class="legal-subheader">5. Account Registration</strong><br />
							<p>
								5.1 In order to use the Payment Services, you must have an QuickTutor Account in good standing. If you or QuickTutor closes your QuickTutor Account for any reason, you will no longer be able to use the Payment Services.
							</p>
						</div>
		        <p>
		        	<strong class="legal-subheader">6. Payment Methods and Payout Methods</strong><br />
			        <p>
                6.1 When you add a Payment Method or Payout Method to your QuickTutor Account, you will be asked to provide customary billing information such as name, billing address, and financial instrument information either to QuickTutor Payments or its third-party payment processor(s). You must provide accurate, current, and complete information when adding a Payment Method or Payout Method, and it is your obligation to keep your Payment Method and Payout Method
                up-to-date at all times. The information required for Payout Methods will depend on the particular Payout Method and may include:
                <ul>
                  <li>
                  your residential address, name on the account, account type, routing number, account number, email address, payout currency, and account information associated with a particular payment processor.
                  </li>
                </ul>
              </p>
			        <p>
                6.2 When you add or use a new Payment Method, QuickTutor Payments may verify the Payment Method by authorizing a nominal amount or by authenticating your account via a third-party payment service provider. For further verification, we may also (i) authorize your Payment Method for one or two additional nominal amounts, and ask you to confirm these amounts, or (ii) require you to upload a billing statement. We may, and retain the right to, initiate refunds of these amounts from your Payout Method. When you add a Payment Method during checkout, we will automatically save that Payment Method to your QuickTutor Account so it can be used for a future transaction.
              </p>
			        <p>
                6.3 Please note that Payment Methods and Payout Methods may involve the use of third-party payment service providers. These service providers may charge you additional fees when processing payments and Payouts in connection with the Payment Services (including deducting charges from the Payout amount), and QuickTutor Payments is not responsible for any such fees and disclaims all liability in this regard. Your Payment Method or Payout Method may also be subject to additional terms and conditions imposed by the applicable third-party payment service provider; please review these terms and conditions before using your Payment Method or Payout Method.
              </p>
			        <p>
                6.4 You authorize QuickTutor Payments to store your Payment Method and Payout Method information and charge your Payment Method and Payout Method as outlined in these Payments Terms. If your Payment Method or Payout Method account information changes (e.g., account number, routing number, expiration date) as a result of re-issuance or otherwise, we may acquire that information from our financial services partner or your bank and update your Payment Method or Payout Method on file in your QuickTutor Account.
              </p>
			        <p>
                6.5 You are solely responsible for the accuracy and completeness of your Payment Method and Payout Method information. QuickTutor Payments is not responsible for any loss suffered by you as a result of incorrect Payment Method or Payout Method information provided by you.
              </p>
			   		</p>
						<div class="legal-section">
			        <strong class="legal-subheader">7. Session and Financial Terms</strong><br />
							<p>
								7.1  Tutors will receive Session requests from Learners through the Messaging System. Each Session request will have a twelve (12) hour maximum limit and each Tutor shall pre-set their hourly rate up to ONE THOUSAND ($1,000) DOLLARS per Session hour which are billable in one (1) minute fractions thereof (“Session Revenue”). Upon being requested for a Session, Tutor will receive Session requests through the Messaging System and will also appear in the “Requests” tab of the Session System. Tutor may accept Session requests through the Messaging System or through the Sessions System. When a Tutor accepts a Session request from a Learner, the Learner is notified and the Session is logged into the Tutor’s ‘Upcoming Sessions’ tab.
							</p>
              <p>
                7.2 Sessions will begin automatically when the scheduled Session time has come to begin and will send a notification pending acceptance when the Tutor and Learner will enter the Session. Sessions can also be initiated manually by Learners or Tutors in which case the parties will receive a notification and when the manual start is accepted, the Session will begin. Once a Session begins, Session Revenue is generated. Learners can pause or leave a Session at any time. However, Learners are not penalized for leaving Sessions early. When a Session is paused, the accrual of additional Session Revenue will be suspended, the Learner is not being charged, and the Tutor is not accruing additional Payout. Learners are also able to request a time addition once the anticipated end time of a Session arrives. If a Learner requests a time addition, a Tutor may accept the time addition in order for the Session to resume If the Tutor declines the time addition, the Session will end and route the Tutor and Learner to the ‘Rate’ and ‘Reviewing’ menus.
							</p>
              <p>
                7.3 QuickTutor charges Tutors a fee of TWO ($2.00) DOLLARS, plus FIFTEEN (15%) PERCENT of the Session Revenue per Session (“Service Fee”). All the forgoing notwithstanding, there is a minimum Session Revenue floor of FIVE ($5.00) DOLLARS per Session.
							</p>
              <p>
                7.4 QuickTutor utilizes Stripe API as provider of the Payment Services, which will also receive from Learner a processing fee of THREE AND TWO-TENTHS (3.2%) PERCENT of the Session Revenue plus FIFTY-SEVEN (0.57¢) CENTS per Session (“Processing Fee”).
							</p>
              <p>
                7.5  The “Payout” to the Tutor is defined as: the Session Revenue less the Service Fee and Processing Fee. The Messaging System and Sessions System will show you the Payout for each Session, including the calculated Processing Fee and Service Fee.
							</p>
              <p>
                7.6 QuickTutor Payments will collect the Session Revenue from a Learner via their Payment Method at the time the Learner’s Session is completed based upon the duration of the Session or upon any violation of the Tutor’s Cancelation or Late Policy as defined in Section 7. The Payout a Tutor earns from a Session will transferred to the Payout Method promptly once a Session ends – but some Payout Method financial institutions may take several business days to process the Payout transfer of the Payout. You can check your pending Payout and past, paid Payout in the ‘Earnings’ tab located on the Tutor homepage on the QuickTutor® Platform.
              </p>
              <p>
                7.7  Learners and Tutors can cancel Sessions at any time through the Messaging System or through the Sessions System in the ‘Pending’ or ‘Upcoming’ tab. The QuickTutor® Platform offers Tutors the ability to create and apply a custom Cancellation Policy and Late Policy and related violation fees (“Violation Fees”) for Sessions which will be disclosed and accepted by Learners when creating a Session request. When a Learner cancels or is late and and is alleged to violate the Tutor’s Cancellation Policy and Late Policy, the Tutor may file a report (“Report”) regarding the Learner in the ‘File Report’ section in side bar of the QuickTutor® Platform within seven (7) days of the scheduled Session time. QuickTutor will investigate the Report, and if QuickTutor determines that Learner was in violation of the relevant Cancellation Policy and Late Policy, then QuickTutor will then award the Violation Fees to Tutor via their Payout Method within fifteen (15) business days of its determination.
              </p>
              <p>
                7.7 After a Session ends the Session Revenue shall be charged to the Learner’s Payment Method. Learners may review their Session history under the ‘Past’ tab of the Sessions System. A receipt for all Session Revenue and Violation Fee charges can be found in the ‘File Report’ tab located in the side bar on the homepage of the Learner module.
				</p>
			</div>
			<div class="legal-section">
				<strong class="legal-subheader">8. Appointment of QuickTutor Payments as Limited Payment Collection Agent</strong><br />
				<p>
					8.1 Each Tutor collecting a Payout via the QuickTutor® Platform (such as Sessions or Violation Fees) (“Providing Tutor”) hereby appoints QuickTutor Payments as the Providing Tutor’s payment collection agent solely for the limited purpose of accepting funds from Learners purchasing such services (“Purchasing Learner”).
				</p>
              <p>
                8.2 Each Providing Tutor agrees that payment made by a Purchasing Learner through QuickTutor Payments, shall be considered the same as a payment made directly to the Providing Tutor, and the Providing Tutor will provide the purchased services to the Purchasing Learner in the agreed-upon manner as if the Providing Tutor has received the payment directly from the Purchasing Learner. Each Providing Tutor agrees that QuickTutor Payments may refund the Purchasing Learner in accordance with the QuickTutor Terms. Each Providing Tutor understands that QuickTutor Payments’ obligation to pay the Providing Tutor is subject to and conditional upon successful receipt of the associated payments from Purchasing Learners. QuickTutor Payments guarantees payments to Providing Tutors only for such amounts that have been successfully received by QuickTutor Payments from Purchasing Learners in accordance with these Payments Terms. In accepting appointment as the limited payment collection agent of the Providing Tutor, QuickTutor Payments assumes no liability for any acts or omissions of the Providing Tutor.
							</p>
              <p>
                8.3 Each Purchasing Learner acknowledges and agrees that, notwithstanding the fact that QuickTutor Payments is not a party to the agreement between you and the Providing Tutor, QuickTutor Payments acts as the Providing Tutor’s payment collection agent for the limited purpose of accepting payments from you on behalf of the Providing Tutor. Upon your payment of the funds to QuickTutor Payments, your payment obligation to the Providing Tutor for the agreed upon amount is extinguished, and QuickTutor Payments is responsible for remitting the funds to the Providing Tutor in the manner described in these Payments Terms, which constitute QuickTutor Payments’ agreement with the Purchasing Learner. In the event that QuickTutor Payments does not remit any such amounts, the Providing Tutor will have recourse only against QuickTutor Payments and not the Purchasing Learner directly.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">9. General Financial Terms</strong><br />
							<p>
								9.1 Fees <br/>
								QuickTutor Payments may also charge fees for use of certain Payment Services and any applicable fees will be disclosed to users via the QuickTutor® Platform.
							</p>
              <p>
                9.2 Payment Authorizations  <br/>
								You authorize QuickTutor Payments to collect from you amounts due pursuant to these Payment Terms or the QuickTutor Service Terms of Use. Specifically, you authorize QuickTutor Payments to collect from you:
								<ul>
									<li>Any amount due to QuickTutor (e.g., as a result of your Session(s) or other actions as a user of the QuickTutor® Platform), including reimbursement for costs prepaid by QuickTutor on your behalf, by charging any Payment Method on file in your QuickTutor Account (unless you have previously removed the authorization to charge such Payment Method(s)) or by withholding such amounts from your future Payouts. Any funds collected by QuickTutor Payments will setoff the amount owed by you to QuickTutor and extinguish your obligation to QuickTutor.</li>
									<li>Any amount due to a Providing Tutor from a Purchasing Learner which QuickTutor collects as the Providing Tutor’s payment collection agent as further set out in Section 9 above.</li>
									<li>Taxes, where applicable and as set out in the QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>.</li>
									<li>Any amount paid through the Resolution Center in connection with your QuickTutor Account. QuickTutor Payments may do so by charging the Payment Method associated with the relevant Session, or any other Payment Method on file in your QuickTutor Account (unless you have previously removed the authorization to charge such Payment Method(s)), or by withholding the amount from your future Payouts.</li>
									<li>Any Violation Fees imposed pursuant to the QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a></li>
									<li>Fees improperly paid to you as a Tutor. If, as a Tutor, your Learner cancels a confirmed Session or QuickTutor decides that it is necessary to cancel a confirmed Session, and QuickTutor issues a refund to the Learner in accordance with any applicable cancellation policy, you agree that in the event you have already been paid, QuickTutor Payments will be entitled to recover the amount of any such refund from you, including by subtracting such refund amount out from any future Payouts due to you.</li>
								</ul>
								In addition to any amount due as outlined above, if there are delinquent amounts or chargebacks associated with your Payment Method or Payout Method, you may be charged fees that are incidental to our collection of these delinquent amounts and chargebacks. Such fees or charges may include collection fees, convenience fees or other third-party charges.
              </p>
              <p>
								9.3 Refunds <br/>
								Any refunds or credits due to a user pursuant to the QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a> will be initiated and remitted by QuickTutor Payments.
							</p>
              <p>	
                9.4 Payment Processing Errors <br/>
								We will take steps to rectify any payment processing errors that we become aware of. These steps may include crediting or debiting (as appropriate) the same Payout Method or Payment Method used for the original Payout to or payment by you, so that you end up receiving or
								paying the correct amount. This may be performed by QuickTutor Payments or a third party such as your financial institution.
              </p>	
							<p>
                9.5 Collections <br/>
								If QuickTutor Payments is unable to collect any amounts you owe under these Payments Terms, QuickTutor Payments may engage in collection efforts to recover such amounts from you. QuickTutor Payments will deem any owed amounts overdue when: (a) for authorized charges, ninety (90) days have elapsed after QuickTutor Payments first attempts to charge the User’s Payment Method or the associated services have been provided, whichever is later; and (b) for withholdings from a Tutor’s future Payouts, one hundred and eighty (180) days have elapsed after the adjustment is made to the Tutor’s account or the associated services have been provided, whichever is later. Any overdue amounts not collected within one hundred and eighty (180) days after they become overdue will be deemed to be in default. You hereby explicitly agree that all communication in relation to amounts owed will be made by electronic mail or by phone, as provided to QuickTutor and/or QuickTutor Payments by you. Such communication may be made by QuickTutor, QuickTutor Payments, or by anyone on their behalf, including but not limited to a third-party collection agent.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">10. Currency</strong><br />
							<p>
								QuickTutor Payments will process each transaction in United States Dollars.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">11. Abandoned Property</strong><br />
							<p>
								If we cannot initiate a Payout, refund, or pay other funds due to you for the relevant period of time set forth by Michigan law in its unclaimed property laws, we may process the funds due to you in accordance with our legal obligations, including by submitting such funds to the appropriate governing body as required by law.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">12. Prohibited Activities</strong><br />
							<p>
								You are solely responsible for compliance with any and all laws, rules, regulations, and Tax obligations that may apply to your use of the Payment Services. In connection with your use of the Payment Services, you may not and you agree that you will not and will not assist or enable others to:
								<ul>
									<li>breach or circumvent any applicable laws or regulations, agreements with third parties, third-party rights, or the QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>, <a href="/legal/privacy-policy" class="purple-text no-underline" target="_blank">Privacy Policy</a>, <a href="/community/community-guidelines" class="purple-text no-underline" target="_blank">Community Guidelines</a>, <a href="/community/support" class="purple-text no-underline" target="_blank">Non-Discrimination Policy</a>.</li>
									<li>use the Payment Services for any commercial or other purposes that are not expressly permitted by these Payments Terms;</li>
									<li>register or use any Payment Method or Payout Method with your QuickTutor Account that is not yours or you do not have authorization to use;</li>
									<li>avoid, bypass, remove, deactivate, impair, descramble, or otherwise circumvent any technological measure implemented by QuickTutor Payments or any of QuickTutor Payments’ providers or any other third party to protect the Payment Services;</li>
									<li>take any action that damages or adversely affects, or could damage or adversely affect, the performance or proper functioning of the Payment Services;</li>
									<li>attempt to decipher, decompile, disassemble, or reverse engineer any of the software used to provide the Payment Services; or</li>
									<li>violate or infringe anyone else’s rights or otherwise cause harm to anyone.</li>
								</ul>
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">13. Intellectual Property Ownership, Rights Notices</strong><br />
							<p>
								13.1 The Payment Services are protected by copyright, trademark, and other laws of the United States and foreign countries. You acknowledge and agree that the Payment Services, including all associated intellectual property rights, are the exclusive property of QuickTutor, QuickTutor Payments and its licensors. You will not remove, alter or obscure any copyright, trademark, service mark or other proprietary rights notices incorporated in or accompanying the Payment Services. All trademarks, service marks, logos, trade names, and any other proprietary designations of QuickTutor or QuickTutor Payments used on or in connection with the Payment Services are trademarks or registered trademarks of QuickTutor or QuickTutor Payments in the United States and abroad. Trademarks, service marks, logos, trade names, and any other proprietary designations of third parties used on or in connection with Payment Services are used for identification purposes only and may be the property of their respective owners.
							</p>
              <p>	
                13.2 You will not use, copy, adapt, modify, prepare derivative works based upon, distribute, license, sell, transfer, publicly display, publicly perform, transmit, broadcast, or otherwise exploit the Payment Services, except as expressly permitted in these Payments Terms. No licenses or rights are granted to you by implication or otherwise under any intellectual property rights owned or controlled by QuickTutor, QuickTutor Payments, or its licensors, except for the licenses and rights expressly granted in these Payments Terms.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">14. Feedback</strong><br />
							<p>
								We welcome and encourage you to provide feedback, comments, and suggestions for improvements to the Payment Services (“Feedback”). You may submit Feedback by emailing us, through the “Contact” section of the QuickTutor® Platform, or pursuant to Section 20 (“Contacting QuickTutor Payments”). Any Feedback you submit to us will be considered nonconfidential and non-proprietary to you. By submitting Feedback to us, you grant us a nonexclusive, worldwide, royalty-free, irrevocable, sub-licensable, perpetual license to use and publish those ideas and materials for any purpose, without compensation to you.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">14. Disclaimers</strong><br />
							<p>
								14.1 If you choose to use the Payment Services, you do so voluntarily and at your sole risk. To the maximum extent permitted by law, the Payment Services are provided “as is”, without warranty of any kind, either express or implied.
							</p>
              <p>
                14.2 Notwithstanding QuickTutor Payments’ appointment as the limited payment collection agent of Providing Tutors for the purposes of accepting payments from Purchasing Learners through the QuickTutor® Platform, QuickTutor Payments explicitly disclaims all liability for any act or omission of any User or other third party. QuickTutor Payments does not have any duties or obligations as agent for each Providing Tutor except to the extent expressly set forth in these Payments Terms, and any additional duties or obligations as may be implied by law are, to the maximum extent permitted by applicable law, expressly excluded.
							</p>
              <p>
                14.3 If we choose to conduct identity verification on any User, to the extent permitted by applicable law, we disclaim warranties of any kind, either express or implied, that such checks will identify prior misconduct by a User or guarantee that a User will not engage in misconduct in the future.
							</p>
              <p>
                14.4 The foregoing disclaimers apply to the maximum extent permitted by law. You may have other statutory rights or warranties which cannot lawfully be excluded. However, the duration of any statutorily required warranties shall be limited to the maximum extent (if any) permitted by law.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">15. Liability</strong><br />
							<p>
								You acknowledge and agree that, to the maximum extent permitted by law, the entire risk arising out of your access to and use of the Payment Services remains with you. If you permit or authorize another person to use your QuickTutor Account in any way, you are responsible for the actions taken by that person. Neither QuickTutor Payments nor any other party involved in creating, producing, or delivering the Payment Services will be liable for any incidental, special, exemplary, or consequential damages, including lost profits, loss of data or loss of goodwill, service interruption, computer damage or system failure or the cost of substitute products or services, or for any damages for personal or bodily injury or emotional distress arising out of or in connection with (i) these Payments Terms, (ii) from the use of or inability to use the Payment Services, or (iii) from any communications, interactions, or meetings with other Users or other persons with whom you communicate, interact, transact, or meet with as a result of your use of the Payment Services, whether based on warranty, contract, tort (including negligence), product liability, or any other legal theory, and whether or not QuickTutor Payments has been informed of the possibility of such damage, even if a limited remedy set forth herein is found to have failed of its essential purpose. Except for our obligations to pay amounts to applicable Providing Tutors pursuant to these Payments Terms, in no event will QuickTutor Payments’ aggregate liability arising out of or in connection with these Payments Terms and your use of the Payment Services including, but not limited to, from your use of or inability to use the Payment Services, exceed the amounts you have paid or owe for Sessions via the QuickTutor® Platform  as a Learner in the twelve (12) month period prior to the event giving rise to the liability, or if you are a Tutor, the amounts paid by QuickTutor Payments to you in the twelve (12) month period prior to the event giving rise to the liability, or one hundred U.S. dollars (US$100), if no such payments have been made, as applicable. The limitations of damages set forth above are fundamental elements
								of the basis of the bargain between QuickTutor Payments and you. Some jurisdictions do not allow the exclusion or limitation of liability for consequential or incidental damages, so the above limitation may not apply to you. If you reside outside of the U.S., this does not affect QuickTutor Payments’ liability for death or personal injury arising from its negligence, nor for fraudulent misrepresentation, misrepresentation as to a fundamental matter, or any other liability which cannot be excluded or limited under applicable law.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">16. Indemnification</strong><br />
							<p>
								You agree to release, defend (at QuickTutor Payments’ option), indemnify, and hold QuickTutor Payments and its affiliates and subsidiaries, and their officers, directors, employees, and agents, harmless from and against any claims, liabilities, damages, losses, and expenses, including, without limitation, reasonable legal and accounting fees, arising out of or in any way connected with (i) your breach of these Payments Terms; (ii) your improper use of the Payment Services; (iii) QuickTutor Payments’ Collection and Remittance of Occupancy Taxes; or (iv) your breach of any laws, regulations, or third-party rights.
							</p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">17. Termination, Suspension, and other Measures</strong><br />
							<p>
								17.1 You may terminate this Agreement at any time by sending us an email, or by following the termination procedures specified in the QuickTutor <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>. Terminating this Agreement will also serve as notice to cancel your QuickTutor Account pursuant to the QuickTutor Terms. If you cancel your QuickTutor Account as a Tutor, QuickTutor Payments will provide a full refund to any Learners with confirmed Session(s). If you cancel your QuickTutor Account as a Learner, QuickTutor Payments will not initiate a refund for any confirmed Session(s) based on the Tutor’s cancellation policy.
							</p>
              <p>
                17.2 Without limiting our rights specified below, QuickTutor Payments may terminate this Agreement for convenience at any time by giving you thirty (30) days' notice via email to your registered email address.
							</p>
              <p>
                17.3 QuickTutor Payments may immediately, without notice terminate this Agreement if (i) you have materially breached your obligations under this Agreement; (ii) you have provided inaccurate, fraudulent, outdated, or incomplete information; (iii) you have violated applicable laws, regulations, or third-party rights; or (iv) QuickTutor Payments believes in good faith that such action is reasonably necessary to protect other Users, QuickTutor, QuickTutor Payments, or third parties (for example in the case of fraudulent behavior of a User).
							</p>
              <p>
                17.4 In addition, QuickTutor Payments may limit or temporarily or permanently suspend your use of or access to the Payment Services (i) to comply with applicable law, or the order or request of a court, law enforcement, or other administrative agency or governmental body, or if (ii) you have breached these Payments Terms, the <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">QuickTutor Terms</a>, applicable laws, regulations or third-party rights, (iii) you have provided inaccurate, fraudulent, outdated, or incomplete information regarding a Payment Method or Payout Method, or (iv) QuickTutor Payments believes in good faith that such action is reasonably necessary to protect the personal safety or property of QuickTutor, its Users, QuickTutor Payments, or third parties, or to prevent fraud or other illegal activity.
							</p>
              <p>
                17.5 In case of non-material breaches and where appropriate, you will be given notice of any measure by QuickTutor Payments and an opportunity to resolve the issue to QuickTutor Payments' reasonable satisfaction.
							</p>
              <p>
                17.6 If you are a Tutor and we take any of the measures described in this Section we may refund your Learners in full for any and all confirmed Sessions, irrespective of preexisting cancellation policies, and you will not be entitled to any compensation for pending or confirmed Sessions that were cancelled.
              </p>
              <p>
                17.7 If your access to or use of the Payment Services has been limited or this Agreement has been terminated by us, you may not register a new QuickTutor Account or attempt to access and use the Payment Services through other an QuickTutor Account of another User.
              </p>
              <p>
                17.8 If you or we terminate this Agreement, the clauses of these Payments Terms that reasonably should survive termination of these Payments Terms will remain in effect.
							</p>
						</div>
						<div class="legal-section">
							<strong class="legal-subheader">18. Applicable Law and Jurisdiction</strong><br />
							<p>
								If you are contracting with QuickTutor Payments US, these Payments Terms will be interpreted in accordance with the laws of the State of Michigan and the United States of America, without regard to conflict-of-law provisions. Judicial proceedings (other than small claims actions) that are excluded from the Arbitration Agreement in Section 19 must be brought in state or federal court in Oakland County, Michigan, unless we both agree to some other location. You and we both consent to venue and personal jurisdiction in Oakland County, Michigan.
							</p>
						</div>
						<div class="legal-section">
		        	<strong class="legal-subheader">19. Dispute Resolution and Arbitration Agreement</strong><br />
							<p>
								19.1 This Dispute Resolution and Arbitration Agreement shall apply if you (i) are contracting with QuickTutor Payments US; or (ii) bring any claim against any QuickTutor Payments entity in the United States.
							</p>
              <p>	
                19.2 Overview of Dispute Resolution Process. QuickTutor Payments is committed to participating in a consumer-friendly dispute resolution process. To that end, these Payments Terms provide for a two-part process for individuals to whom Section 19.1 applies: (1) an informal negotiation directly with QuickTutor’s customer service team, and (2) a binding arbitration administered by the American Arbitration Association (“AAA”) using its specially designed Consumer Arbitration Rules (as modified by this Section 19 and except as provided in Section 19.6). Specifically, the Consumer Arbitration Rules provide:
								<ul>
									<li>Claims can be filed with AAA online (<a href="https://www.adr.org" class="purple-text no-underline" target="_blank">www.adr.org</a>);</li>
									<li>Arbitrators must be neutral and no party may unilaterally select an arbitrator;</li>
									<li>Arbitrators must disclose any bias, interest in the result of the arbitration, or relationship with any party;</li>
									<li>Parties retain the right to seek relief in small claims court for certain claims, at their option;</li>
									<li>The initial filing fee for the consumer is capped at $200;</li>
									<li>The consumer gets to elect the hearing location and can elect to participate live, by phone, video conference, or, for claims under $25,000, by the submission of documents;</li>
									<li>The arbitrator can grant any remedy that the parties could have received in court to resolve the party’s individual claim.</li>
								</ul>
              </p>
							<p>
                19.3 Pre-Arbitration Dispute Resolution and Notification. Prior to initiating an arbitration, you and QuickTutor Payments each agree to notify the other party of the dispute and attempt to negotiate an informal resolution to it first. We will contact you at the email address you have provided to us; you can contact QuickTutor’s customer service team by emailing us. If after a good faith effort to negotiate one of us feels the dispute has not and cannot be resolved informally, the party intending to pursue arbitration agrees to notify the other party via email prior to initiating the arbitration. In order to initiate arbitration, a claim must be filed with the AAA and the written Demand for Arbitration (available at <a href="https://www.adr.org" class="purple-text no-underline" target="_blank">www.adr.org</a>) provided to the other party, as specified in the AAA Rules.
              </p>	
							<p>
                19.4 Agreement to Arbitrate. You and QuickTutor Payments mutually agree that any dispute, claim or controversy arising out of or relating to these Payments Terms or the breach, termination, enforcement or interpretation thereof, or to the use of the Payment Services (collectively, “Disputes”) will be settled by binding arbitration (the “Arbitration Agreement”). If there is a dispute about whether this Arbitration Agreement can be enforced or applies to our Dispute, you and QuickTutor Payments agree that the arbitrator will decide that issue.
              </p>	
							<p>
                19.5 Exceptions to Arbitration Agreement. You and QuickTutor Payments each agree that the following claims are exceptions to the Arbitration Agreement and will be brought in a judicial proceeding in a court of competent jurisdiction: (i) Any claim related to actual or threatened infringement, misappropriation or violation of a party’s copyrights, trademarks, trade secrets, patents, or other intellectual property rights; (ii) Any claim seeking emergency injunctive relief based on exigent circumstances (e.g., imminent danger or commission of a crime, hacking, cyber-attack).
              </p>	
							<p>
                19.6 Arbitration Rules and Governing Law. This Arbitration Agreement evidences a transaction in interstate commerce and thus the Federal Arbitration Act governs the interpretation and enforcement of this provision. The arbitration will be administered by AAA in accordance with the Consumer Arbitration Rules and/or other AAA arbitration rules determined to be applicable by the AAA (the “AAA Rules“) then in effect, except as modified here. The AAA Rules are available at <a href="https://www.adr.org" class="purple-text no-underline" target="_blank">www.adr.org</a> or by calling the AAA at 1–800–778–7879.
              </p>	
							<p>
                19.7 Modification to AAA Rules - Arbitration Hearing/Location. In order to make the arbitration most convenient to you, QuickTutor Payments agrees that any required arbitration hearing may be conducted, at your option: (a) in Oakland County Michigan; (b) in any other location to which you and QuickTutor Payments both agree; (c) via phone or video conference; or (d) for any claim or counterclaim under $25,000, by solely the submission of documents to the arbitrator.
              </p>	
							<p>
                19.8 Modification of AAA Rules - Attorney’s Fees and Costs. You and QuickTutor Payments agree that QuickTutor Payments will be responsible for payment of the balance of any initial filing fee under the AAA Rules in excess of $200 for claims of $75,000 or less. You may be entitled to seek an award of attorney fees and expenses if you prevail in arbitration, to the extent provided under applicable law and the AAA rules. Unless the arbitrator determines that your claim was frivolous or filed for the purpose of harassment, QuickTutor Payments agrees it will not seek, and hereby waives all rights it may have under applicable law or the AAA rules, to recover attorneys’ fees and expenses if it prevails in arbitration.
              </p>	
							<p>
                19.9 Arbitrator’s Decision. The arbitrator’s decision will include the essential findings and conclusions upon which the arbitrator based the award. Judgment on the arbitration award may be entered in any court with proper jurisdiction. The arbitrator may award declaratory or injunctive relief only on an individual basis and only to the extent necessary to provide relief warranted by the claimant’s individual claim.
              </p>	
							<p>
                19.10 Jury Trial Waiver. You and QuickTutor Payments acknowledge and agree that we are each waiving the right to a trial by jury as to all arbitrable Disputes.
              </p>	
							<p>
                19.11 No Class Actions or Representative Proceedings. You and QuickTutor Payments acknowledge and agree that we are each waiving the right to participate as a plaintiff or class User in any purported class action lawsuit, class-wide arbitration, private attorneygeneral action, or any other representative proceeding as to all Disputes. Further, unless you and QuickTutor Payments both otherwise agree in writing, the arbitrator may not consolidate more than one party’s claims and may not otherwise preside over any form of any class or representative proceeding. If this paragraph is held unenforceable with respect to any Dispute, then the entirety of the Arbitration Agreement will be deemed void with respect to such Dispute.
              </p>	
							<p>
                19.12 Severability. Except as provided in Section 19.11, in the event that any portion of this Arbitration Agreement is deemed illegal or unenforceable, such provision shall be severed and the remainder of the Arbitration Agreement shall be given full force and effect.
              </p>	
							<p>
                19.13 Changes. Notwithstanding the provisions of Section 3 (“Modification of these Payments Terms”), if QuickTutor Payments changes this Section 19 (“Dispute Resolution and Arbitration Agreement”) after the date you last accepted these Payments Terms (or accepted any subsequent changes to these Payments Terms), you may reject any such change by sending us written notice (including by email) within thirty (30) days of the date such change became effective, as indicated in the “Last Updated” date above or in the date of QuickTutor Payments’ email to you notifying you of such change. By rejecting any change, you are agreeing that you will arbitrate any Dispute between you and QuickTutor Payments in accordance with the provisions of the “Dispute Resolution” section as of the date you last accepted these Payments Terms (or accepted any subsequent changes to these Payments Terms).
              </p>	
							<p>
                19.14 Survival. Except as provided in Section 19.12 and subject to Section 17.8, this Section 19 will survive any termination of these Payments Terms and will continue to apply even if you stop using the Payment Services or terminate your QuickTutor Account.
              </p>
						</div>
						<div class="legal-section">
			        <strong class="legal-subheader">20. General Provisions</strong><br />
							<p>
								20.1 Except as they may be supplemented by additional terms and conditions, policies, guidelines, or standards, these Payments Terms constitute the entire Agreement between QuickTutor Payments and you regarding the subject matter hereof, and supersede any and all prior oral or written understandings or agreements between QuickTutor Payments and you regarding the Payment Services.
							</p>
              <p>
                20.2 No joint venture, partnership, employment, or agency relationship exists between you or QuickTutor Payments as a result of this Agreement or your use of the Payment Services.
							</p>
              <p>
                20.3 If any provision of these Payments Terms is held to be invalid or unenforceable, such provision will be struck and will not affect the validity and enforceability of the remaining provisions.
							</p>
              <p>
                20.4 QuickTutor Payments’ failure to enforce any right or provision in these Payments Terms will not constitute a waiver of such right or provision unless acknowledged and agreed to by us in writing. Except as expressly set forth in these Payments Terms, the exercise by either party of any of its remedies under these Payments Terms will be without prejudice to its other remedies under these Payments Terms or otherwise permitted under law.
							</p>
              <p>
                20.5 You may not assign, transfer, or delegate this Agreement and your rights and obligations hereunder without QuickTutor Payments’ prior written consent. QuickTutor Payments may without restriction assign, transfer, or delegate this Agreement and any rights and obligations, at its sole discretion. Your right to terminate this Agreement at any time remains unaffected.
							</p>
              <p>
                20.6 This Agreement does not and is not intended to confer any rights or remedies upon any person other than the parties. Notwithstanding the foregoing, the parties agree that the payment card networks are third-party beneficiaries of this Agreement for purposes of enforcing provisions related to payments, but that their consent or agreement is not necessary for any changes or modifications to this Agreement.
              </p>
              <p>
                20.7 Unless specified otherwise, any notices or other communications permitted or required under this Agreement, will be in writing and given by QuickTutor Payments via email, QuickTutor® Platform notification, or messaging service. For notices made to Users the date of receipt will be deemed the date on which QuickTutor transmits the notice.
							</p>
						</div>
	        </article>
        </div>

        <Footer />
      </div>
    )
  }

}
