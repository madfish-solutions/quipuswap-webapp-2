/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-require-imports */
const CracoAlias = require('craco-alias');
const webpack = require('webpack');

module.exports = {
  babel: {
    presets: ['@babel/preset-typescript'],
    plugins: [
      'babel-plugin-transform-typescript-metadata',
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      ['@babel/plugin-proposal-class-properties', { loose: true }],
      ['@babel/plugin-transform-private-property-in-object', { loose: true }],
      ['@babel/plugin-transform-private-methods', { loose: true }]
    ],
    loaderOptions: babelLoaderOptions => {
      return babelLoaderOptions;
    }
  },
  webpack: {
    configure: webpackConfig => {
      webpackConfig.resolve.alias = {
        ...webpackConfig.resolve.alias,
        'bignumber.js': require.resolve('./src/shims/bignumber-runtime.js')
      };
      webpackConfig.resolve.fallback = {
        ...webpackConfig.resolve.fallback,
        process: require.resolve('process/browser'),
        zlib: require.resolve('browserify-zlib'),
        stream: require.resolve('stream-browserify'),
        util: require.resolve('util'),
        buffer: require.resolve('buffer'),
        asset: require.resolve('assert'),
        crypto: require.resolve('crypto-browserify'),
        url: require.resolve('url'),
        os: require.resolve('os-browserify/browser'),
        https: require.resolve('https-browserify'),
        http: require.resolve('stream-http'),
        path: require.resolve('path-browserify'),
        'node-fetch': require.resolve('node-fetch-native'),
        fs: false
      };
      webpackConfig.plugins.push(
        new webpack.ProvidePlugin({
          Buffer: ['buffer', 'Buffer'],
          process: 'process/browser'
        })
      );

      // CRA's catch-all asset rule excludes .js and .mjs, but not .cjs. Without this,
      // require('bignumber.cjs') is the URL string /static/media/bignumber.[hash].cjs,
      // and Object.setPrototypeOf throws because that string is not an object.
      const oneOfRule = webpackConfig.module.rules.find(rule => Array.isArray(rule.oneOf));
      const assetRule = oneOfRule.oneOf.find(rule => rule.type === 'asset/resource' && Array.isArray(rule.exclude));
      assetRule.exclude.push(/\.cjs$/);

      return webpackConfig;
    }
  },
  plugins: [
    {
      plugin: CracoAlias,
      options: {
        source: 'tsconfig',
        baseUrl: './src',
        tsConfigPath: './tsconfig.paths.json'
      }
    }
  ]
};
