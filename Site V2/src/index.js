// Apply global CSS styles in src/style/index.css
import './style/index.css';
// Apply Nick's CSS for mobile in src/mobileCss/nickMobile.css
import './mobileCss/nickMobile.css';
import 'toastr/build/toastr.css'
import firebase from 'firebase'
import toastr from 'toastr'
import { h, render } from 'preact';
import ReactGA from 'react-ga';
import { initializeReactGA } from './assets/js/utils';

initializeReactGA(ReactGA, 'UA-139254131-1');

toastr.options = {
  "positionClass": "toast-bottom-center"
}

var config = {
  apiKey: "AIzaSyC5eZ0PW9mbUc-wOIBl38vkGW5IE6ogXb4",
  authDomain: "quicktutor-3c23b.firebaseapp.com",
  databaseURL: "https://quicktutor-3c23b.firebaseio.com",
  projectId: "quicktutor-3c23b",
  storageBucket: "quicktutor-3c23b.appspot.com",
  messagingSenderId: "306650114424"
};

firebase.initializeApp(config);


let root;
function init() {
	let App = require('./components/app').default;
	root = render(<App />, document.body, root);
}

// register ServiceWorker via OfflinePlugin, for prod only:
if (process.env.NODE_ENV==='production') {

}

// in development, set up HMR:
if (module.hot) {
	//require('preact/devtools');   // turn this on if you want to enable React DevTools!
	module.hot.accept('./components/app', () => requestAnimationFrame(init) );
}

init();
