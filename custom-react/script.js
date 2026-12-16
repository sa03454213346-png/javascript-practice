// Mini React - apna JSX object + render function (vanilla JS)

const reactElement = {
  type: "a",
  props: { href: "https://google.com", target: "_blank" },
  children: "Click me to visit google"
}

function customRender(reactElement, container) {
  const newelement = document.createElement(reactElement.type)
  newelement.innerHTML = reactElement.children

  for (let key in reactElement.props) {
    newelement.setAttribute(key, reactElement.props[key])
  }

  container.appendChild(newelement)
}

const root = document.querySelector("#root")
customRender(reactElement, root)
