import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import { setPageView } from '../../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: "Privacy Policy - QuickTutor",
  description: "This Privacy Policy describes how we collect, use, process, and disclose your information, including personal information, in conjunction with your access to and use of the QuickTutor® Platform and the Payment Services."
}


export default class Privacy extends Component {
  componentDidMount() {
    setPageView('/legal/privacy-policy');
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
          <span class="display-inline-block">Privacy Policy</span>
        </h1>
        <p>
          <strong>Effective January 2020</strong>
          <br /><br />
          <p>
            Thank you for using QuickTutor®!
          </p>
          <p>
            This Privacy Policy describes how we collect, use, process, and disclose your information, including personal information, in conjunction with your access to and use of the QuickTutor® Platform and the Payment Services.<br />
            If you see an undefined term in this Privacy Policy (such as “User” “Learner” or “QuickTutor® Platform”), it has the same definition as in our <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use.</a>
          </p>
          <p>
            When this policy mentions “QuickTutor,” “we,” “us,” or “our,” it refers to the QuickTutor company that is responsible for your information under this Privacy Policy (the “<strong>Data Controller</strong>”).
          </p>
        </p>

        <ul>
          <li>If your Country of Residence is the United States, the Data Controller is QuickTutor, LLC.</li>
        </ul>

        <div id="section-1" class="legal-section">
          <p>
            <strong class="legal-header">1. INFORMATION WE COLLECT</strong>
            <br /><br />
            There are three general categories of information we collect.
            <br /><br />
            <strong class="legal-subheader">1.1 Information You Give to Us.</strong>
            <br /><br />
            1.1.1 Information that is necessary for the use of the QuickTutor® Platform.<br /><br />
            We ask for and collect the following personal information about you when you use the QuickTutor® Platform. This information is necessary for the adequate performance of the contract between you and us and to allow us to comply with our legal obligations. Without it, we may not be able to provide you with all the requested services.
          </p>

          <ul>
            <li><strong>Account Information.</strong> When you sign up for an QuickTutor Account, we require certain information such as your phone number first name, last name, email address, and date of birth.</li>
            <li><strong>Profile and Session Information.</strong> To use certain features of the QuickTutor® Platform (such as connecting with Tutors and requesting a Session), we may ask you to provide additional information, which may include your address, phone number, and a profile picture.</li>
            <li><strong>Payment Information.</strong> To use certain features of the QuickTutor® Platform (such as connecting with Tutors and requesting a Session), we may require you to provide certain financial information (like your bank account or credit card information) in order to facilitate the processing of automatic payments (via QuickTutor Payments).</li>
            <li><strong>Communications with QuickTutor and other Users.</strong> When you communicate with QuickTutor or use the QuickTutor® Platform to communicate with other Users, we collect information about your communication and any information you choose to provide. We collect this information for research in ways that help us keep the QuickTutor community safe, like to understand and prevent bullying, harassment, or inappropriate behavior</li>
          </ul>

          <p>1.1.2 Information you choose to give us.<br /><br />
          You may choose to provide us with additional personal information in order to obtain a better user experience when using QuickTutor® Platform. This additional information will be processed based on your consent.</p>
          <ul>
          <li><strong>Additional Profile Information.</strong> You may choose to provide additional information as part of your QuickTutor profile (such as preferred language(s), location, and a personal description). Some of this information as indicated in your Account settings is part of your public profile page and will be publicly visible to others.</li>
          <li><strong>Address Book Contact Information.</strong> You may choose to import your address book contacts or enter your contacts’ information manually to access certain features of the QuickTutor® Platform, like inviting them to use QuickTutor.</li>
          <li><strong>Other Information.</strong> You may otherwise choose to provide us information when you fill in a form, conduct a search, update or add information to your QuickTutor Account, respond to surveys, post to community forums, participate in promotions, or use other features of the QuickTutor® Platform. We also collect information from your device, like how you tap, scroll, and refresh certain QuickTutor features, which can help us distinguish humans from bots and detect fraudulent accounts.</li>
          </ul>

          <p>1.1.3 Information that is necessary for the use of the Payment Services.
            <br /><br />
            The Payments Services Provider needs to collect the following information, as it is necessary for the adequate performance of the contract with you and to comply with applicable law (such as anti-money laundering regulations). Without it, you will not be able to use Payment Services:
          </p>

          <ul>
            <li><strong>Payment Information.</strong> When you use the Payment Services, the Payments data controller requires certain financial information (like your bank account or credit card information) in order to process payments and comply with applicable law.</li>
          </ul>

          <p>
            <strong class="legal-subheader">1.2 Information We Automatically Collect from Your Use of the QuickTutor® Platform and Payment Services.</strong>
            <br /><br />
            When you use the QuickTutor® Platform and the Payment Services, we automatically collect information, including personal information, about the services you use and how you use them. This information is necessary for the adequate performance of the contract between you and us, to enable us to comply with legal obligations and given our legitimate interest in being able to provide and improve the functionalities of the QuickTutor® Platform and Payment Services.
          </p>

          <ul>
            <li><strong>Geo-location Information.</strong> When you use certain features of the QuickTutor® Platform, we may collect information about your precise or approximate location as determined through data such as your IP address or mobile device’s GPS to offer you an improved user experience. Most mobile devices allow you to control or disable the use of location services for applications in the device’s settings menu. QuickTutor may also collect this information even when you are not using the app if this connection is enabled through your settings or device permissions.</li>
            <li><strong>Usage Information.</strong> We collect information about your interactions with the QuickTutor® Platform such as the pages or content you view, your searches for Sessions, Sessions you have made, and other actions on the QuickTutor® Platform.</li>
            <li><strong>Log Data and Device Information.</strong> We automatically collect log data and device information when you access and use the QuickTutor® Platform. That information includes, among other things: details about how you’ve used the QuickTutor® Platform (including if you clicked on links to third party applications), IP address, access dates and times, hardware and software information, device information, device event information, unique identifiers, crash data, cookie data, and the pages you’ve viewed or engaged with before or after using the QuickTutor® Platform.</li>
            <li><strong>Cookies and Similar Technologies.</strong> We use cookies and other similar technologies, such as web beacons, pixels, and mobile identifiers. We may also allow our business partners to use these tracking technologies on the QuickTutor® Platform, or engage others to track your behavior on our behalf. While you may disable the usage of cookies through your browser settings, the QuickTutor® Platform currently does not respond to a “Do Not Track” signal in the HTTP header from your browser or mobile application due to lack of standardization regarding how that signal should be interpreted.
            </li>
            <li><strong>Payment Transaction Information.</strong> QuickTutor Payments collects information related to your payment transactions through the QuickTutor® Platform, including the payment instrument used, date and time, payment amount, payment instrument expiration date and billing postcode, PayPal email address, IBAN information, your address and other related transaction details. This information is necessary for the adequate performance of the contract between you and QuickTutor Payments and to allow the provision of the Payment Services.</li>
          </ul>

          <p>
            <strong class="legal-subheader">1.3 Information We Collect from Third Parties.</strong>
            <br /><br />
            QuickTutor and QuickTutor Payments may collect information, including personal information, that others provide about you when they use the QuickTutor® Platform and the Payment Services, or obtain information from other sources and combine that with information we collect through the QuickTutor® Platform and the Payment Services. We do not control, supervise or respond for how the third parties providing your information process your personal data, and any information request regarding the disclosure of your personal information to us should be directed to such third parties.
          </p>

          <ul>
            <li><strong>Third-Party Services.</strong> If you link, connect, or login to your QuickTutor Account with a third-party service (e.g. Google, Facebook, WeChat), the third-party service may send us information such as your registration and profile information from that service. This information varies and is controlled by that service or as authorized by you via your privacy settings at that service.</li>
            <li><strong>Your Ratings and Reviews.</strong> If someone has rated you or written a review for you, it will be published on your QuickTutor public profile page without your consent.</li>
            <li><strong>Background Information.</strong> For Users in the United States, to the extent permitted by applicable laws, QuickTutor and QuickTutor Payments may obtain reports from public records of criminal convictions or sex offender registrations.</li>
            <li><strong>Other Sources.</strong> To the extent permitted by applicable law, we may receive additional information about you, such as demographic data or fraud detection information, from third party service providers and/or partners, and combine it with information we have about you. For example, we may receive background check results (with your consent where required) or fraud warnings from service providers like identity verification services for our fraud prevention and risk assessment efforts. We may receive information about you and your activities on and off the QuickTutor® Platform through partnerships, or about your experiences and interactions from our partner ad networks.</li>
          </ul>

        </div>

        <div id="section-2" class="legal-section">
          <p>
            <strong class="legal-header">2. HOW WE USE INFORMATION WE COLLECT</strong>
            <br /><br />
            We use, store, and process information, including personal information, about you to provide, understand, improve, and develop the QuickTutor® Platform, create and maintain a trusted and safer environment and comply with our legal obligations.<br /><br />
            <strong class="legal-subheader">2.1 Provide, Improve, and Develop the QuickTutor® Platform.</strong>
          </p>

          <ul>
            <li>Enable you to access and use the QuickTutor® Platform.</li>
            <li>Enable you to communicate with other Users.</li>
            <li>Operate, protect, improve, and optimize the QuickTutor® Platform and experience, such as by performing analytics and conducting research.</li>
            <li>Provide customer service.</li>
            <li>Send you service or support messages, updates, security alerts, and account notifications.</li>
            <li>If you provide us with your contacts’ information, we may process this information: (i) to facilitate your referral invitations, (ii) send your requests for references, (iii) for fraud detection and prevention, and (iv) for any purpose you authorize at the time of collection.</li>
            <li>To operate, protect, improve, and optimize the QuickTutor® Platform and experience, and personalize and customize your experience (such as making Session suggestions or ranking search results), we conduct profiling based on your interactions with the QuickTutor® Platform, your search and Session history, your profile information and preferences, and other content you submit to the QuickTutor® Platform.</li>
          </ul>

          <p>
            We process this information given our legitimate interest in improving the QuickTutor® Platform and our Users’ experience with it, and where it is necessary for the adequate performance of the contract with you.
            <br /><br />

          <strong class="legal-subheader">2.2 Create and Maintain a Trusted and Safer Environment.</strong></p>
          <ul>
            <li>Detect and prevent fraud, spam, abuse, security incidents, and other harmful activity.</li>
            <li>Conduct security investigations and risk assessments.</li>
            <li>Verify or authenticate information or identifications provided by you (such as to verify your address or compare your identification photo to another photo you provide).</li>
            <li>Conduct checks against databases and other information sources, including background or police checks, to the extent permitted by applicable laws and with your consent where required.</li>
            <li>Comply with our legal obligations.</li>
            <li>Resolve any disputes with any of our Users and enforce our agreements with third parties.</li>
            <li>Enforce our <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>, Community Guidelines, Non-Discrimination Policies, and other policies.</li>
            <li>In connection with the activities above, we may conduct profiling based on your interactions with the QuickTutor® Platform, your profile information and other content you submit to the QuickTutor® Platform, and information obtained from third parties. In limited cases, automated processes may restrict or suspend access to the QuickTutor® Platform if such processes detect a User or activity that we think poses a safety or other risk to the QuickTutor® Platform, other Users, or third parties.</li>
          </ul>
          <p>We process this information given our legitimate interest in protecting the QuickTutor® Platform, to measure the adequate performance of our contract with you, and to comply with applicable laws.<br /><br />

          <strong class="legal-subheader">2.3 Provide, Personalize, Measure, and Improve our Advertising and Marketing.</strong></p>
          <ul>
            <li>Send you promotional messages, marketing, advertising, and other information that may be of interest to you based on your preferences (including information about QuickTutor or partner campaigns and services) and social media advertising through social media platforms such as Facebook or Google).</li>
            <li>Personalize, measure, and improve our advertising.</li>
            <li>Administer referral programs, rewards, surveys, sweepstakes, contests, or other promotional activities or events sponsored or managed by QuickTutor or its third-party partners.</li>
            <li>Conduct profiling on your characteristics and preferences (based on the information you provide to us, your interactions with the QuickTutor® Platform, information obtained from third parties, and your search and Session history) to send you promotional messages, marketing, advertising and other information that we think may be of interest to you.</li>
          </ul>

