const fs = require('fs');
const path = require('path');

function formatFileName(name) {
  return name.replace(/[\\/:*?"<>|]/g, '-');
}


fs.readFile(path.join(__dirname, './output/result.json'), (err, data) => {
  if (err) throw err;
  const result = JSON.parse(data);
    for(let i=0; i<result.length; i++){
        console.log('正在下载:', result[i].name);
        const coverUrl = result[i].cover;
        const coverName = formatFileName(result[i].name) + '.jpg';
        fetch(coverUrl).then((res) => {
          return res.arrayBuffer();
        }).then((buffer) => {
          if(!fs.existsSync(path.join(__dirname, './output/covers'))){
            fs.mkdirSync(path.join(__dirname, './output/covers'));
          }
          fs.writeFile(path.join(__dirname, './output/covers', coverName), Buffer.from(buffer), (err) => {
            if (err) return console.error(err);
            console.log('封面已下载'+ coverName);
          });
        }).catch((err) => {
          console.error('下载封面失败:', err.message);
        });
    }
})