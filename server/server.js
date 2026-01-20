/**
 * Created by wsq on 2016/11/15.
 */

const path = require('path');
const express = require('express');
const app = express();
var morgan = require('morgan');
var fs = require('fs');
var FileStreamRotator = require('file-stream-rotator');
var logDirectory = path.join(__dirname, 'log')
var axios = require('axios');

// ensure log directory exists
fs.existsSync(logDirectory) || fs.mkdirSync(logDirectory)

// create a rotating write stream
var accessLogStream = FileStreamRotator.getStream({
  date_format: 'YYYYMMDD',
  filename: path.join(logDirectory, 'log-%DATE%.log'),
  frequency: 'daily',
  verbose: false
})
// app.use(morgan('combined'));
app.use(morgan('combined', {stream: accessLogStream}));
app.use(express.static('dist'));

var api = axios.create({
    baseURL: 'https://api2.laoshi123.com/',
    // baseURL: 'http://192.168.1.21:4005',
    withCredentials: true,
    timeout: 5000,
});

//开启单页路由跳转
app.use(function (req, res) {
    if(req.headers['referer']){
        api.post('/api/sys/addPageFromStatistics', {
            ip: req.headers['x-real-ip'],
            from_page: req.headers['referer'],
            to_page: req.headers['host'] + req.originalUrl
        }).then(res => {
            if(res.data.res_code == 1){
                console.log('success!');
            } else {
                console.log('fail!')
            }
        })
    }
    // if (req.headers['host'] == 'guangzhou.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/guangzhou.html');
    // } else if (req.headers['host'] == 'hangzhou.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/hangzhou.html');
    // } else if (req.headers['host'] == 'kunming.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/kunming.html');
    // } else if (req.headers['host'] == 'shenyang.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/shenyang.html');
    // } else if (req.headers['host'] == 'chengdu.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/chengdu.html');
    // } else if (req.headers['host'] == 'zhengzhou.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/zhengzhou.html');
    // } else if (req.headers['host'] == 'wuhan.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/wuhan.html');
    // } else if (req.headers['host'] == 'changsha.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/changsha.html');
    // } else if (req.headers['host'] == 'nanjing.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/nanjing.html');
    // } else if (req.headers['host'] == 'shanghai.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/shanghai.html');
    // } else if (req.headers['host'] == 'xian.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/xian.html');
    // } else if (req.headers['host'] == 'taiyuan.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/taiyuan.html');
    // } else if (req.headers['host'] == 'jinan.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/jinan.html');
    // } else if (req.headers['host'] == 'hefei.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/hefei.html');
    // } else if (req.headers['host'] == 'xiamen.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/xiamen.html');
    // } else if (req.headers['host'] == 'lanzhou.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/lanzhou.html');
    // } else if (req.headers['host'] == 'guiyang.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/guiyang.html');
    // } else if (req.headers['host'] == 'changchun.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/changchun.html');
    // } else if (req.headers['host'] == 'shijiazhuang.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/shijiazhuang.html');
    // } else if (req.headers['host'] == 'haerbin.laoshi123.com') {
    //     res.sendFile(path.dirname(require.main.filename) + '/dist/haerbin.html');
    // } else {
        res.sendFile(path.dirname(require.main.filename) + '/dist/home.html');
    // }
});

// zhengzhou.laoshi123.com
// wuhan.laoshi123.com
// changsha.laoshi123.com
// nanjing.laoshi123.com
// shanghai.laoshi123.com
// xian.laoshi123.com
// taiyuan.laoshi123.com
// jinan.laoshi123.com
// hefei.laoshi123.com
// xiamen.laoshi123.com
// lanzhou.laoshi123.com
// guiyang.laoshi123.com
// changchun.laoshi123.com
// shijiazhuang.laoshi123.com
// haerbin.laoshi123.com

//测试路径
/*app.get('/', function (request, response) {
    response.send('Hello World!');
});*/
var PORT = parseInt(process.env.port || 3701);

app.listen(PORT, function () {
    console.log('Node app is running, port:', PORT, '\n\n\n\n\n\n');
});