          <p>
            We will process your personal information for the purposes listed in this section given our legitimate interest in undertaking marketing activities to offer you products or services that may be of your interest. You can opt-out of receiving marketing communications from us by following the unsubscribe instructions included in our marketing communications or changing your notification settings within your QuickTutor Account.
            <br /><br />

          <strong class="legal-subheader">2.4 How the Payments Data Controller uses the Information Collected.</strong></p>
          <ul>
            <li>Enable you to access and use the Payment Services.</li>
            <li>Detect and prevent fraud, abuse, security incidents, and other harmful activity.</li>
            <li>Conduct security investigations and risk assessments.</li>
            <li>Conduct checks against databases and other information sources.</li>
            <li>Comply with legal obligations (such as anti-money laundering regulations).</li>
            <li>Enforce payment terms and other payment policies.</li>
            <li>With your consent, send you promotional messages, marketing, advertising, and other information that may be of interest to you based on your preferences.</li>
          </ul>

          The Payments Data Controller processes this information given its legitimate interest in improving the Payment Services and its users’ experience with it, and where it is necessary for the adequate performance of the contract with you and to comply with applicable laws.
          <br />
          <br />

        </div>

          <div id="section-3" class="legal-section">
              <strong class="legal-header">3. SHARING &amp; DISCLOSURE</strong>
              <br /><br />

