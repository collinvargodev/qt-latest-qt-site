import { h, Component } from 'preact';
import marked from "marked";
import Header from '../components/newHeader';
import Footer from '../components/footer';

var heroImageJob = require("../../assets/images-nick/web-job-banner_1.png");

export default class Home extends Component {
  render() {
    const { markdown } = this.state;
    return (
      <div>
        <Header />
        <div class="jobs old-global-css">
          <div class="section-nick intro-section-jobs background-pattern-nick">
            
          </div>
          <div class="section-nick learner-section-nick content-left">
            <h1 class="h1-nick careers-title">Careers</h1>
            <div class="jobs-mission-panel">
              <div class="mission-icon-wrapper">
                <img src="../assets/icons/world.svg" alt="mission icon" />
              </div>
              <div class="mission-content">
                <h2 id="our-mission">OUR MISSION</h2>
                <p>We connect learners and tutors to make knowledge more accessible and to make the world a smarter place.</p>
                <p>Here at QuickTutor, people are our most significant investment. We are dedicated to building a healthy future for our company, its people, and their communities.
                  Incredible things are being constructed at QuickTutor as we expand every day.
                  QuickTutor’s core beliefs are customer obsession, long-term thinking, freedom to the user, and constant innovation.</p>
                <p>If you’re looking for an opportunity to have an impact on people’s lives, build beautiful products, and expand your horizons, you belong with us.
                 While the QuickTutor platform grows in thousands of users every day and our efforts continue internationally, your work here could help change the world.</p>
                {/*
                  <p>The benefits of being a brand rep include monthly cash prizes, free entry to promotional QuickTutor events, and being featured in our marketing materials.</p>
                  <p>We seek brand resp who have selling ability, brand knowledge, stamina, excellent communication skills, and reliability.</p>
                */}
                {/* <h4 id="no-positions-are-currently-available">No positions are currently available</h4> */}
              </div>
            </div>
          </div>
          <div class="section-nick white-section-nick jobs-vacancies-panel learner-section-nick">
            <h2 class="sub-header">Positions</h2>
            <div class="flex-nick">
              <div class="half-subitem">
                <h4 class="subitem-title">Graphic Designer</h4>
                <p class="subitem-description">Design can change everything for a business, 
                and at QuickTutor, we've lived this. We seek designers who are committed 
                to the highest professional standards—as creative professionals and 
                in serving our customers. We are trying to fill positions in a wide range of disciplines 
                and mediums including branding, logo design, advertising, user experience design & user interface design.</p>
                <p class="subitem-email">jobpost@quicktutor.com</p>
              </div>
              <div class="half-subitem">
                <h4 class="subitem-title">Full Stack Developer</h4>
                <p class="subitem-description">While our development team is currently full, we are always 
                looking to bring new talent to QuickTutor. If you are proficient in swift, javascript or kotlin 
                and strongly believe in the QuickTutor vision, reach out to us with a resume and App Store, 
                Google Play Store or web link(s) of the platform(s) you have worked on and we'll be sure 
                to get back to you as soon as possible.</p>
                <p class="subitem-email">jobpost@quicktutor.com</p>
              </div>
              <div class="half-subitem">
                <h4 class="subitem-title">Marketing Manager</h4>
                <p class="subitem-description">We are seeking highly motivated and creative marketers 
                who love to find new ways to market rising, niche platforms like QuickTutor.
                College degrees are not required for this position, but highly recommended.</p>
                <p class="subitem-email">jobpost@quicktutor.com</p>
              </div>
              <div class="half-subitem">
                <h4 class="subitem-title">Brand Rep</h4>
                <p class="subitem-description">Brand Representatives help QuickTutor increase its brand value by representing who we are to their respective audiences. Since QuickTutor's conception, we have utilized our brand reps to spread awareness across the globe. Benefits of being a brand rep include monthly cash prizes, free entry to promotional QuickTutor events, and being featured in our marketing materials. We seek brand reps who have selling ability, brand knowledge, stamina, excellent communication skills, and reliability.</p>
                <p class="subitem-email">jobpost@quicktutor.com</p>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }
}
