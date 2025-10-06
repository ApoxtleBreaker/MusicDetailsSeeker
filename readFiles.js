const fs = require('fs');
const path = require('path');
const { argv } = require('process');
const readline = require('readline');


/**
 * 读取文件夹中的文件并输出为txt文件
 * 忽略.开头的隐藏文件
 * @param {string} dir 文件夹路径
 * @param {string} met 读取方式  
 * [def]path/to/file.xxx 
 * [file]fileName.xxx 
 * [name]fileName 
 * @returns {string[]} 文件路径数组
 */ 
function readFiles(dir, met) {
    let files = [];
        fs.readdirSync(dir).forEach(file => {
        if (fs.statSync(path.join(dir, file)).isFile()) {
            if(file.startsWith('.')){
                return;
            }
            if(met === 'file'){
                files.push(file)
            }else if(met === 'name'){
                files.push(path.parse(file).name)
            }else{
                files.push(path.join(dir, file))
            }
        }});
    return files;
}

if(require.main === module){
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });


    rl.question('请输入文件夹路径: ', (folderPath) => {
        try {
            if (argv[2] === 'only') {
                fs.writeFileSync('files.txt', readFiles(folderPath, 'OnlyFileNames').join('\n'), 'utf8');
            }else{
                fs.writeFileSync('files.txt', readFiles(folderPath).join('\n'), 'utf8');
            }
            console.log('文件名已写入files.txt');
        } catch (err) {
            console.error('-readFiles.js :读取文件夹失败:', err);
        }
        rl.close();
    });

}
module.exports = readFiles