              <strong class="legal-subheader">3.1 With Your Consent.</strong>
              <br /><br />

            Where you have provided consent, we share your information, including personal information, as described at the time of consent, such as when you authorize a third-party application or website to access your QuickTutor Account or when you participate in promotional activities conducted by QuickTutor partners or third-parties.
            <br /><br />
            <strong class="legal-subheader">3.2 Sharing between Users.</strong><br /><br />
            To help facilitate Sessions or other interactions between Users, we may need to share certain information, including personal information, with other Users, as it is necessary for the adequate performance of the contract between you and us, as follows:

            <ul>
              <li>
                When a Learner attempts to connect with a Tutor, certain information is shared with the Tutor including Learner’s first name, learner profile, profile statistics, learner rating, profile pictures, biography and other profile information. However, unless a Student sends a connection request their profile is kept completely private.
                Tutors cannot search for Learners in anyway and Tutors cannot connect to Learner unless the Student first sends a connection request.
              </li>
            </ul>

            <ul>
              <li>
                When a Tutor completes their profile first name, profile statistics, ratings and reviews, profile pictures, biography and the entirety of the Tutor’s profile is available for any and all QuickTutor Learners to view. Learners who search a subject that a Tutor has listed on their Tutror profile can view such Tutor’s profile at any time.
              </li>
            </ul>

