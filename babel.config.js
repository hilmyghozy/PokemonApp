module.exports = {
  presets: [
    'module:@react-native/babel-preset',
    '@babel/preset-typescript',
    '@babel/preset-react',
  ],
  plugins: [
    ['dotenv-import', {
      'moduleName': '@env',
      'path': '.env',
      'safe': false,
      'allowUndefined': true
    }]
  ]
};