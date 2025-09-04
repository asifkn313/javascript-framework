const depsMap = new Map(); // deps -> dependency
let currentEffect = null;
const effectsStack = [];

function createEffect(fn) {
  const effect = function effect(...args) {
    if (effectsStack.indexOf(currentEffect) === -1) {
      try {
        currentEffect = effect;
        effectsStack.push(currentEffect);
        return fn(...args);
      } finally {
        effectsStack.pop();
        currentEffect = effectsStack[effectsStack.length - 1];
      }
    }
  };
  effect();
}

function render(element, content) {
  const app = document.querySelector(element);
  if (app !== null) {
    app.innerHTML = content;
  }
}

function reactive(obj) {
  const reactiveObj = {};
  const keys = Object.keys(obj);

  keys.forEach((key) => {
    let value = obj[key];

    Object.defineProperty(reactiveObj, key, {
      get() {
        console.log(`Getting value for ${value}`);
        track(reactiveObj, key);
        return value;
      },
      set(newValue) {
        if (newValue !== value) {
          value = newValue;
          trigger(reactiveObj, key);
        }
      },
    });
  });

  return reactiveObj;
}

function track(target, key) {
  if (currentEffect) {
    let deps = depsMap.get(target);
    if (!deps) {
      deps = new Map();
      depsMap.set(target, deps);
    }
    let dep = deps.get(key);
    if (!dep) {
      dep = new Set();
      deps.set(key, dep);
    }
    dep.add(currentEffect);
  }
}

function trigger(target, key) {
  let deps = depsMap.get(target);
  if (!deps) return;
    let dep = deps.get(key);
    if (dep) {
      const effectsToRun = new Set(dep);
      effectsToRun.forEach((effect) => {effect()});
    }
}

// function render(element, content) {
//   const app = document.querySelector(element);
//   if (app !== null) {
//     app.innerHTML = content;
//   }
// }

// function reactive(obj) {
//   const reactiveObj = {};
//   const keys = Object.keys(obj);

//   keys.forEach((key) => {
//     let value = obj[key];

//     Object.defineProperty(reactiveObj, key, {
//       get() {
//         console.log(`Getting value for ${value}`)
//         return value;
//       },
//       set(newValue) {
//         console.log(`Setting value for ${newValue}`)
//         value = newValue;
//         renderApp();
//       },
//     });
//   });

//   return reactiveObj;
// }
