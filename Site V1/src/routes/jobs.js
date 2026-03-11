import { h, Component } from 'preact';
import Header from '../components/newHeader';
import Footer from '../components/footer';
import { setPageView } from '../assets/js/utils';
import DocumentMeta from 'react-document-meta';

const META = {
  title: 'Careers - QuickTutor',
  description: "If you’re looking for an opportunity to have an impact on people’s lives, build beautiful products and expand your horizons, you belong with us."
}

export default class Home extends Component {
  componentDidMount() {
    setPageView('/jobs');
  }

  render() {
    return (
      <div>
        <Header />
        <DocumentMeta {...META} />
        <div class="jobs old-global-css body-nick body-content">
          <div class="section-nick intro-section-jobs background-pattern-nick">
            
          </div>
          
          <div class="section-nick learner-section-nick content-left">
            <h1 class="h1-nick careers-title">Careers</h1>
            <h4 class="careers-desc">Good news, we might be looking for you!</h4>
            <div class="mission-section">
              <div class="jobs-mission-panel">
                
                <div class="mission-content">
                  <div class="mission-icon-wrapper">
                    <img src="../assets/icons/Careers.jpg" alt="mission icon" />
                  </div>
                  <div class="mission-description">
                    <h2 id="our-mission">Our Mission</h2>
                    <p>We see a future where QuickTutor is available worldwide and a central part of most peoples’ daily routines. This is what drives us.</p>
                    <p>Our core mission is to make the world a smarter place.</p>
                    <p>We believe anyone should be able to learn anything from anyone at anytime, anywhere and in any place – regardless of their situation. We also believe that people are highly intelligent, multi-skilled and have fascinating passions – and that those people with vast knowledge and experience should be able to share what they know with others, seamlessly – in any capacity and earn a living doing so.</p>
                    <h2 id="our-mission" style="padding-top:25px">The Workplace</h2>
                    <p>Central to achieving our mission is our continual adoption of an ego-free workplace. We strive for perfection and we work hard, but we share laughs, keep things in perspective, and park our egos at the door. It’s part of our team philosophy at QuickTutor. There is no ‘I’ in team and, moreover, we are only as strong as our weakest link.</p>
                    <p>Strength is built through unity. Creativity comes from thinking outside the box (yes, that’s really where the magic happens). And with any great team, especially one that is driven by creativity – we treat each other as equals. We believe a great idea can come from anywhere in a company and that’s what makes us awesome! And truly awesome teams create awesomeness.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="section-nick learner-section-nick patner-content">
            <div class="flex-nick">
              <div class="half-subitem" style="margin-right:15px">
                <h4 class="subitem-title">Graphic Designer</h4>
                <p class="subitem-description">Design can change everything for a business, 
                and at QuickTutor, we've lived this. We seek designers who are committed 
                to the highest professional standards—as creative professionals and 
                in serving our customers. We are trying to fill positions in a wide range of disciplines 
                and mediums including branding, logo design, advertising, user experience design & user interface design.</p>
                <span class="subitem-email">
                  <a href="mailto:design@quicktutor.com" class="purple-text no-underline">design@quicktutor.com</a>
                </span>
              </div>
              <div class="half-subitem" style="margin-left:15px">
                <h4 class="subitem-title">Full Stack Developer</h4>
                <p class="subitem-description">While our development team is currently full, we are always 
                looking to bring new talent to QuickTutor. If you are proficient in swift, javascript or kotlin 
                and strongly believe in the QuickTutor vision, reach out to us with a resume and App Store, 
                Google Play Store or web link(s) of the platform(s) you have worked on and we'll be sure 
                to get back to you as soon as possible.</p>
                <span class="subitem-email">
                  <a href="mailto:development@quicktutor.com" class="purple-text no-underline">development@quicktutor.com</a>
                </span>
              </div>
              <div class="half-subitem" style="margin-right:15px">
                <h4 class="subitem-title">Marketing Manager</h4>
                <p class="subitem-description">We are seeking highly motivated and creative marketers 
                who love to find new ways to market rising, niche platforms like QuickTutor.
                College degrees are not required for this position, but highly recommended.</p>
                <span class="subitem-email">
                  <a href="mailto:marketing@quicktutor.com" class="purple-text no-underline">marketing@quicktutor.com</a>
                </span>
              </div>
              <div class="half-subitem" style="margin-left:15px">
                <h4 class="subitem-title">Brand Rep</h4>
                <p class="subitem-description">Brand Representatives help QuickTutor increase its brand value by representing who we are to their respective audiences. Since QuickTutor's conception, we have utilized our brand reps to spread awareness across the globe. Benefits of being a brand rep include monthly cash prizes, free entry to promotional QuickTutor events, and being featured in our marketing materials. We seek brand reps who have selling ability, brand knowledge, stamina, excellent communication skills, and reliability.</p>
                <span class="subitem-email">
                  <a href="mailto:brandreps@quicktutor.com" class="purple-text no-underline">brandreps@quicktutor.com</a>
                </span>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }
}
