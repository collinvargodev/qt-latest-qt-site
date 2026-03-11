import React from 'react';
import ReactHtmlParser from 'react-html-parser';
import './accordion.scss';

const arrowIconOpenUrl = '/assets/icons/arrow-down.svg';


class Accordion extends React.Component {
  constructor(props) {
    super(props);
  }

  render () {
    return (
      <div {...{ className: 'wrapper' }}>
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
          className: `accordion-item, ${opened && 'accordion-item--opened'}`,
          onClick: () => { this.setState({ opened: !opened }) }
        }}
      >
        <div {...{ className: 'accordion-item__line' }}>
          {
            icon
              ? (<img class="handbook-icon" src={icon} />)
              : null
          }
          <h3 {...{ className: 'accordion-item__title' }}>
            {title}
          </h3>
          {/* <span {...{ className: 'accordion-item__icon' }}/> */}
          <img 
            class="accordion-item__icon"
            src={ arrowIconOpenUrl }
            alt="arrow-icon" />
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