              <ul>
                <li>However, Learners will not be able to freely message a Tutor until they have accepted Learner’s initial connection request. Once accepted, Learners will be able to message the Tutor as much as they’d like and send Session requests.</li>
                <li>We don’t share your billing and payout information with other Users.</li>
              </ul>

            <br />

              <strong class="legal-subheader">3.3 Profiles, Sessions, and other Public Information.</strong><br /><br />
            The QuickTutor® Platform lets you publish information, including personal information, that is visible to the general public. For example:

              <ul>
                <li>Parts of your public profile page, such as your first name, your description, and city, are publicly visible to others.</li>
                <li>Session pages are publicly visible and include information such as the approximate location (neighborhood and city) or precise location (where you have provided your consent), Session description, calendar availability, your public profile photo, aggregated demand information (like page views over a period of time), and any additional information you choose to share.</li>
                <li>After completing a Session, Learners and Tutors may write Reviews and rate each other. Reviews and Ratings are a part of your public profile page and may also be surfaced elsewhere on the QuickTutor® Platform (such as the Session page).</li>
                <li>If you submit content in a community or discussion forum, blog or social media post, or use a similar feature on the QuickTutor® Platform, that content is publicly visible.</li>
              </ul>
            <p>
              Based on our legitimate interest to promote the QuickTutor® Platform we may display parts of the QuickTutor® Platform (e.g., your Sessions page) on sites operated by QuickTutor’s business partners, using technologies such as widgets or APIs. If your Sessions are displayed on a partner’s site, information from your public profile page may also be displayed.
            </p>
            <p>
              Information you share publicly on the QuickTutor® Platform may be indexed through third party search engines. In some cases, you may opt-out of this feature in your Account settings. If you change your settings or your public-facing content, these search engines may not update their databases. We do not control the practices of third party search engines, and they may use caches containing your outdated information.
            </p>
            <br />

