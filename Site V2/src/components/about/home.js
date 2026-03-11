import { h, Component } from 'preact';

export default class Home extends Component {
  render() {
    return (
      <div class="aboutBoxes old-global-css">
      <div class="col-4 left">
      <h2 style="color:#593f7b;">Get tutors instantly</h2>
      <img src="assets/qt-cdn/home/about/1.jpg" />
      <p>Get a tutor with the tap of a button.
Connect, message, and schedule in-person or video-call tutoring sessions. Payments are simple and easy. </p>

     </div>
     <div class="col-4 left">
     <h2 style="color:#475c8f;">Anytime, anywhere</h2>
     <img src="assets/qt-cdn/home/about/2.jpg" />
     <p>All night study sessions. Quick questions. Tutorials. Or learning for fun. We’ve got you covered anytime, anywhere, 24/7.</p>

     </div>
     <div class="col-4 left">
     <h2 style="color:#02ae3a;">Make money tutoring</h2>
     <img src="assets/qt-cdn/home/about/3.jpg" />
     <p>Tutors set their own prices, work on their own schedule, and are provided tools to earn more money. </p>

     </div>
      </div>
    );
  }
}
