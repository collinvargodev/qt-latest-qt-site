import { h, Component } from 'preact';
import './style.css';
var facebookLogoImage = "../../assets/icons/facebook.svg";
var twitterLogoImage = "../../assets/icons/twitter.svg";
var instagramLogoImage = "../../assets/icons/instagram.svg";
var youtubeLogoImage = "../../assets/icons/youtube.svg";
var linkedinLogoImage = "../../assets/icons/linkedin.svg";

var facebookLogoHoverImage = "../../assets/icons/facebook-color.svg";
var twitterLogoHoverImage = "../../assets/icons/twitter-color.svg";
var instagramLogoHoverImage = "../../assets/icons/instagram-color.svg";
var youtubeLogoHoverImage = "../../assets/icons/youtube-color.svg";
var linkedinLogoHoverImage = "../../assets/icons/linkedin-color.svg";


export default class Footer extends Component {
	render() {
		return (
			<div class="footer-nick space-between-nick font-nick">
        <div class="footer_nick_content">
          <div class="footer-section-container-nick flex-nick">
            <div class="flex-nick footer-section-panel">
              <div class="footer-section-nick">
                <h3 class="h3-nick">About Us</h3>
                <a href="/careers" target="_blank">Careers <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/contact" target="_blank">Contact Us <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/faq" target="_blank">FAQ <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/why-qt" target="_blank">Why QuickTutor? <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
              </div>
            </div>
            <div class="flex-nick footer-section-panel">
              <div class="footer-section-nick">
                <h3 class="h3-nick">Community</h3>
                <a href="https://medium.com/quicktutor" target="_blank">Blog <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/community/community-guidelines" target="_blank">Community Guidelines <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/community/user-safety" target="_blank">User Safety <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/community/support" target="_blank">Non-Discrimination Policy <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
              </div>
            </div>

            <div class="flex-nick footer-section-panel">
              <div class="footer-section-nick no-margin-right">
                <h3 class="h3-nick">Legal</h3>
                <a href="/legal/privacy-policy" target="_blank">Privacy Policy <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/legal/terms-of-service" target="_blank">Service Terms of Use <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/legal/tutor-payment-policy" target="_blank">Payments Terms of Service <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
                <a href="/legal/ita" target="_blank">Independent Tutor Agreement <img src="/assets/icons/right@1x.svg" class="right-icon" /></a>
              </div>
            </div>
          </div>
          <div class="social-media-nick web">
            <span class="extra-text">
              Made with &nbsp;&nbsp;
              <a href="https://www.michigan.org/" target="_blank">
                <i class="fa fa-heart heartColor"></i>
              </a>
              &nbsp;&nbsp; in Michigan
            </span>
          </div>
        </div>
        <div class="">
          <div class="flex-nick footer-social-nick desktop">
            <div class="flex-item-4 store-logo-wrapper">
              <a class="download-app" href="https://itunes.apple.com/us/app/quicktutor/id1388092698?mt=8" target="_blank">
                <img class="appstore-button-nick" src="/assets/icons/Download@1x.svg" />
              </a>
              <a class="download-app" href="/android" target="_blank">
                <img class="googlestore-button-nick" src="/assets/icons/google-play-badge.svg" />
              </a>
            </div>
            <div class="flex-item-4">
              <a
                href="https://www.bbb.org/us/mi/rochester-hls/profile/education/quicktutor-0332-90034102"
                class="footer-green-icon"
                target="_blank"
              >
                <img class="bbb-logo" src="/assets/icons/BBB.png" />
              </a>
              <a
                href="https://www.naturalcapitalpartners.com/solutions/solution/carbon-neutrality"
                class="footer-green-icon"
                target="_blank"
              >
                <img class="footer-green-icon" src="/assets/icons/green.png" />
              </a>
            </div>
            <div class="flex-item-4">
              <div class="partner-social-media-nick flex-nick space-around-nick m-auto">
                <a class="partner-social-media-item partner-twitter-link-nick" target="_blank" href="https://twitter.com/QuickTutor">
                  <img class="partner-twitter-link-nick" src={ twitterLogoHoverImage }></img>
                </a>

                <a style="margin-right: 0" class="partner-social-media-item partner-linkedin-link-nick" target="_blank" href="https://www.linkedin.com/company/quicktutor">
                  <img class="partner-linkedin-link-nick" src={ linkedinLogoHoverImage }></img>
                </a>

                <a class="partner-social-media-item partner-instagram-link-nick" target="_blank" href="https://www.instagram.com/quicktutor/">
                  <img class="partner-instagram-link-nick" src={ instagramLogoHoverImage }></img>
                </a>

                <a class="partner-social-media-item partner-youtube-link-nick" target="_blank" href="https://www.youtube.com/channel/UC6GswwTk1Sb3xREZ9OvEsPA">
                  <img class="partner-youtube-link-nick" src={ youtubeLogoHoverImage }></img>
                </a>

                <a class="partner-social-media-item partner-facebook-link-nick" target="_blank" href="https://www.facebook.com/QuickTutor">
                  <img class="partner-facebook-link-nick" src={ facebookLogoHoverImage }></img>
                </a>

              </div>
            </div>
          </div>
        </div>
        <p class="copyright-text">&#169; {(new Date()).getFullYear()} QuickTutor, LLC. All Rights Reserved.</p>
      </div>
		);
	}
}
