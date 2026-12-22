const fs = require('node:fs');
const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const pagesDir = path.join(__dirname, 'src', 'pages');
const pages = fs.readdirSync(pagesDir).filter((file) =>
  file.endsWith('.pug') && file !== 'template.pug'
);

module.exports = (env, argv) => ({
  entry: path.join(__dirname, 'src', 'index.js'),
  output: {
    path: path.join(__dirname, 'dist'),
    filename: 'assets/[name].[contenthash].js',
    assetModuleFilename: 'images/[name].[contenthash][ext]',
    clean: argv.mode === 'production'
  },
  module: {
    rules: [
      { test: /\.pug$/, use: 'pug-loader' },
      { test: /\.(png|jpe?g|gif|svg)$/i, type: 'asset/resource' },
      { test: /\.s[ac]ss$/i, use: ['style-loader', 'css-loader', 'sass-loader'] }
    ]
  },
  plugins: [
    ...pages.map((page) => new HtmlWebpackPlugin({
      template: path.join(pagesDir, page),
      filename: page.replace(/\.pug$/, '.html')
    })),
    new HtmlWebpackPlugin({
      template: path.join(pagesDir, 'PageMain.pug'),
      filename: 'index.html'
    })
  ],
  devServer: {
    port: 9000,
    watchFiles: [path.join(__dirname, 'src'), path.join(__dirname, 'images')]
  }
});
