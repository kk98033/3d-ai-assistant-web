const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/voice_chat', // 匹配的 API 路徑
        createProxyMiddleware({
            target: 'http://192.168.31.202:6969',
            changeOrigin: true,
        })
    );

    app.use(
        '/text_chat',
        createProxyMiddleware({
            target: 'http://192.168.31.202:6969',
            changeOrigin: true,
        })
    );
};
