const fs = require('fs');
const readFiles = require('./readFiles.js');
const search = require('./search.js');
const readline = require('readline');
const path = require('path');
const getSongsDetail = require('./getSongsDetail.js');

// -org 输出到当前目录
// -out 输出文件名 //disable
// -file 输出格式(default/file/name) //disable

// const args = process.argv.slice(2);
// let outputFilePathileName = args[args.indexOf('-out') + 1]+'.txt';
let outputFilePathileName = 'fileNamesList.txt'
// let fileFormat = args[args.indexOf('-file') + 1];
let fileFormat = 'name';
let test = [];

    (async () => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        try {
            const folderPath = await new Promise((resolve) => {
                rl.question('请输入文件夹路径(input folder path): ', resolve);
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
            outputFilePath = path.join(__dirname, `./output/${outputFilePathileName}`);
            outputFilePath = path.join(folderPath, outputFilePathileName);
            fs.writeFileSync(outputFilePath, files.join('\n'), 'utf8');
            // console.log(`文件名已写入 ${outputFilePath}`);
            out = path.join(__dirname, `./output/`);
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
                        console.log(`搜索结果: ${file} - ${id}`);
                        // 等待异步获取歌曲详情
                        const detail = await getSongsDetail.getDetail(id);
                        console.dir(`详情获取成功: ${file} - ${detail}`);
                        // 格式化歌曲详情
                        const formattedDetail = await getSongsDetail.detailFormat(detail);
                        test.push(JSON.stringify(formattedDetail));
                        // test.push(JSON.stringify(detail));  

                    }else{
                        id = '未找到';
                    }
                }
 
            } catch (err) {
                // 将错误向上抛出以便外层 catch 处理
                throw err;
            }
        } catch (err) {
            console.error('读取文件夹失败:', err.message);
        } finally {
            await fs.promises.writeFile(path.join(out, 'result.json'), "["+ test.join(',')+"]", 'utf8');
            rl.close();
        }
    })();
