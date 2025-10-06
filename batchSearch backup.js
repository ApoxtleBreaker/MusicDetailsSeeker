const fs = require('fs');
const readFiles = require('./readFiles.js');
const search = require('./search.js');
const readline = require('readline');
const path = require('path');
const getSongsDetail = require('./getSongsDetail.js');

// -org 输出到当前目录
// -out 输出文件名
// -file 输出格式(default/file/name)

const args = process.argv.slice(2);
let outputFilePathileName = args[args.indexOf('-out') + 1]+'.txt';
let fileFormat = args[args.indexOf('-file') + 1];

let test = [];
let idMap = [];
let IDs = [];

    (async () => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        try {
            const folderPath = await new Promise((resolve) => {
                rl.question('请输入文件夹路径: ', resolve);
            });
            const args = process.argv.slice(2);
            // 验证目录路径是否有效
            if (!folderPath) {
                throw new Error('未提供文件夹路径');
            }
            // 检查路径是否存在且为目录
            if (!fs.existsSync(folderPath)) {
                throw new Error('文件夹路径不存在');
            }
            if (!fs.statSync(folderPath).isDirectory()) {
                throw new Error('提供的路径不是一个文件夹');
            }
            // 使用 readFiles 函数
            const files = readFiles(folderPath, fileFormat);
            // 打印文件名数组到控制台
            // console.log(files);
            // 检查 readFiles 函数的返回值是否有效
            if (!files || files.length === 0) {
                throw new Error('文件夹中没有文件');
            }
            // 写入文件时使用完整的路径
            let outputFilePath
            if(args.includes('-org')){
                outputFilePath = path.join(__dirname, `./output/${outputFilePathileName}`);
            }else{
                outputFilePath = path.join(folderPath, outputFilePathileName);
            }
            fs.writeFileSync(outputFilePath, files.join('\n'), 'utf8');
            // console.log(`文件名已写入 ${outputFilePath}`);
            if(args.includes('-org')){
                out = path.join(__dirname, `./output/`);
            }else{
                out = folderPath;
            }
            // 按顺序处理每个文件，等待 searchInNeteaseCloudMusicAsync 完成后再继续
            try {
                console.log('开始搜索...');
                console.dir(files);
                for (const file of files) {
                    // 等待异步搜索结果
                    const info = await search.searchInNeteaseCloudMusicAsync(file);
                    let id;
                    if(info){
                        id = info[0].id;
                    }else{
                        id = '未找到';
                    }
                    console.log(`搜索结果: ${file} - ${id}`);
                    // 如果 info 不是字符串，则序列化为可读格式，避免写出 [object Object]
                    const formatted = (typeof info === 'string') ? info : JSON.stringify(info, null, 2);
                    test.push(file + ':' + '\n' + formatted + '\n');
                    IDs.push(id);
                    idMap.push(`"${file}": "${id}"` + '\n');
                }
                // console.log(test);
                // 使用 fs.promises 写文件以便可以 await
                await fs.promises.writeFile(path.join(out, 'cache.json'), test.join('\n'), 'utf8');
                await fs.promises.writeFile(path.join(out, 'idMap.json'), idMap.join(','), 'utf8');
                
                for(let id of IDs){
                    if(id !== '未找到'){
                        let detail = await getSongsDetail.getDetail(id);
                        if(detail){
                            test.push(getSongsDetail.detailFormat(detail));
                        }
                    }
                }
            } catch (err) {
                // 将错误向上抛出以便外层 catch 处理
                throw err;
            }
            console.log(`搜索结果已写入 ${path.join(out, 'test.txt')}`);
        } catch (err) {
            console.error('读取文件夹失败:', err.message);
        } finally {
            await fs.promises.writeFile(path.join(out, 'result.json'), test.join('\n'), 'utf8');
            rl.close();
        }
    })();