            <strong class="legal-subheader">3.4 Compliance with Law, Responding to Legal Requests, Preventing Harm and Protection of our Rights.</strong>
            <p>
              QuickTutor and Payment Services may disclose your information, including personal information, to courts, law enforcement or governmental authorities, or authorized third parties, if and to the extent we are required or permitted to do so by law or if such disclosure is reasonably necessary: (i) comply with our legal obligations, (ii) to comply with legal process and to respond to claims asserted against QuickTutor, (iii) to respond to verified requests relating to a criminal investigation or alleged or suspected illegal activity or any other activity that may expose us, you, or any other of our users to legal liability, (iv) to enforce and administer our <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>, <a href="/community/community-guidelines" class="purple-text no-underline" target="_blank">Community Guidelines</a>, <a href="/community/support" class="purple-text no-underline" target="_blank">Non-Discrimination Policies</a>, the payment terms, or <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">other</a> agreements with Users, or (v) to protect the rights, property or personal safety of QuickTutor, its employees, its Users, or members of the public.<br />
              Where appropriate, we may notify Users about legal requests unless: (i) providing notice is prohibited by the legal process itself, by court order we receive, or by applicable law, or (ii) we believe that providing notice would be futile, ineffective, create a risk of injury or bodily harm to an individual or group, or create or increase a risk of fraud upon QuickTutor’s property, its Users and the QuickTutor® Platform.
              In instances where we comply with legal requests without notice for these reasons, we will attempt to notify that User about the request after the fact where appropriate and where we determine in good faith that we are no longer prevented from doing so.
            </p>
            <br />

            <strong class="legal-subheader">3.5 Service Providers.</strong>
            <br /><br />
            <p>
              QuickTutor and QuickTutor Payments uses a variety of third party service providers to help us provide services related to the QuickTutor® Platform and the Payment Services. Service providers may be located inside or outside of the European Economic Area (“<strong>EEA</strong>”). In particular, our service providers are based in Europe, India, Asia Pacific and North and South America.
            </p>
            <p>
              For example, service providers may help us: (i) verify your identity or authenticate your identification documents, (ii) check information against public databases, (iii) conduct background or police checks, fraud prevention, and risk assessment, (iv) perform product development, maintenance and debugging, (v) allow the provision of the QuickTutor Services through third party platforms and software tools (e.g. through the integration with our APIs), or (vi) provide customer service, advertising, or payments services. These providers have limited access to your information to perform these tasks on our behalf and are contractually bound to protect and to use it only for the purposes for which it was disclosed and consistent with this Privacy Policy.
            </p>
            <p>
            QuickTutor and the QuickTutor Payments will need to share your information, including personal information, in order to ensure the adequate performance of our contract with you.
            </p>
            <br />

            <strong class="legal-subheader">3.6 Corporate Affiliates.</strong>
            <br /><br />
            To enable or support us in providing the QuickTutor® Platform and the Payment Services, we may share your information, including personal information, within our corporate family of companies (both financial and non-financial entities) that are related by common ownership or control.
            <br /><br />

            <strong class="legal-subheader">3.7 Social Media Platforms.</strong>
            <br />
            <p>
              Where permissible according to applicable law we may use certain limited personal information about you, such as your email address, to hash it and to share it with social media platforms, such as Facebook or Google, to generate leads, drive traffic to our websites or otherwise promote our products and services or the QuickTutor® Platform. These processing activities are based on our legitimate interest in undertaking marketing activities to offer you products or services that may be if your interest.
            </p>
            <p>
              The social media platforms with which we may share your personal data are not controlled or supervised by QuickTutor. Therefore, any questions regarding how your social media platform service provider processes your personal data should be directed to such provider.
            </p>
            <p>
              Please note that you may, at any time ask QuickTutor to cease processing your data for these direct marketing purposes by sending an e-mail to <a href="mailto:opt-out@quicktutor.com" class="purple-text no-underline">opt-out@QuickTutor.com</a>.
            </p>

