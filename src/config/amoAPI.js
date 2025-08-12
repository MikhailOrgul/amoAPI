const axios = require('axios')
const path = require('path')
require('dotenv').config({path: path.resolve(__dirname, '../../.env')});

async function getToken() {
    const res = await axios.post(`https://${process.env.SUBDOMAIN_USER}.amocrm.ru/oauth2/access_token`, {
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        grant_type: 'authorization_code',
        code: 'def50200c090d599aa7bbe1d00594dd7b7db54aaa1a65827f79e9fc3a226105a4ca7a0c78b67cd0f9c42d9fc570e9e17162d5816da243595507cb6fd8d400314ab74740e6441f2208cb800f135492875124f31e7fe7e98f299ec633a170620058e8b58d0a6d0f3d4d365a7c85135356f070be082faf2bd3972a372bb03b2ba6170096322af03a475378c7ff0031e797ba7cc3de7a1363d1a4393e400dafbb3e458446175a2c6c422193db1bac1810032a7d421d59cfaf50165fbc996b00ed6691ec433c41a1d99bb07e94b14fdf5306bb9b882033d73e3e0446f8aaf984477a568660c6bd63becc4bbf92acf6c667c8065ec120356099039ff30fb691d3fa0af1a75029f1cdfe3442e4ef082e622f0ccf267b0f30d22e5ab017b17de075227c232d1895b10934cf8ba27c52c676ebb81efd13c129d4f79e7d860e7a5dd526271bffcaefd94df5133b3f2a223c0b8e532aa681f17206b3fb691b13b95653ba21ef6725cef5d6d9bf36609d587af27a9c3409d5fc90e380f26ab8c181c50fbacc8887500c20d7d3665af57c28b53dc3cf6bb7edb0df704d369b32386546070c15d547e93506f8ed028df3310a03dbbf1adcf8070d46482114baee84c3b45dd622b58b7dfc3748562869262c90239dfce81aa24b0d6db70d3c2aba3461c91faa5110d57751ee8ceaf5c6a5f5d389f',
        redirect_uri: process.env.REDIRECT_URL
    })
    console.log(res.data)
}

async function refreshToken() {
    const res = await axios.post(`https://${process.env.SUBDOMAIN_USER}.amocrm.ru/oauth2/access_token`, {
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: process.env.REFRESH_TOKEN,
        redirect_uri: process.env.REDIRECT_URL
    })

    console.log('Access_token обновлен', res.data.access_token)

    const fs = require('fs')
    const env = fs.readFileSync({path: path.resolve(__dirname, '../../.env')}, 'utf-8')
    env = env.replace(/ACCESS_TOKEN=.*/, `AMO_ACCESS_TOKEN=${res.data.access_token}`);
    env = env.replace(/REFRESH_TOKEN=.*/, `AMO_REFRESH_TOKEN=${res.data.refresh_token}`);
    fs.writeFileSync({path: path.resolve(__dirname, '../../.env')}, envFile);
}