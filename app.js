let state = reactive({message: "Hello Jiggle.js",});

function renderApp() {
  render("#container", `<h1>${state.message}</h1>`);
}

renderApp()

setTimeout(() => {
  state.message = "Hello World";
}, 1000);
