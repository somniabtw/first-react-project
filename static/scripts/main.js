'use strict'

let rootContainer = document.querySelector('#root');

class Logo extends React.Component {
    render() {
        return React.createElement(
            "a", {
                className: 'navbar-brand',
                href: this.props.hrefUrl
            }, this.props.hrefText,
            React.createElement(
                'img',
                {
                    src: this.props.src,
                    alt: this.props.alt,
                    width: this.props.width,
                    height: this.props.height,
                    title: this.props.hrefText
                }
            )
        )
    }
}

ReactDOM.render(
    React.createElement(Logo, {
        hrefUrl: '/',
        hrefText:'Ковбаса INC',
        src: 'static/images/logo.png',
        alt: 'Ковбаса INC',
        title: 'Ковбаса INC',
        width: '60px',
        height: '60px'

    }), rootContainer
);