import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import { setPageView } from '../../assets/js/utils';
import './index.css';
let scrollCount = 0;


export default class AcademicsCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Academics',
      desc: 'Sam was in class earlier today. He spent the entire time on a popular social networking site – the one that they made a movie about, with the twin characters played by the same actor... anyhow, point is – Sam wasn’t concentrating; and of course, as the story goes and as luck would have it, he has a paper due the next morning based on today’s class! Instead of freaking out: he does QuickTutor and chill. There he finds Jem. She knows a thing or two about Equity & Trusts. After only 45 minutes, Sam has gotten his head around the key concepts; so Jem uses the remaining 15 minutes of their session to share with Sam another bit of wisdom – her spaghetti Bolognese recipe! That’s the thing: with QuickTutor you really can learn anything, teach anyone. Anything. Anytime. Anywhere. Share what you know. Or learn what you don’t. Or do both. [Either way: chill].',
      subCategories: [
         {
          name: 'Extracurricular',
          imgSrc: 'Extracurricular.jpeg'
         }, 
        { 
          name: 'Language Arts',
          imgSrc: 'Language%20Arts.jpeg'
        },
        { 
          name: 'Mathematics',
          imgSrc: 'Mathematics.jpeg'
        },
        { 
          name: 'Social Studies',
          imgSrc: 'Social%20Studies.jpeg'
        },
        { 
          name: 'Test Prep',
          imgSrc: 'Test Prep.jpeg'
        },
        { 
          name: 'The Sciences',
          imgSrc: 'The Sciences.jpeg'
        }
      ],
      tutors: 1054,
      sessions: 270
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

    setPageView('/categories/academics');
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
    const {title, desc, subCategories, tutors, sessions} = this.state;
    return (
      <div class="category-body">
        <Header />
        <DocumentTitle title='Academics - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div class={`categoryTheFoldSection academicBackground`} id="category-background">
            </div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/academics.svg" />
                </div>
                <div class="navbar-content-item title">Academics</div>
                <div class="hidden-navbar-logo" id="hidden-navbar-logo"></div>
                <div class="category-navbar__content">
                  {/* <div class="navbar-content-item">
                    <div class="val">{tutors}</div>
                    <div class="attr">Tutors</div>
                  </div>
                  <div class="navbar-content-item">
                    <div class="val">{sessions}</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/academics/${item.imgSrc.replace(' ', '%20')})`}} />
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