            <strong class="legal-subheader">3.9 Government Registration.</strong><br /><br />
            In jurisdictions where QuickTutor facilitates or requires a registration, notification, permit, or license application of a Tutor with a local governmental authority through the QuickTutor® Platform in accordance with local law, we may share information of participating Tutors with the relevant authority, both during the application process and, if applicable, periodically thereafter, such as the Tutor’s full name and contact details, tax identification number, and Session details.<br /><br />

            <strong class="legal-subheader">3.10 Business Transfers.</strong><br /><br />
            If QuickTutor undertakes or is involved in any merger, acquisition, reorganization, sale of assets, bankruptcy, or insolvency event, then we may sell, transfer or share some or all of our assets, including your information in connection with such transaction or in contemplation of such transaction (e.g., due diligence). In this event, we will notify you before your personal information is transferred and becomes subject to a different privacy policy.<br /><br />

              <strong class="legal-subheader">3.11 Aggregated Data.</strong>
              <br /><br />
              We may also share aggregated information (information about our users that we combine together so that it no longer identifies or references an individual user) and other anonymized information for regulatory compliance, industry and market analysis, demographic profiling, marketing and advertising, and other business purposes.
              <br /><br />

            </div>

            <div class="section-4" class="legal-section">

              <strong class="legal-header">4. OTHER IMPORTANT INFORMATION</strong>
              <br /><br />

              <strong class="legal-subheader">4.1 Analyzing your Communications.</strong>
              <p>
              We may review, scan, or analyze y our communications on the QuickTutor® Platform for fraud prevention, risk assessment, regulatory compliance, investigation, product development, research, and customer support purposes. For example, as part of our fraud prevention efforts, we scan and analyze messages to mask contact information and references to other websites. In some cases, we may also scan, review, or analyze messages to debug, improve, and expand product offerings.
              We use automated methods where reasonably possible.
              However, occasionally we may need to manually review some communications, such as for fraud investigations and customer support, or to assess and improve the functionality of these automated tools.
              We will not review, scan, or analyze your communications to send third party marketing messages to you, and we will not sell reviews or analyses of these communications.
              </p>
              <p>
                These activities are carried out based on QuickTutor’s legitimate interest in ensuring compliance with applicable laws and our <a href="/legal/terms-of-service" class="purple-text no-underline" target="_blank">Service Terms of Use</a>, Community Guidelines, and Non- Discrimination Policies, preventing fraud, promoting safety, and improving and ensuring the adequate performance of our services.
              </p>

              <strong class="legal-subheader">4.2 Linking Third Party Accounts.</strong>
              <br /><br />
              You may link your QuickTutor Account with your account at a third party social networking service.  When you create this link:

            <ul>
              <li>some of the information you provide to us from the linking of your accounts may be published on your QuickTutor Account profile;</li>
              <li>your activities on the QuickTutor® Platform may be displayed to your friends on the QuickTutor® Platform and/or that third party site;</li>
              <li>a link to your public profile on that third party social networking service may be included in your QuickTutor public profile;</li>
              <li>other QuickTutor users may be able to see any common friends that you may have with them, or that you are a friend of their friend if applicable;</li>
              <li>other QuickTutor users may be able to see any schools, hometowns or other groups you have in common with them as listed on your linked social networking service;</li>
              <li>the information you provide to us from the linking of your accounts may be stored, processed and transmitted for fraud prevention and risk assessment purposes; and</li>
              <li>the publication and display of information that you provide to QuickTutor through this linkage is subject to your settings and authorizations on the QuickTutor® Platform and the third party site.</li>
            </ul>

              We only collect your information from linked third party accounts to the extent necessary to ensure the adequate performance of our contract with you, or to ensure that we comply with applicable laws, or with your consent.
              <br /><br />

              <strong class="legal-subheader">4.3 Google Maps/Earth.</strong>
              <br /><br />
              Parts of the QuickTutor® Platform use Google Maps/Earth services, including the Google Maps API(s). Use of Google Maps/Earth is subject to <a href="http://www.google.com/intl/en_us/help/terms_maps.html" class="purple-text no-underline" target="_blank">Google Maps/Earth Additional Terms of Use</a> and the <a href="http://www.google.com/privacy.html" class="purple-text no-underline" target="_blank">Google Privacy Policy</a>.
              <br /><br />

