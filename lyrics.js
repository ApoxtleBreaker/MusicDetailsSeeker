let axios = require('axios');
let fs = require('fs');
let path = require('path');

let args = process.argv.slice(2);
let songId = args[0];


const urlLyrics = "https://music.163.com/api/song/lyric";
const params = {
    os: "pc",
    id: songId,
    lv: "-1",
    // ty: "-1",//翻译
    // rv: "-1",//罗马音
};
axios.get(urlLyrics, { params })
    .then(response => {
        const data = response.data;
        console.log(data.lrc.lyric);
        fs.writeFile(path.join(__dirname, 'lyric.txt'), data.lrc.lyric, (err) => {
            if (err) throw err;
            console.log('歌词已保存至lyric.txt');
        })
    })
    
    .catch(error => {
        console.error('从网易云音乐获取歌词失败', error);
    });
 批量搜索




