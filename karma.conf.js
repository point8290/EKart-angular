module.exports = function (config) {
  config.set({
    coverageReporter: {
      dir: require("path").join(__dirname, "./coverage/collab"),
      subdir: ".",
      reporters: [{ type: "html" }, { type: "text-summary" }],
      check: {
        global: {
          statements: 80,
          branches: 80,
          functions: 80,
          lines: 80,
        },
      },
    },
  });
};