            </div>

            <div id="section-5" class="legal-section">

              <strong class="legal-header">5. THIRD PARTY PARTNERS &amp; INTEGRATIONS</strong>
              <br /><br />
              The QuickTutor® Platform may contain links to third party websites or services, such as third party integrations, co-branded services, or third party-branded services (“<strong>Third-Party Partners</strong>”).
              QuickTutor doesn’t own or control these Third-Party Partners and when you interact with them,
              you may be providing information directly to the Third Party Partner, QuickTutor, or both. These Third Party Partners will have their own rules about the collection, use, and disclosure of information. We encourage you to review the privacy policies of the other websites you visit.
              <br /><br />

            </div>

            <div id="section-6" class="legal-section">

              <strong class="legal-header">6. YOUR RIGHTS</strong>
              <br /><br />
              You may exercise any of the rights described in this section before your applicable QuickTutor Data Controller and Payments Service Controller by sending an email to <a href="mailto:dpo@QuickTutor.com" class="purple-text no-underline">dpo@QuickTutor.com</a>. Please note that we may ask you to verify your identity before taking further action on your request.
              <br /><br />

              <strong class="legal-subheader">6.1 Managing Your Information.</strong>
              <br /><br />
              You may access and update some of your information through your Account settings. If you have chosen to connect your QuickTutor Account to a third-party application, like Facebook or Google, you can change your settings and remove permission for the app by changing your Account settings. You are responsible for keeping your personal information up-to-date.
              <br /><br />

              <strong class="legal-subheader">6.2 Rectification of Inaccurate or Incomplete Information.</strong>
              <br /><br />
              You have the right to ask us to correct inaccurate or incomplete personal information concerning you (and which you cannot update yourself within your QuickTutor Account).
              <br /><br />

              <strong class="legal-subheader">6.3 Data Access and Portability.</strong>
              <br /><br />
              In some jurisdictions, applicable law may entitle you to request copies of your personal information held by us.
              You may also be entitled to request copies of personal information that you have provided to us in a structured, commonly used, and machine-readable format and/or request us to transmit this information to another service provider (where technically feasible).
              <br /><br />

              <strong class="legal-subheader">6.4 Data Retention and Erasure.</strong>
              <br /><br />
              We generally retain your personal information for as long as is necessary for the performance of the contract between you and us and to comply with our legal obligations. If you no longer want us to use your information to provide the QuickTutor® Platform to you, you can request that we erase your personal information and close your QuickTutor Account. Please note that if you request the erasure of your personal information:

            <ul class="legal-style-list">
              <li class="legal-style-list-element">We may retain some of your personal information as necessary for our legitimate business interests, such as fraud detection and prevention and enhancing safety. For example, if we suspend a QuickTutor Account for fraud or safety reasons, we may retain certain information from that QuickTutor Account to prevent that User from opening a new QuickTutor Account in the future.</li>
              <li>We may retain and use your personal information to the extent necessary to comply with our legal obligations. For example, QuickTutor and QuickTutor Payments may keep some of your information for tax, legal reporting and auditing obligations.</li>
              <li>Information you have shared with others (e.g., Reviews, postings) may continue to be publicly visible on the QuickTutor® Platform, even after your QuickTutor Account is cancelled. However, attribution of such information to you will be removed. Additionally, some copies of your information (e.g., log records) may remain in our database, but are disassociated from personal identifiers.</li>
              <li>Because we maintain the QuickTutor® Platform to protect from accidental or malicious loss and destruction, residual copies of your personal information may not be removed from our backup systems for a limited period of time.</li>
            </ul>

            <br />

