import { h, Component } from 'preact';
import { route } from 'preact-router';
import { Element } from 'react-scroll'
import Header from '../../components/newHeader';
import Footer from '../../components/footer';
import DocumentMeta from 'react-document-meta';
import Accordion from '../../components/accordion/faq-accordion';
import { isMobile, setPageView } from '../../assets/js/utils';

const arrowIconCloseUrl = '/assets/icons/cross-purple@1x.svg';
const arrowIconOpenUrl = '/assets/icons/plus.svg';
const arrowIconHoverUrl = '/assets/icons/plus-purple.svg';

const META = {
    title: 'FAQ - QuickTutor',
    description: "QuickTutor support is just a tap away. We can also answer any questions you might have in our FAQ section."
}

const BASIC_DATA = [{
        title: 'What is QuickTutor?',
        paragraph: `QuickTutor connects anyone who'd like to learn to
      the people who can teach them, in real-time &mdash; online
      through video calling or in-person through custom meet-up menus.
      With QuickTutor you can learn anything from anyone at any time.
      Or you can earn money teaching others the things you're great at.
      Discover and connect with people from all over the world.
      Connect, message, negotiate prices, schedule sessions and begin 
      learning or teaching. The app handles session timing, billing and 
      payments &mdash; automatically.`
    },
    {
        title: 'How does QuickTutor work?',
        paragraph: `QuickTutor offers over 9,000 subjects anyone can learn or teach. There are two sides of the application; the Learner side and the Tutor side. We like to call them the learner and tutor app, but you can call them whatever you'd like. When you register, you get to decide whether you'd want to be a learner or a tutor, but you can always switch back and forth by tapping on the switch button in your profile tab. Tutors set their own hourly rate, schedule, policies, and preferences.`
    },
    {
        title: 'Who can be a tutor on QuickTutor?',
        paragraph: 'Through the QuickTutor Platform, anyone can earn money sharing their passion, knowledge, and unique experiences. Our community is highly diverse and consists of people from virtually every country in the world. The QuickTutor Platform is an initiator of Tutor-Learner relationships, new experiences, and perhaps lasting personal relationships between individuals of vast cultures, values, and norms.'
    }
];
const SIGNUP_DATA = [{
        title: 'How do I sign up?',
        paragraph: 'Download the free QuickTutor application on the Apple App Store or Google Play Store, enter your phone number and begin creating an account.'
    },
    {
        title: 'How do I become a tutor?',
        paragraph: `Becoming a tutor takes about three-to-five minutes. First, you have to download the QuickTutor application, complete the initial user registration and then select "Become a Tutor". Then, you\'ll go through tutor registration, which is where we\'ll ask you to enter the subjects you're going to tutor, what your hourly rate and preferences are, and your experience as a tutor. Finally, in order to get paid on a daily basis, we'll ask you for your bank account and routing numbers as well as your Social Security Number to confirm your name with your date of birth. QuickTutor does not have access to your social security number or bank information. QuickTutor utilizes Stripe API, a payment processing system. Stripe handles billions of dollars every year for forward-thinking businesses around the world.`
    },
    {
        title: 'How do I view my profile as it appears to others?',
        paragraph: 'You can view your profile as it appears to others by tapping on the profile tab (the far right button) in your tab bar, and then tapping anywhere on the top section of your profile screen which displays your profile picture and name. From here you can view your profile as it appears to others and also edit your profile by tapping on the pencil icon in the top-right corner of the screen.'
    },
];
const SAFETY_DATA = [{
        title: 'Safety on the app',
        paragraph: `On QuickTutor, your safety is important to us. Our&nbsp;
                <a href="/community/community-guidelines" class="purple-text" target="_blank">Community Guidelines</a>&nbsp;
                were created to ensure that everyone in here upholds our values of honesty, 
                kindness and respect. In addition to our guidelines, 
                we are grateful for a strong community that helps hold each other accountable. 
                We will never hesitate to take action when someone has broken the rules – 
                we've got your back! We will always be here to support you, 
                however we also believe that our users should feel empowered 
                to exercise good judgment and take safety precautions when connecting 
                and meeting new people. Be sure to keep conversations in the messaging system, 
                keep payments inside the application, always meet in public for in-person tutoring sessions, 
                never disclose private information over the app, and review learner and tutor's feedbacks 
                in their reviews sections of their profiles. Checkout our&nbsp;
                <a href="/community/community-guidelines" class="purple-text" target="_blank">Community Guidelines</a>&nbsp; or 
                &nbsp;<a href="/community/user-safety" class="purple-text" target="_blank">User Safety Manual</a>&nbsp;for more information on how to stay safe using the QuickTutor App!`
    },
    {
        title: 'In-person session safety',
        paragraph: 'If you choose to have an in-person session with a Tutor, always tell a friend, family member, or classmate where you are going and when you will be back. Be sure to always provide your own transportation to and from your session and meet in a public place with people around such as a library or coffee shop.'
    },
    {
        title: 'Are there any rules to QuickTutor?',
        paragraph: `Yes. QuickTutor's Service Terms of Use,&nbsp;
                <a href="/community/community-guidelines" class="purple-text" target="_blank">Community Guidelines</a>, &nbsp;
                <a href="/legal/tutor-payment-policy" class="purple-text" target="_blank">Payments Terms of Service</a>&nbsp;and&nbsp;
                <a href="/community/support" class="purple-text" target="_blank">Nondiscrimination Policy</a> were created to ensure everyone has a positive experience on QuickTutor. If you have any questions you can find all of these agreements on our website or within the QuickTutor App.`
    },
];
const CONNECT_DATA = [{
        title: `Why can't I message a tutor I've requested to connect with?`,
        paragraph: `When connecting with a tutor for the first time, you are allowed to send one message with your connection request. This connection request can include a manually typed message or one of our three custom messages. Once the tutor accepts your connection request, you are then able to message them and schedule sessions. QuickTutor has implemented this system into place to avoid spam, and give tutors time and freedom to decide who'd they like to connect/work with.`
    },
    {
        title: `Why can't I message my tutor now?`,
        paragraph: `If your tutor has not yet accepted your connection request, you will not be able to message them. Try waiting a bit longer or searching for another tutor that offers tutoring in the same subject or field expertise. If you were once able to message your tutor and now you're not, your tutor may have disconnected with you or deleted their profile. If you have any questions or are having difficulties messaging tutors, reach out to us at 
                &nbsp;<a href="mailto:support@quicktutor.com" class="purple-text">support@quicktutor.com.</a>&nbsp;`
    },
    {
        title: 'Can I search for a specific person on QuickTutor?',
        paragraph: `Yes. Tap on your "Messages" tab on your tab bar. Then, tap on the contact book icon located in the top right corner of your screen. Then, tap the "add" button in the top right corner of the screen. Here, you can search for and connect with tutors by typing in their username. Soon, QuickTutor will enable users to search for tutors from the main search bar located in the home tab. For more updates on future features coming to our platform in 2019, follow us on&nbsp;
                <a href="https://www.instagram.com/quicktutor/" class="purple-text" target="_blank">Instagram</a>&nbsp;&&nbsp;
                <a href="https://twitter.com/QuickTutor" class="purple-text" target="_blank">Twitter.</a>&nbsp;`
    },
    {
        title: 'Do I have to pay to connect or message tutors?',
        paragraph: `QuickTutor does not require that you pay or enter a payment method to connect, message or schedule sessions with tutors. However, to begin a session, whether in-person or online through video calling &mdash; you must have a valid payment method on file so we can properly charge you for the time that you are in a session. Once your session ends, your card is instantly charged the total price of the session. For more information, visit our
                &nbsp;<a href="/legal/tutor-payment-policy" class="purple-text" target="_blank">Payments Terms of Services.</a>&nbsp;`
    },
    {
        title: 'How do I request a session with a tutor?',
        paragraph: `There are over five ways to request a session with a QuickTutor. The easiest way to request a session is to tap on the big, violet block button on the bottom of your sessions tab. Once you've done this, you can  select a tutor from your connections list and proceed to fill out all required session details. If you don't have any connections, you can search for tutors in your home tab!`
    },
    {
        title: 'What happens if I cancel a session?',
        paragraph: `Before cancelling a session with your tutor, please visit their profile to see if they have a cancellation policy. If they do, you should review their policy and then contemplate whether you believe if it is worth it. You will only be charged for violating a tutor's cancellation policy if your tutor reports you and QuickTutor finds the report to be accurate. Other than potentially being charged for violating a tutor's cancellation policy, nothing else happens.`
    },
    {
        title: `Do I have to pay my tutor's hourly rate or can I negotiate?`,
        paragraph: `Although your tutor has a set hourly rate, every individual session on QuickTutor is negotiable. Don't be afraid to message your tutor and negotiate the price of your session before sending a request.`
    },
    {
        title: `Do I have to accept every learner's request?`,
        paragraph: `As a tutor, you do not have to accept a learner's connection requests or session requests. However, it is not generally good practice to deny a connection request. You should at least attempt to connect with a learner, ask what they are looking for and effectively communicate with them regardless of your first impression. Accepting connection requests is the first step towards having sessions and turning your knowledge into dollars.`
    },
    {
        title: `How do I start a session once it is scheduled?`,
        paragraph: `You can start a session early with a manual start or wait for it to begin automatically once the start time arrives. You can manually start sessions from your messages tab in the particular message thread with the user you have a session scheduled with. You can also manually start sessions from your sessions tab by tapping on the upcoming session you'd like to start manually, then tapping the center, "check" icon which will initiate a manual start.`
    },
];
const PROFILE_DATA = [{
        title: `How can I add photos?`,
        paragraph: `In order to add photos to your profile, you must first tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of your screen. Then, add a photo by tapping on one of blank rounded squares with no photo present and select "choose existing" or "take photo".`
    },
    {
        title: `How can I change my profile photo?`,
        paragraph: `To change your profile photo, tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of the screen. Then, tap on the far left photo (your profile photo) in the top section of edit profile and then tap "replace main photo" -- select a photo from your camera roll or take a photo right then and there. Be sure to smile!`
    },
    {
        title: `How can I delete a photo?`,
        paragraph: `To delete a photo, tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of the screen. Then, delete a photo by tapping on the photo and then selecting "remove" or "replace".`
    },
    {
        title: `How can I show my school on my profile?`,
        paragraph: `To display your school on your profile tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of the screen. In edit profile, there is an option titled, "School" under the optional information section. You can display your university (if applicable) on your profile by tapping on this option and then selecting a university from our list.`
    },
    {
        title: `How can I change my location?`,
        paragraph: `To change your location, tap on the profile button in your tab bar. Next, tap on the settings button and then tap on on "your location" at the top of your screen. From here you can search and select to display any global location on your profile. Please remember that if you are a tutor, this will affect how you appear in search results to learners, if they are filtering their searches with distance filters.`
    },
    {
        title: `How do I enable location services on my iPhone?`,
        paragraph: `Go to the settings app on your iPhone, scroll down and select QuickTutor, and then select "Location". Tap on the "while using the app" option and you're all set!`
    },
    {
        title: `How do I add new subjects to my profile?`,
        paragraph: `There are two ways to add new subjects to your profile. You can tap on the dashboard button in your tab bar and select "tutor settings" located at the bottom of your dashboard and then select "manage subjects".  Or you can tap on the profile button in your tab bar, then tap on the pencil icon (edit profile button) in the top right corner of the screen, scroll down to "manage subjects" and proceed with removing/adding subjects.`
    },
    {
        title: `How do I change my bio?`,
        paragraph: `To change your bio, tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of the screen. Then, scroll down to your bio section and tap on it to write a bio or edit your current bio.`
    },
    {
        title: `How do I add languages to my profile?`,
        paragraph: `To add or change the languages displayed on your profile, tap on the profile button in your tab bar. Next, tap on the pencil icon (edit profile button) in the top right corner of the screen. Then, scroll down to the bottom of your edit profile section and select "Languages I Speak" under your <strong class="purple-text">optional information</strong> section.`
    },
    {
        title: `How do I view my past sessions?`,
        paragraph: `You can view your past sessions under the "past" section of your sessions tab or by tapping on the "past sessions" button at the bottom of the screen in your profile tab.`
    },
    {
        title: `How do I update my phone number?`,
        paragraph: `You can update your phone number by tapping on the pencil icon located in the top right corner of your profile tab, and then tapping "mobile number" under your private information section of edit profile. Then, type in your new mobile number, and enter the verification code that you receive on your phone.`
    },
    {
        title: `How do I update my email address?`,
        paragraph: `You can update your email address by tapping on the pencil icon located in the top right corner of your profile tab, and then tapping "email address" under the private information section of edit profile. Next, type in your new email address and we'll send you a link to confirm the change.`
    }
]


