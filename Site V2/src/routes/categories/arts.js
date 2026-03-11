import { h, Component } from 'preact';
import Header from '../../components/newHeader';
import Footer from '../../components/footer'
import DocumentTitle from 'react-document-title';
import { setPageView } from '../../assets/js/utils';
import './index.css';

let scrollCount = 0;

export default class ArtsCategory extends Component {
  constructor(props) {
    super(props)

    this.state = {
      title: 'The Arts',
      desc: "Ever read Shakespeare? Nope? Neither had Sal but he wanted to get down with the classics and needed a bit of help deciphering some of that oldy, worldy and somewhat wordy, English. So, he logged into QuickTutor and within minutes he had hooked up a session with Pete. Now Sal’s a bit obsessed (to put it politely) with Shakespeare and is even planning a trip to London to visit the Globe Theatre! Nice one Sal. (Don’t forget your toothbrush!). <br /><br /> As for Nidya, she considers herself a future Banksy. But rather than getting in trouble with the po po (and, as her folks weren’t too keen on her using the exterior walls of the family crib either) she went on to QuickTutor and connected with Daniel. Daniel does one-on-one sessions at his studio and, as luck would have it, it’s only a mile away from Nidya. <br /><br /> Daniel makes some extra cash and Nidya gets all the advice and blank surfaces an artist-in-the-making could possibly need. We'll talk about Tommy another day. (He's the actor who connects with an acting tutor on QuickTutor every time he has an audition ... Smart cookie!). Don’t be shy. Get Arty-Farty (more arty than farty, please). Log in or sign up today!",
      subCategories: [
        { 
          name: 'Applied Arts',
          imgSrc: 'Applied Arts.jpeg'
        },
        { 
          name: 'Art Criticism',
          imgSrc: 'Art Criticism.png'
        },
        { 
          name: 'Art History',
          imgSrc: 'Art History.png'
        },
        { 
          name: 'Literary Arts',
          imgSrc: 'Literary Arts.jpeg'
        },
        { 
          name: 'Performing Arts',
          imgSrc: 'Performing Arts.png'
        },
        { 
          name: 'Visual Arts',
          imgSrc: 'Visual Arts.jpeg'
        }
      ],
      tutors: 236,
      sessions: 139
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

    setPageView('/categories/arts');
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
        <DocumentTitle title='Arts - QuickTutor' />      
        <div class="body-nick language-category" id="category-page">
          <div class="category-header-sticky">

            <div id="category-background" class={`categoryTheFoldSection artBackground`}>

            </div>
            <div class="category-navbar">
              <div class="category-navbar-content" id="category-navbar-content">
                <div class="navbar-logo" id="navbar-logo">
                  <img src="/assets/icons/community-icons/layer.svg" />
                </div>
                <div class="navbar-content-item title">The Arts</div>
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
              <div class="content-item__desc">Ever read Shakespeare? Nope? Neither had Sal but he wanted to get down with the classics and needed a bit of help deciphering some of that oldy, worldy and somewhat wordy, English. So, he logged into QuickTutor and within minutes he had hooked up a session with Pete. Now Sal’s a bit obsessed (to put it politely) with Shakespeare and is even planning a trip to London to visit the Globe Theatre! Nice one Sal. (Don’t forget your toothbrush!). <br /><br /> As for Nidya, she considers herself a future Banksy. But rather than getting in trouble with the po po (and, as her folks weren’t too keen on her using the exterior walls of the family crib either) she went on to QuickTutor and connected with Daniel. Daniel does one-on-one sessions at his studio and, as luck would have it, it’s only a mile away from Nidya. <br /><br /> Daniel makes some extra cash and Nidya gets all the advice and blank surfaces an artist-in-the-making could possibly need. We'll talk about Tommy another day. (He's the actor who connects with an acting tutor on QuickTutor every time he has an audition ... Smart cookie!). Don’t be shy. Get Arty-Farty (more arty than farty, please). Log in or sign up today!</div>
            </div>
            <div class="category-content-item">
              <div class="content-item__title">Subcategories</div>
              <div class="flex-nick">
                {
                  subCategories.map((item, idx) => (
                    <div key={idx} class="single-item">
                      <div class="single-item__image">
                        <div class="img-tag" style={{ backgroundImage: `url(/assets/qt-cdn/categories/Arts/${item.imgSrc.replace(' ', '%20')})`}} />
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
