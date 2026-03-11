import { h, Component } from 'preact';

let scrollCount = 0;

export default class Ita extends Component {

  componentDidMount() {
    // This is here because the PDF viewer breaks after the project is built
    // for some reason and is tiny. We have to manually make it full screen
    // and hide the body's scroll bar which blocks the PDF's scroll bar.
    document.body.style["overflow"] = "hidden";
  }

  component

  render() {
    return (
      <object data="../../assets/qt-cdn/ita.pdf" type="application/pdf" style="height: 100vh; width: 100vw;">
        <embed src="../../assets/qt-cdn/ita.pdf" type="application/pdf" />
      </object>
    );
  }
}
