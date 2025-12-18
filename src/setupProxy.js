const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/voice_chat', // 匹配的 API 路徑
        createProxyMiddleware({
            // target: 'http://210.240.160.29:6969',
            target: 'http://192.168.0.233:6969',
            changeOrigin: true,
        })
    );

    app.use(
        '/text_chat',
        createProxyMiddleware({
            // target: 'http://210.240.160.29:6969',
            target: 'http://192.168.0.233:6969',
            changeOrigin: true,
        })
    );
};