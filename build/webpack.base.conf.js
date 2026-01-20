var path = require('path')
var config = require('./config')

function pathResolve(relPath) {
    return path.resolve(__dirname, relPath);
}

module.exports = {
    entry: {
        app: './src/main.js',
        // app1: './src/main1.js', 
        // app2: './src/main2.js', 
        // app3: './src/main3.js',
        // app4: './src/main4.js',
        // app5: './src/main5.js'
        // vendor: ['vue', 'vuex', 'vue-router', 'element-ui', 'vuex-router-sync', 'axios']
    },
    output: {
        path: config.base.path
    },
    resolve: {
        extensions: ['.js', '.vue'],
        alias: {
            'src': pathResolve('../src'),
            '@': pathResolve('../src'),
            'assets': pathResolve('../src/assets'),
            'components': pathResolve('../src/components'),
            'views': pathResolve('../src/views'),
            'routes': pathResolve('../src/routes'),
            'store': pathResolve('../src/store'),
            'swiper$': 'swiper/dist/js/swiper.js'
        }
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                use: ['babel-loader'],
                exclude: /node_modules/
                // include: [pathResolve('src')],
                // exclude: [/(node_modules)(?![/|\\](swiper))/]
            }, {
                test: /\.(png|jpg|jpeg|gif|svg|svgz)(\?.*)?$/,
                use: [{
                    loader: 'url-loader',
                    options: {
                        limit: 10000,
                        name: config.base.assetsPath + '/img/[name].[hash:7].[ext]'
                    }
                }]
            }, {
                test: /\.(woff2|woff|eot|ttf|otf)(\?.*)?$/,
                use: [{
                    loader: 'url-loader',
                    options: {
                        limit: 10000,
                        name: config.base.assetsPath + '/fonts/[name].[hash:7].[ext]'
                    }
                }]
            }]
    }
}