export default class FAQ extends Component {
    constructor() {
        super();
        this.state = {
            searchKey: ''
        }

        this.search = this.search.bind(this);
    }

    gotoDetail() {
        route('/faq-detail');
    }

    search(e) {
        this.setState({ searchKey: e.target.value });
    }

    touchEvent = (evt) => {
        if (evt.target.parentElement.className.indexOf('activeopen') > -1) {
            evt.target.parentElement.classList.remove('activeopen');
            evt.target.parentElement.classList.add('activeclose');
        } else {
            evt.target.parentElement.classList.add('activeopen');
            evt.target.parentElement.classList.remove('activeclose');
        }

        const parentElement = evt.target.parentElement;
        const openButton = parentElement.getElementsByClassName('arrow-icon-open')[0];
        const closeButton = parentElement.getElementsByClassName('arrow-icon-close')[0];
        const hoverButton = parentElement.getElementsByClassName('arrow-icon-hover')[0];

        if (openButton.className.indexOf('active') > -1) {
            openButton.classList.remove('active');
            closeButton.classList.add('active');
        } else {
            openButton.classList.add('active');
            closeButton.classList.remove('active');
        }

        if (isMobile()) {
            hoverButton.classList.remove('active');
        }
    }

    componentDidMount() {
        setPageView('/faq');

        const self = this;
        let elementsArray = document.querySelectorAll('.accordian-header-line');

        $('.accordian-header-line .artlist').click(function(event) {
            event.stopPropagation();
        });

        $('.accordian-header-line .artlist a').click(function(event) {
            let win = window.open($(this).attr("href"), '_blank');
            win.focus();
        });

        $(".accordian-header-line").removeClass('activeopen').addClass('activeclose');
        $(".accordian-header-line").on('click', function(evt) {
            self.touchEvent(evt);
        });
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
        return ( <
            div class = "body-nick faq" >
            <
            DocumentMeta {...META }
            /> <
            Header / >
            <
            div class = "body-content" >
            <
            div class = "faq-title-wrapper" >
            <
            div class = "faq-title" >
            <
            div class = "faq-icon-mask" >
            <
            div class = "faq-icon-mask__before" > < /div> <
            img src = "assets/icons/faq-icon.svg"
            class = "faq-icon" / >
            <
            div class = "faq-icon-mask__after" > < /div> < /
            div > <
            h1 class = "faq-title-text" > Frequently Asked Questions < /h1> < /
            div > <
            /div> <
            div class = "faq-content" >

            <
            Element name = "learner-handbook"
            class = "section-nick accordian-section" >
            <
            div class = "handbook" >
            <
            h3 class = "handbook-title h1-nick" > What is QuickTutor ? < /h3> <
            div class = "container" >
            <
            Accordion data = { BASIC_DATA }
            /> < /
            div > <
            /div> < /
            Element > <
            div class = "faq-divider" >
            <
            hr class = "purple-divider" / >
            <
            /div> <
            Element name = "learner-handbook"
            class = "section-nick accordian-section" >
            <
            div class = "handbook" >
            <
            h3 class = "handbook-title h1-nick" > Signing Up & Getting Started < /h3> <
            div class = "container" >
            <
            Accordion data = { SIGNUP_DATA }
            /> < /
            div > <
            /div> < /
            Element > <
            div class = "faq-divider" >
            <
            hr class = "purple-divider" / >
            <
            /div> <
            Element name = "learner-handbook"
            class = "section-nick accordian-section" >
            <
            div class = "handbook" >
            <
            h3 class = "handbook-title h1-nick" > Safety on QuickTutor < /h3> <
            div class = "container" >
            <
            Accordion data = { SAFETY_DATA }
            /> < /
            div > <
            /div> < /
            Element > <
            div class = "faq-divider" >
            <
            hr class = "purple-divider" / >
            <
            /div> <
            Element name = "learner-handbook"
            class = "section-nick accordian-section" >
            <
            div class = "handbook" >
            <
            h3 class = "handbook-title h1-nick" > Connecting & Messaging < /h3> <
            div class = "container" >
            <
            Accordion data = { CONNECT_DATA }
            /> < /
            div > <
            /div> < /
            Element > <
            div class = "faq-divider" >
            <
            hr class = "purple-divider" / >
            <
            /div> <
            Element name = "learner-handbook"
            class = "section-nick accordian-section" >
            <
            div class = "handbook" >
            <
            h3 class = "handbook-title h1-nick" > Profile & Account Settings < /h3> <
            div class = "container" >
            <
            Accordion data = { PROFILE_DATA }
            /> < /
            div > <
            /div> < /
            Element > <
            /div> < /
            div > <
            Footer / >
            <
            /div>
        );
    }
}