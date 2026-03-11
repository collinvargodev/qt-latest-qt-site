import { h, Component } from 'preact';
import axios from 'axios';
import Header from '../components/newHeader';
import Footer from '../components/footer';

var facebookLogoImage = require("../../assets/images-nick/facebook-logo-image.png");
var twitterLogoImage = require("../../assets/images-nick/twitter-logo-image.png");
var instagramLogoImage = require("../../assets/images-nick/instagram-logo-image.png");

const PAGES = '../assets/api/partners.json';

export default class Home extends Component {
  state = {
    data: []
  }

  componentDidMount() {
    axios.get(PAGES)
    .then(resp => {
      const filtered = resp.data.records.filter(table => Object.keys(table.fields).length)
      this.setState({
        data: filtered.sort((a,b) => a.fields.order < b.fields.order ? -1 : 1),
      })
    })
  }

  render() {
    const { data } = this.state

    return (
      <div>
      <Header />
        <div class="everything body-content">
          <div class="body-nick">
            <div class="banner partner-banner">
              {/*<h1 class="h1-nick">Partners</h1>*/}
            </div>
            <div class="partners-section">
              <div class="inner-fullwidth">
                <div class="inner-content">
                  <div class="grid-section">
                    <h3>Partners</h3>
                    <div class="grid-section-content column-3 column-1">
                      {
                        data 
                          ? data.map((item, idx) => (
                              <div class="single-card">
                                <div class="single-card__avatar" style={{ 'backgroundImage': `url(${item.fields.Attachments[0].url})` }}></div>
                                <div class="single-card__content">
                                  <div class="partner-name">{ item.fields.Name }</div>
                                  <div class="partner-job-title">{ item.fields.title }</div>
                                </div>
                                {/* <div class="single-card__content">
                                  <div class="partner-name">{ item.fields.Name }</div>
                                  <div class="partner-job-title">{ item.fields.title }</div>
                                  <div class="partner-seperator"></div>
                                  <div class="partner-detail-header">{ item.fields.tagline }</div>
                                  <div class="partner-detail-description">{ item.fields.About }</div>
                                  <div class="partner-social-section">
                                    <div class="partner-detail-social">
                                      <a class="social-wrapper" href={ item.fields.tw_link }>
                                        <img class="twitter-icon-nick" src="/assets/icons/twitter-color.svg" />
                                      </a>
                                      <a class="social-wrapper" href={ item.fields.fb_link }>
                                        <img class="facebook-icon-nick" src="/assets/icons/facebook-color.svg" />
                                      </a>
                                      <a class="social-wrapper" href={ item.fields.ig_link }>
                                        <img class="instagram-icon-nick" src="/assets/icons/instagram-color.svg" />
                                      </a>
                                    </div>
                                  </div>
                                </div> */}
                              </div>
                            ))
                          : null
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Footer />
          </div>
        </div>
      </div>

    );
  }
}
