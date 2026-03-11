import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import {setPageView} from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class BusinessCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'Business',
      desc: "We have wondered, now that Trump University is closed: where can aspiring Belforts or Fiorinas go for bespoke tutoring in order to achieve their goals of getting on the Forbes Billionaires list? We have also thought about those who have watched Wolf of Wall Street a million times and are hooked on the series, Billions. But we’ve also considered the MBA students and even high school students, too. If business is your thing; or, if you want it to be; then, find a business tutor on QuickTutor. Need academic support in your business classes? Or business advice regarding your current business interests? Log in or sign up now!",
      subCategories: [
        {
         name: 'Business Management',
         imgSrc: 'Business Management.jpeg'
        }, 
       { 
         name: 'Economics & Accounting',
         imgSrc: 'Economics.jpeg'
       },
      //  { 
      //    name: 'Accounting',
      //    imgSrc: 'Accounting.jpeg'
      //  },
       { 
         name: 'Entrepreneurship',
         imgSrc: 'Entrepreneurship.jpeg'
       },
       { 
         name: 'Finance & Law',
         imgSrc: 'Finance.jpeg'
       },
      //  { 
      //    name: 'Law',
      //    imgSrc: 'Law.jpeg'
      //  },
        { 
          name: 'Information Systems',
          imgSrc: 'Information Systems.jpeg'
        },
        { 
          name: 'Marketing & Hospitality',
          imgSrc: 'Marketing.png'
        },
        // { 
        //   name: 'Hospitality',
        //   imgSrc: 'Hospitality.png'
        // },
        // { 
        //   name: 'Human Resources',
        //   imgSrc: 'Human Resources.jpeg'
        // },
        // { 
        //   name: 'Advertising',
        //   imgSrc: 'Advertising.jpeg'
        // },
        // { 
        //   name: 'Services',
        //   imgSrc: 'Services.png'
        // },
        // { 
        //   name: 'Healthcare',
        //   imgSrc: 'Healthcare.jpeg'
        // },
        // { 
        //   name: 'Public Relations',
        //   imgSrc: 'Public Relations.jpeg'
        // }
     ],
      tutors: 610,
      sessions: 559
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

    setPageView('/categories/business');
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
        <DocumentTitle title='Business - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection businessBackground`}>

            </div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/briefcase.svg" />
                </div>
                <div class="navbar-content-item title">Business</div>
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
                    <div class="val">{this.state.subCategories.length}</div>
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
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Business/${item.imgSrc.replace(' ', '%20')})`}} />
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
