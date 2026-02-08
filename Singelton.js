const Config = (function () {
  let instance;

  function createInstance() {
    return { appName: "MyApp", version: "1.0.0" };
  }

  return {
    getInstance: function () {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

const c1 = Config.getInstance();

console.log(c1);