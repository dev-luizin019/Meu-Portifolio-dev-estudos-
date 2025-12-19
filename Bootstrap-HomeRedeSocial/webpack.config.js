"use strict";

const path = require("path");
const autoprefixer = require("autoprefixer");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const devMode = process.env.NODE_ENV !== "production";

module.exports = {
  mode: devMode ? "development" : "production",
  entry: {
    home: "./client/src/js/home.js",
    login: "./client/src/js/login.js",
  },
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "./client/dist"),
    clean: true,
  },
  devServer: {
    static: path.resolve(__dirname, "./client/dist"),
    port: 8080,
    hot: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./client/src/views/home.ejs",
      filename: "home.html",
      chunks: ["home"],
    }),
    new HtmlWebpackPlugin({
      template: "./client/src/views/login.ejs",
      filename: "login.html",
      chunks: ["login"],
    }),
    new MiniCssExtractPlugin({
      filename: devMode ? "[name].css" : "[name].[contenthash].css",
    }),
  ],
  module: {
    rules: [{
      test: /\.ejs$/,
      use: [
        {
          loader: "ejs-loader",
          options: {
            esModule: false,
          },
        },
      ],
    },
      {
        test: /\.s[ac]ss$/i,
        use: [
          devMode ? "style-loader" : MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [autoprefixer],
              },
            },
          },
          "sass-loader",
        ],
      },
      {
        test: /\.css$/,
        use: [
          devMode ? "style-loader" : MiniCssExtractPlugin.loader,
          "css-loader",
        ],
      },
    ],
  },
};
