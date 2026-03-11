import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import { setPageView } from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class LanguageCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      subCategories: [
        { 
          name: 'ESL',
          imgSrc: 'ESL.jpeg'
        },
        { 
          name: 'Listening',
          imgSrc: 'Listening.jpeg'
        },
        { 
          name: 'Reading',
          imgSrc: 'Reading.png'
        },
        { 
          name: 'Sign Language',
          imgSrc: 'Sign.png'
        },
        { 
          name: 'Speaking',
          imgSrc: 'Speaking.jpeg'
        },
        { 
          name: 'Writing',
          imgSrc: 'Writing.jpeg'
        }
      ]
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/language');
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
        <DocumentTitle title='Language - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">
            <div class={`categoryTheFoldSection languageBackground`} id="category-background"></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/single-message.svg" />
                </div>
                <div class="navbar-content-item title">Language</div>
                <div class="hidden-navbar-logo" id="hidden-navbar-logo"></div>
                <div class="category-navbar__content">
                  {/* <div class="navbar-content-item">
                    <div class="val">857</div>
                    <div class="attr">Tutors</div>
                  </div>
                  <div class="navbar-content-item">
                    <div class="val">139</div>
                    <div class="attr">Sessions</div>
                  </div>
                  <div class="navbar-content-item">
                    <div class="val">6</div>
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
              <div class="content-item__desc">Do you know the difference between pollo and polla in Spanish? Not knowing the difference might cause embarrassment on the dating scene or whilst ordering food in a restaurant. Log in or sign up and learn or teach a language. It could be irresponsible not to. [This has been a public service announcement from QuickTutor. xoxo]</div>
            </div>
            <div class="category-content-item">
              <div class="content-item__title">Subcategories</div>
              <div class="flex-nick">
                {
                  subCategories.map((item, idx) => (
                    <div key={idx} class="single-item">
                      <div class="single-item__image">
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Language/${item.imgSrc.replace(' ', '%20')})`}} />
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
