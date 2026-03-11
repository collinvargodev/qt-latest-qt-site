import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class TechnologyCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Technology',
      desc: 'For those of you who like toiling away in the dark, shine the light of your wisdom on those less tech savvy. Whether you’re a guru or a technophobe, there’s support aplenty for needy students on QuickTutor. From lifting the lid on the simplest of tech issues to complex mobile app algorithms, whatever your needs - a tech tutor awaits. So the next time grammy calls asking about how to open her computer in recovery mode or a buddy you know wants to get into UX design, there’s only one place to point them ... QuickTutor!',
      subCategories: [
        { 
          name: 'Gaming',
          imgSrc: 'Gaming.png'
        },
        { 
          name: 'Hardware',
          imgSrc: 'Hardware.png'
        },
        { 
          name: 'Programming',
          imgSrc: 'Programming.png'
        },
        { 
          name: 'Software',
          imgSrc: 'Software.jpeg'
        },
        { 
          name: 'Tech Repairs',
          imgSrc: 'Tech Repairs.png'
        },
        { 
          name: 'Information Technology',
          imgSrc: 'Information Technology.jpeg'
        },
      ],
      tutors: 272,
      sessions: 190
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/technology');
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
        <DocumentTitle title='Technology - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection technologyBackground`}></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/tv.svg" />
                </div>
                <div class="navbar-content-item title">Technology</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Technology/${item.imgSrc.replace(' ', '%20')})`}} />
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
