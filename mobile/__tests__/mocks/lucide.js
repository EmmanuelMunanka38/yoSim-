const React = require('react');
const { View } = require('react-native');

module.exports = new Proxy({ __esModule: true }, {
  get(target, name) {
    if (name === '__esModule') return true;
    return function MockIcon() { return React.createElement(View, { testID: `icon-${String(name)}` }); };
  },
});
