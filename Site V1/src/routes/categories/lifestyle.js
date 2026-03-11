import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import { setPageView } from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class HealthCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Lifestyle',
      desc: 'Live life with style. Your style. There’s one life to live and all, so what are you waiting for! Whether it’s fashion or grooming, makeup or feng shui, the lifestyle category holds an abundance of possibilities. The only limitation is your own imagination. Let QuickTutor feed it! Log in or signup now.',
      subCategories: [
        { 
          name: 'Careers',
          imgSrc: 'Careers.png',
        },
        { 
          name: 'Cooking & Baking',
          imgSrc: 'Cooking_Baking.jpeg',
        },
        { 
          name: 'Creations',
          imgSrc: 'Creations.jpeg',
        },
        { 
          name: 'Fitness',
          imgSrc: 'Fitness.jpeg',
        },
        { 
          name: 'Motivation & Consulting',
          imgSrc: 'Motivation_Consulting.jpeg',
        },
        { 
          name: 'Travel Destinations',
          imgSrc: 'Travel Destinations.png',
        },
      ],
      tutors: 652,
      sessions: 200
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/lifestyle');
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
        <DocumentTitle title='Lifestyle - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div class={`categoryTheFoldSection lifeBackground`} id="category-background"></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/single-user.svg" />
                </div>
                <div class="navbar-content-item title">Lifestyle</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Lifestyle/${item.imgSrc.replace(' ', '%20')})`}} />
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
