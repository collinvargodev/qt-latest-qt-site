import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class HealthCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Health & Wellness',
      desc: 'The essential place to get inspired. Perhaps you’re feeling in a rut and want to break some bad habits. Or maybe you want tutoring on switching over to a vegan diet. Perhaps you need a little inspiration for leading a healthier way of life. Or maybe you could do with weekly sessions with your very own tutor in order to build upon your current health and wellness pursuits. Whatever you are looking for, this category is bound to satisfy the needs of everyone looking to make the very most out of life. Log in or sign up now!',
      subCategories: [
        { 
          name: 'General Health',
          imgSrc: 'General Health.jpeg'
        },
        { 
          name: 'Illness',
          imgSrc: 'Illness.jpeg'
        },
        { 
          name: 'Medicine',
          imgSrc: 'Medicine.jpeg'
        },
        { 
          name: 'Nutrition',
          imgSrc: 'Nutrition.jpeg'
        },
        { 
          name: 'Physical Exercise',
          imgSrc: 'Physical Exercise.jpeg'
        },
        { 
          name: 'Self-Care',
          imgSrc: 'Self-Care.jpeg'
        },
      ],
      tutors: 75,
      sessions: 68
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/healthandwellness');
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

  render() {
    const {title, desc, subCategories} = this.state;
    return (
      <div class="category-body">
        <Header />
        <DocumentTitle title='Health and Wellness - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection healthBackground`}></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/heartbeat.svg" />
                </div>
                <div class="navbar-content-item title">Health</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Health/${item.imgSrc.replace(' ', '%20')})`}} />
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