            <strong class="legal-subheader">6.5 Withdrawing Consent and Restriction of Processing.</strong><br /><br />
            Where you have provided your consent to the processing of your personal information by QuickTutor by sending a communication to QuickTutor specifying which consent you are withdrawing. Please note that the withdrawal of your consent does not affect the lawfulness of any processing activities based on such consent before its withdrawal.
            Additionally, in some jurisdictions, applicable law may give you the right to limit the ways in which we use your personal information, in particular where (i) you contest the accuracy of your personal information; (ii) the processing is unlawful and you oppose the erasure of your personal information; (iii) we no longer need your personal information for the purposes of the processing, but you require the information for the establishment, exercise or defense of legal claims; or (iv) you have objected to the processing pursuant to Section 6.6 and pending the verification whether the legitimate grounds of QuickTutor override your own.
            <br /><br />

            <strong class="legal-subheader">6.6 Objection to Processing.</strong>
            <p>
            In some jurisdictions, applicable law may entitle you to require QuickTutor and Payment Service not to process your personal information for certain specific purposes (including profiling) where such processing is based on legitimate interest.
            If you object to such processing QuickTutor and/or Payment Service will no longer process your personal information for these purposes unless we can demonstrate compelling legitimate grounds for such processing or such processing is required for the establishment, exercise or defense of legal claims.
            </p>
            <p>
              Where your personal information is processed for direct marketing purposes, you may, at any time ask QuickTutor to cease processing your data for these direct marketing purposes by sending an e-mail to opt-out@QuickTutor.com.
            </p>
            <strong class="legal-subheader">6.7 Lodging Complaints.</strong>
            <br /><br />
            You have the right to lodge complaints about the data processing activities carried out by QuickTutor and Payment Services before the competent data protection authorities.
            <br /><br />

            <strong class="legal-subheader">6.8 California &amp; Vermont Residents.</strong>
            <br /><br />
            Payment Services will not share information it collects about you with its affiliates or third parties (both financial and non-financial), except as required or permitted by your state’s law.
            <br /><br />

            <strong class="legal-subheader">6.9 California Privacy Rights.</strong>
            <br /><br />
            California law permits Users who are California residents to request and obtain from us once a year, free of charge, a list of the third parties to whom we have disclosed their personal information (if any) for their direct marketing purposes in the prior calendar year, as well as the type of personal information disclosed to those third parties.
            See the “Contact” section for where to send such requests.
            QuickTutor and Payment Services do not share personal information with third parties for their own direct marketing purposes without your prior consent.
            Accordingly, you can prevent disclosure of your personal information to third parties for their direct marketing purposes by withholding consent.
            <br /><br />

          </div>

          <div id="section-7" class="legal-section">

            <strong class="legal-header">7. SECURITY</strong>
            <br /><br />
            We are continuously implementing and updating administrative, technical, and physical security measures to help protect your information against unauthorized access, loss, destruction, or alteration.
            Some of the safeguards we use to protect your information are firewalls and data encryption, and information access controls.
            If you know or have reason to believe that your QuickTutor Account credentials have been lost, stolen, misappropriated, or otherwise compromised or in case of any actual or suspected unauthorized use of your QuickTutor Account, please contact us following the instructions in the Contact Us section below.
            <br /><br />

          </div>

          <div id="section-8" class="legal-section">

            <strong class="legal-header">8. CHANGES TO THIS PRIVACY POLICY</strong>
            <br /><br />
            QuickTutor reserves the right to modify this Privacy Policy at any time in accordance with this provision. If we make changes to this Privacy Policy, we will post the revised Privacy Policy on the QuickTutor® Platform and update the “Last Updated” date at the top of this Privacy Policy. We will also provide you with notice of the modification by email at least thirty (30) days before the date they become effective.
            If you disagree with the revised Privacy Policy, you may cancel your Account.
            If you do not cancel your Account before the date the revised Privacy Policy becomes effective, your continued access to or use of the QuickTutor® Platform will be subject to the revised Privacy Policy.
            <br /><br />

          </div>

          <div id="section-9" class="legal-section">
            <strong class="legal-header">9. CONTACT US</strong>
            <br /><br />
            If you have any questions or complaints about this Privacy Policy or QuickTutor’s information handling practices,
            you may email us at <a href="mailto:support@quicktutor.com" class="purple-text no-underline">support@quicktutor.com</a>.
            For payments-related matters: Payment Services: <a href="mailto:info@stripe.com" class="purple-text no-underline">info@stripe.com</a>
          </div>

          </article>
          </div>
        <Footer />
      </div>
    )
  }

}
