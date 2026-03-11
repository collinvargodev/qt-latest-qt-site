import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import { setPageView } from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class OutdoorsCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Outdoors',
      desc: "Climb every mountain, ford every stream, follow every rainbow, 'til you find your dream!* Do it! Climb every mountain! What are you waiting for?! There is a place in Indonesia away from the tourists (can’t say anything more, as don’t want it spoilt by tourists). It is a bit of a hike, but the destination itself is the ultimate prize for all your efforts. Hasan can tell you how to get there (by day he works for local government but when he’s not pushing paper he’s off on adventures). From pre-planning and throughout, Hasan can be there for you. Your own personal adventure tutor! Maybe you are already an outdoorsy type like Bear Grylls and just need a little inspiration for your next trip. Or maybe you simply want some tips for your next camping trip with your mates ... or even inspiration for your bucket list. QuickTutor has it all; for the novices through to the experts. So login or sign up now!*If you recognize the words as the lyrics from a song from the Sound of Music, then bonus points to you ... maybe check out the Arts category, too!",
      subCategories: [
        { 
          name: 'Land & Water',
          imgSrc: 'Land_Water.jpeg'
        },
        { 
          name: 'Life Identification',
          imgSrc: 'Life Identification.jpeg'
        },
        { 
          name: 'Outdoor Activities',
          imgSrc: 'Outdoor Activities.png'
        },
        { 
          name: 'Outdoors Prep',
          imgSrc: 'Outdoors Prep.jpeg'
        },
        { 
          name: 'Seasonal',
          imgSrc: 'Seasonal.png'
        },
        { 
          name: 'Survival',
          imgSrc: 'Survival.png'
        }
      ],
      tutors: 87,
      sessions: 57
    }
  }

  // if need class change on all pages then move 34-54 to header component
  componentDidMount() {
    setPageView('/categories/outdoors');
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
        <DocumentTitle title='Outdoors - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection outdoorBackground`}></div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/compass.svg" />
                </div>
                <div class="navbar-content-item title">Outdoors</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Outdoors/${item.imgSrc.replace(' ', '%20')})`}} />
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
