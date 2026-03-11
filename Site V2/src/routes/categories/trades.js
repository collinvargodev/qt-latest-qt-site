import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class TradesCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Trades',
      desc: "Courtney wants to do a spot of DYI in her new pad. She’s picked up some flat pack furniture from that Swedish company (the one with the yummy meatballs). When she gets home, she connects with Darren - who’s a chippy. He makes extra cash on the side by sharing what he knows on QuickTutor. In their initial session, Darren gives Courtney a list of things to buy from the hardware store. In their second session, he gives her some tips for installing the new bathroom cabinets. Next thing you know, Courtney’s replacing the taps in the kitchen.<br /><br />Oh, and then Courtney teaches Darren bookkeeping (he might be a good tradesmen but he's a bit crap when it comes to keeping track of his expenses)! See, that’s the thing: everyone has something that they can teach and often something that they want to learn, too. With QuickTutor, you really can learn anything and teach anyone. Log in or Sign up!",
      subCategories: [
        { 
          name: 'General Trades',
          imgSrc: 'General Trades.png'
        },
        { 
          name: 'Construction',
          imgSrc: 'Construction.jpeg'
        },
        { 
          name: 'Transportation',
          imgSrc: 'Transportation.jpeg'
        },
        { 
          name: 'Automotive',
          imgSrc: 'Automotive.png'
        },
        { 
          name: 'Service Trades',
          imgSrc: 'Service Trades.jpeg'
        },
        { 
          name: 'Manufacturing',
          imgSrc: 'Manufacturing.png'
        },
        { 
          name: 'Home Trades',
          imgSrc: 'Home Trades.jpeg'
        }
      ],
      tutors: 169,
      sessions: 117
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/trades');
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
        <DocumentTitle title='Trades - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection tradesBackground`}></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/auto.png" />
                </div>
                <div class="navbar-content-item title">Trades</div>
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
              <div class="content-item__desc">Courtney wants to do a spot of DYI in her new pad. She’s picked up some flat pack furniture from that Swedish company (the one with the yummy meatballs). When she gets home, she connects with Darren - who’s a chippy. He makes extra cash on the side by sharing what he knows on QuickTutor. In their initial session, Darren gives Courtney a list of things to buy from the hardware store. In their second session, he gives her some tips for installing the new bathroom cabinets. Next thing you know, Courtney’s replacing the taps in the kitchen.<br /><br />Oh, and then Courtney teaches Darren bookkeeping (he might be a good tradesmen but he's a bit crap when it comes to keeping track of his expenses)! See, that’s the thing: everyone has something that they can teach and often something that they want to learn, too. With QuickTutor, you really can learn anything and teach anyone. Log in or Sign up!</div>
            </div>
            <div class="category-content-item">
              <div class="content-item__title">Subcategories</div>
              <div class="flex-nick">
                {
                  subCategories.map((item, idx) => (
                    <div key={idx} class="single-item">
                      <div class="single-item__image">
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Trades/${item.imgSrc.replace(' ', '%20')})`}} />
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
