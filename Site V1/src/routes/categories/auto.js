import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class AutoCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Auto',
      desc: "Meet Freddie: he wants to install an aftermarket stereo and change the rims on his new Taco. Meet Sarah: she works as a mechanic and makes extra cash on the side by sharing her knowledge on QuickTutor. While Freddie replaces the stereo and rims, Sarah will oversee and instruct him – all from within the QuickTutor video calling feature! Oh, yeh, while we’re at it – meet Matt: he wants the know what a Taco is ...Learn anything, teach anyone on QuickTutor! Log in or Sign up today!",
      subCategories: [
        { 
          name: 'Auto Design',
          imgSrc: 'Auto Design.jpeg'
        },
        { 
          name: 'Auto Repairs',
          imgSrc: 'Auto Repairs.png'
        },
        { 
          name: 'Auto Upgrades',
          imgSrc: 'Auto Upgrades.jpeg'
        },
        { 
          name: 'Automobiles',
          imgSrc: 'Automobiles.jpeg'
        },
        { 
          name: 'Motor Vehicles',
          imgSrc: 'Motor Vehicles.jpeg'
        },
        { 
          name: 'Vehicle Maintenance',
          imgSrc: 'Vehicle Maintenance.jpeg'
        },
      ],
      tutors: 164,
      sessions: 112
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    window.addEventListener('scroll', this.handleScroll);

    $(".active-link").on('touchstart', function() {
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
      } else {
        $(this).addClass('active');
      }
    })

    setPageView('/categories/auto');
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll(event) {    
    const categoryPage = document.getElementById('category-page')

    if (window.pageYOffset > 0) {
      categoryPage.classList.add('scrolled');
    } else {
      categoryPage.classList.remove('scrolled');
    }
  }

  scrollDown = () => {
    scrollCount += 25;
    if (window.pageYOffset < document.getElementById('change').clientHeight){
      window.scrollTo(0,scrollCount);
      window.requestAnimationFrame(() => {
        this.scrollDown();
      });
    }
  };

  onClickDown = () => {
    window.requestAnimationFrame(() => {
      scrollCount = window.pageYOffset;
      this.scrollDown()
    });
  }

  onClickJoin = () => {
    window.requestAnimationFrame(() => {
      scrollCount = window.pageYOffset;
      this.scrollDown()
    });
  }

  render() {
    const {title, desc, subCategories} = this.state;
    return (
      <div class="category-body">
        <Header />
        <DocumentTitle title='Auto - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">
            <div
              id="category-background"
              class={`categoryTheFoldSection autoBackground`}>
            </div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/car.svg" />
                </div>
                <div class="navbar-content-item title">Auto</div>
                <div class="hidden-navbar-logo" id="hidden-navbar-logo"></div>
                <div class="category-navbar__content">
                  {/* <div class="navbar-content-item">
                    <div class="val">{this.state.tutors}</div>
                    <div class="attr">Tutors</div>
                  </div>
                  <div class="navbar-content-item">
                    <div class="val">{this.state.sessions}</div>
                    <div class="attr">Sessions</div>
                  </div>
                  <div class="navbar-content-item">
                    <div class="val">{subCategories.length}</div>
                    <div class="attr">Subcategories</div>
                  </div> */}
                </div>
                <div class="category-navbar__buttons">
                  <a href="/learn" class="navbar-button first">Learn</a>
                  <a href="/tutor" class="navbar-button">Teach</a>
                </div>
              </div>
            </div>
          </div>
          
          <div class="category-content">
            <div class="category-content-item">
              <div class="content-item__desc">{desc}</div>
            </div>
            <div class="category-content-item">
              <div class="content-item__title">Subcategories</div>
              <div class="flex-nick">
                {
                  subCategories.map((item, idx) => (
                    <div key={idx} class="single-item">
                      <div class="single-item__image">
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Auto/${item.imgSrc.replace(' ', '%20')})`}} />
                      </div>
                      <div class="single-item__name">{item.name}</div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
        <div class="footer-category-link">
          <div class="category-navbar__buttons">
            <a href="/learn" class="navbar-button first">Learn</a>
            <a href="/tutor" class="navbar-button">Teach</a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
}
