import { h, Component } from 'preact';
import Header from '../components/newHeader';
import Footer from '../components/footer'
import Carousel from '../components/carousel/index'
import DocumentTitle from 'react-document-title';

const slideData = [
	{
		image: '/assets/images-nick/leadership/1-collin-vargo.png',
		name: 'Collin Vargo',
		job_title: 'Cheif Executive Officer',
	},
	{
		image: '/assets/images-nick/leadership/2-matthew-suhr.png',
		name: 'Matthew Suhr',
		job_title: 'Cheif Executive Officer',
	},
	{
		image: '/assets/images-nick/leadership/4-jefferey-cuthberson.png',
		name: 'Jefferey Cuthberson',
		job_title: 'General Counsel',
	},
	{
		image: '/assets/images-nick/leadership/9-zach-fuller.png',
		name: 'Zachary Fuller',
		job_title: 'VP of Engineering',
	},{
		image: '/assets/images-nick/leadership/19-maksym-potapenko.png',
		name: 'Maksym Potapenko',
		job_title: 'Lead Design',
	},
	{
		image: '/assets/images-nick/leadership/17-nick-ravid.png',
		name: 'Nick Ravid',
		job_title: 'Marketing Consultant',
	},
	{
		image: '/assets/images-nick/leadership/18-drew-lauinger.png',
		name: 'Drew Lauinger',
		job_title: 'Marketing Consultant',
	},
	{
		image: '/assets/images-nick/leadership/ashton-voss.png',
		name: 'John Voss',
		job_title: 'Marketing Manager',
	}
];

const advisoryData = [
  {
		image: '/assets/images-nick/leadership/12-tracy-turnbull.png',
		name: 'Tracy Turnbull',
		job_title: 'Advisory Group Member',
	},
	{
		image: '/assets/images-nick/leadership/13-scott-nigh.png',
		name: 'Scott Nigh',
		job_title: 'Advisory Group Member',
	},
	{
		image: '/assets/images-nick/leadership/14-thomas-yu.png',
		name: 'Thomas Yu',
		job_title: 'Advisory Group Member',
	},
	{
		image: '/assets/images-nick/leadership/15-mark-russell.jpg',
		name: 'Mark Russell',
		job_title: 'Advisory Group Member',
	}
]

export default class Leadership extends Component {

  constructor(props) {
    super(props);

    this.state = {
      isMobileView: false
    }
  }

  render() {
    return (
      <div>
        <Header />
        <div id="top-of-page" class="body-nick body-content">
          <DocumentTitle title='Leadership - QuickTutor' />
          <div class="banner leadership-banner">
            {/*<h1>Leadership</h1>*/}
          </div>
          <div class="leadership">
            <div class="leadership__inner">
              <div class="leadership__exec">
                <h3>Leadership</h3>
                <div class="teamlist-selector first">
                  <div class="member">
                    <div class="team__member" id="collin">
                      <div class="photo-wrapper">
                        <div class="member__picture img--collinvargo leader-1"></div>
                      </div>
                      <h3 class="member__name">Collin Vargo</h3>
                      <h4 class="member__title">Chief Executive Officer</h4>
                    </div>
                  </div>

                  <div class="member">
                    <div class="team__member" id="matthewsuhr">
                      <div class="photo-wrapper">
                        <div class="member__picture img--matthewsuhr leader-2"></div>
                      </div>
                      <h3 class="member__name">Matthew Suhr</h3>
                      <h4 class="member__title">Vice President</h4>
                    </div>
                  </div>
                  
                  <div class="member">
                    <div class="team__member" id="jeffcuthbertson">
                      <div class="photo-wrapper">
                        <div class="member__picture img--jeffcuthbertson leader-4"></div>
                      </div>
                      <h3 class="member__name">Jeffrey Cuthbertson</h3>
                      <h4 class="member__title">General Counsel</h4>
                    </div>
                  </div>

                  <div class="member">
                    <div class="team__member" id="zacharyfuller">
                      <div class="photo-wrapper">
                        <div class="member__picture img--zacharyfuller leader-9"></div>
                      </div>
                      <h3 class="member__name">Zachary Fuller</h3>
                      <h4 class="member__title">Chief Technology Officer</h4>
                    </div>
                  </div>

                  <div class="member">
                    <div class="team__member" id="maksympotapenko">
                      <div class="photo-wrapper">
                        <div class="member__picture img--maksympotapenko leader-12"></div>
                      </div>
                      <h3 class="member__name">Maksym Potapenko</h3>
                      <h4 class="member__title">Lead Design</h4>
                    </div>
                  </div>

                  <div class="member">
                    <div class="team__member" id="ashtonvoss">
                      <div class="photo-wrapper">
                        <div class="member__picture img--ashtonvoss leader-12"></div>
                      </div>
                      <h3 class="member__name">John Voss</h3>
                      <h4 class="member__title">Chief Marketing Officer</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <br />
            <br />
            <br />
            <br />
          </div>
          <Footer />
        </div>
      </div>
    );
  }
}
