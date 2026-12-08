'use strict'

let rootContainer = document.querySelector('#root');

class Logo extends React.Component {
    render()
    {
        return React.createElement(
            "a",
            {
                className: 'navbar-brand',
                href: this.props.hrefUrl
            },
            this.props.hrefText,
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

class NavbarButton extends React.Component
{
    render()
    {
        return React.createElement(
            "button",
            {
                className: "navbar-toggler " + this.props.className,
                type: this.props.type,
                "data-bs-toggle": "collapse",
                "data-bs-target": this.props.dataBsTarget,
                "aria-controls": this.props.ariaControls,
                "aria-expanded": this.props.ariaExpanded,
                "aria-label": this.props.ariaLabel
            },
            React.createElement(
                "span",
                { className: this.props.iconClassName },
                null
            )
        );
    }
}

class LiElement extends React.Component
{
    render()
    {
        return React.createElement(
            "li",
            {
                className: this.props.className || null
            },
            this.props.children
        )
    }
}
class UlElement extends React.Component
{
    render()
    {
        return React.createElement(
            "ul",
            {
                className: this.props.className
            },
            this.props.children
        );
    }
}
class DropdownItem extends React.Component
{
    render()
    {
        return React.createElement(
            "a",
            {
                className: "dropdown-item",
                href: this.props.hrefUrl
            },
            this.props.text
        );
    }
}

class DropdownDivider extends React.Component
{
    render()
    {
        return React.createElement(
            "hr",
            { className: this.props.className },
            null
        );
    }
}

class SearchComponent extends React.Component
{
    render()
    {
        return React.createElement(
            "form",
            {
                className: this.props.formClassName,
                role: this.props.formRole
            },
            React.createElement(
                "input",
                {
                    className: this.props.inputClassName,
                    type: this.props.inputType,
                    placeholder: this.props.inputPlaceholder,
                    "aria-label": this.props.inputAriaLabel
                }, null),
            React.createElement(
                "button",
                {
                    className: this.props.buttonClassName,
                    type: this.props.buttonType
                }, this.props.buttonText)
        );
    }
}


ReactDOM.render(
    React.createElement(
        "div",
        { className: 'container-fluid' },
        React.createElement(Logo, {
            hrefUrl: '/',
            hrefText: 'Ковбаса INC',
            src: 'static/images/icon.png',
            alt: 'Ковбаса INC',
            width: 60,
            height: 60
        }),
        React.createElement(NavbarButton, {
            className: '',
            type: 'button',
            dataBsTarget: '#navbarSupportedContent',
            ariaControls: 'navbarSupportedContent',
            ariaExpanded: false,
            ariaLabel: 'Toggle navigation',
            iconClassName: 'navbar-toggler-icon'
        }),
        React.createElement(
            "div",
            {
                className: "collapse navbar-collapse",
                id: "navbarSupportedContent"
            },
            React.createElement(
                UlElement,
                {
                    className: "navbar-nav me-auto mb-2 mb-lg-0"
                },
                ///////////////////////
                React.createElement(
                    LiElement,
                    { className: 'nav-item' },
                    React.createElement(
                        "a",
                        {
                            className: 'nav-link active',
                            "aria-current": "page",
                            href: "#"
                        },
                        "Home"
                    )
                ),
                ///////////////////////
                React.createElement(
                    LiElement,
                    { className: 'nav-item' },
                    React.createElement(
                        "a",
                        {
                            className: 'nav-link',
                            href: "#"
                        },
                        "Link"
                    )
                ),
                ///////////////////////
                React.createElement(
                    LiElement,
                    { className: 'nav-item dropdown' },

                    React.createElement(
                        "a",
                        {
                            className: 'nav-link dropdown-toggle',
                            href: "#",
                            role: "button",
                            "data-bs-toggle": "dropdown",
                            "aria-expanded": false
                        },
                        "Dropdown"
                    ),
                    React.createElement(
                        UlElement,
                        { className: "dropdown-menu" },

                        React.createElement(
                            LiElement,
                            {},
                            React.createElement(
                                DropdownItem,
                                {
                                    hrefUrl: "#",
                                    text: "Action"
                                }
                            )
                        ),
                        React.createElement(
                            LiElement,
                            {},
                            React.createElement(
                                DropdownItem,
                                {
                                    hrefUrl: "#",
                                    text: "Another action"
                                }
                            )
                        ),
                        React.createElement(
                            LiElement,
                            {},
                            React.createElement(
                                DropdownDivider,
                                {
                                    className: "dropdown-divider"
                                }
                            )
                        ),
                        React.createElement(
                            LiElement,
                            {},
                            React.createElement(
                                DropdownItem,
                                {
                                    hrefUrl: "#",
                                    text: "Something else here"
                                }
                            )
                        )
                    )
                ),
                ///////////////////////
                React.createElement(
                    LiElement,
                    { className: 'nav-item' },
                    React.createElement(
                        "a",
                        {
                            className: 'nav-link disabled',
                            "aria-disabled": true
                        },
                        "Disabled"
                    )
                )
            ),
            ///////////////////////
            React.createElement(
                SearchComponent,
                {
                    formClassName: 'd-flex',
                    formRole: 'search',
                    inputClassName: 'form-control me-2',
                    inputType: 'search',
                    inputPlaceholder: 'Search',
                    inputAriaLabel: 'Search',
                    buttonClassName: 'btn btn-outline-success',
                    buttonType: 'submit',
                    buttonText: 'Search'
                }
            )
        )
    ),
    rootContainer
);
