import path from 'path'
import { Configuration } from 'webpack'
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'

const commonConfig: Configuration = {
   entry: {
      background: './src/scripts/background.ts',
      main: './src/scripts/main.ts',
      popup: './src/scripts/popup.ts'
   },
   module: {
      rules: [
         {
            test: /\.tsx?$/,
            use: 'ts-loader',
            exclude: /node_modules/
         }
      ]
   },
   resolve: {
      extensions: ['.ts', '.js']
   },
   plugins: [
      new ForkTsCheckerWebpackPlugin()
   ],
   output: {
      filename: '[name].js',
      chunkFilename: '[name].js',
      sourceMapFilename: '[name].js.map',
      path: path.resolve(__dirname, 'dist'),
      clean: true
   }
}

export default commonConfig
export { commonConfig }
