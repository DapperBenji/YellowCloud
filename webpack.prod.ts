import { Configuration } from 'webpack'
import { merge } from 'webpack-merge'
import commonConfig from './webpack.common'

const productionConfig: Configuration = merge<Configuration>(commonConfig, {
   mode: 'production',
   devtool: false
})

export default productionConfig
