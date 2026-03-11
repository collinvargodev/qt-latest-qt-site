import React from 'react';
import ReactHtmlParser from 'react-html-parser';
import './accordion.scss';

const arrowIconOpenUrl = '/assets/icons/cross-purple@1x.svg';
const arrowIconCloseUrl = '/assets/icons/plus.svg';
const arrowIconCloseHoverUrl = '/assets/icons/plus-purple.svg';

class Accordion extends React.Component {
  constructor(props) {
    super(props);
  }

  render () {
    return (
      <div {...{ className: 'faq-accordion' }}>
        <ul {...{ className: 'accordion-list' }}>
          {this.props.data.map((item, key) => {
            return (
              <li {...{ className: 'accordion-list__item', key }}>
                <AccordionItem {...item} />
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
}

class AccordionItem extends React.Component {
  state = {
    opened: false
  }

  componentDidMount() {
    $(".accordion-item__line").hover(function () {
      if (window.outerWidth > 1000) {
        $(this).toggleClass('hover');
      }
    });
  }
  
  render () {
    const {
      props: {
        paragraph,
        title,
        icon,
        isList
      },
      state: {
        opened
      }
    } = this
    
    return (
      <div
        {...{
          className: `accordion-item, ${opened && 'accordion-item--opened'}`
        }}
      >
        <div {...{ className: 'accordion-item__line' ,
          onClick: () => { this.setState({ opened: !opened }) }}}>
          {
            icon
              ? (<img class="handbook-icon" src={icon} />)
              : null
          }
          <h3 {...{ className: 'accordion-item__title' }}>
            {title}
          </h3>
          <img 
            class="accordion-item__icon"
            src={ opened ? arrowIconOpenUrl : arrowIconCloseUrl }
            alt="arrow-icon"
          />
          <img 
            class="accordion-item__icon hover-icon"
            src={ arrowIconCloseHoverUrl }
            alt="arrow-icon"
          />
        </div>
          <div {...{ className: 'accordion-item__inner' }}>
            <div {...{ className: 'accordion-item__content' }}>
              {
                isList ?
                  paragraph.map((item, key) => {
                    return (
                      <div {...{ className: 'accordion-item__subcontent', key }}>
                        <h4 {...{ className: 'accordion-item__subtitle' }}>{item.subTitle}</h4>
                        <p {...{ className: 'accordion-item__paragraph' }}>
                          {item.subParagraph}
                        </p>
                      </div>
                    )
                  })
                :
                  (
                    <p {...{ className: 'accordion-item__paragraph' }}>
                      {ReactHtmlParser(paragraph)}
                    </p>
                  )
              }
            </div>
          </div>
      </div>
    )
  }
}

export default Accordion;