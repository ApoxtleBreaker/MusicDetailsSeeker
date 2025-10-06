let axios = require('axios');
let path = require('path');

let args = process.argv.slice(2);
let search = args[0];


function searchInNeteaseCloudMusic(searchM){
    const urlSearch = `http://music.163.com/api/search/get/web?csrf_token=hlpretag=&hlposttag=&s=${searchM}&type=1&offset=0&total=true&limit=20`;
    axios(urlSearch)
    .then(response => {
        const data = response.data.result.songs;
        // console.log(data);
    })
    .then(() => {
        return data;
    })
    .catch(error => {
        console.error('从网易云音乐搜索信息失败', error);
    });
}


async function searchInNeteaseCloudMusicAsync(searchM) {
    const urlSearch = `http://music.163.com/api/search/get/web?csrf_token=hlpretag=&hlposttag=&s=${searchM}&type=1&offset=0&total=true&limit=5`;
    try {
        const response = await axios(urlSearch);
        const data = response.data.result.songs;
        // console.dir(data);
        return data; // 返回数据
    } catch (error) {
        console.error('从网易云音乐搜索信息失败', error);
        return undefined; // 或者你可以返回一个错误对象
    }
}


if(require.main === module){
    searchInNeteaseCloudMusic(search);
}

module.exports = {
    searchInNeteaseCloudMusic,
    searchInNeteaseCloudMusicAsync,
}
