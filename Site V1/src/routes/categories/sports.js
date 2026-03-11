import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class SportsCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Sports & Games',
      desc: "Whether it’s getting sweaty outdoors or thumb cramps indoors, QuickTutor won’t judge. But we might - if you’re not playing at your best. So level-up or get more runs on the board, either way, whatever the analogy, a sports or gaming tutor is only a couple of taps away. There’s a world of opportunities. Whatever your interests and whatever the weather. Imagine this (go on - shut your eyes and imagine ... oh hold up, you can’t. You need to read this): you’re a keen golfer, like the Don or the Trump boys. You could really do with a golfing tutor, but don’t have the luxury of billions in the bank so you don’t have one as part of your entourage. But worry not, just log on to QuickTutor and next time you’re teeing off take a golfing tutor with you. Just use the nifty built-in video calling feature! And if you’re a gamer whose holding back your mates on Fortnite or Mario Kart then get some tutoring on the down-low ... or even have your QuickTutor sit in on your next match. Endless possibilities are available to help you be at your very best. You’re welcome! Now, go on - log in or sign up!",
      subCategories: [
        { 
          name: 'Extreme Sports',
          imgSrc: 'Extreme Sports.png'
        },
        { 
          name: 'Fantasy Sports',
          imgSrc: 'Fantasy Sports.jpeg'
        },
        { 
          name: 'Mind Sports',
          imgSrc: 'Mind Sports.jpeg'
        },
        { 
          name: 'Physical Sports',
          imgSrc: 'Physical Sports.jpeg'
        },
        { 
          name: 'Skills Training',
          imgSrc: 'Skills Training.jpeg'
        },
        { 
          name: 'eSports',
          imgSrc: 'eSports.jpeg'
        }
      ],
      tutors: 354,
      sessions: 144
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/sportsandgames');
    window.addEventListener('scroll', this.handleScroll);

    $(".active-link").on('touchstart', function() {
      if ($(this).hasClass('active')) {
        $(this).removeClass('active');
      } else {
        $(this).addClass('active');
      }
    })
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

  render(props, {name, email, phone, subject, showText}) {
    const {title, desc, subCategories} = this.state;
    return (
      <div class="category-body">
        <Header />
        <DocumentTitle title='Sports - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection sportsBackground`}></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/sport.svg" />
                </div>
                <div class="navbar-content-item title">Sports & Games</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Sports/${item.imgSrc.replace(' ', '%20')})`}} />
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
