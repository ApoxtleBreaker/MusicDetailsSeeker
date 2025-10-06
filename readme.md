# MusicDetailSeeker

MusicDetailSeeker 是一个用于获取和展示音乐详细信息的命令行工具。
基于node.js开发，使用了第三方API接口。
目前仅支持网易云音乐。

## 功能

- 搜索音乐并显示详细信息
- 保存搜索结果到本地
## 模块
### Main
- bathSearch.js 主要功能文件，用于搜索音乐并显示详细信息。
- download.js 下载batSearch.js获得的信息的封面图片。
### Utils
- getSongsDetail.js 用于获取音乐详细信息的模块。
- readFromFile.js 用于从本地文件读取音乐名的模块。
- search.js 用于搜索音乐的模块。
### Unadding
- lyric.js 用于获取音乐歌词的模块。
```bash 
    node ./lyric.js MusicIDInNeteaseCloudMusic
```

## 安装

```bash
git clone https://github.com/yourusername/MusicDetailSeeker.git
cd MusicDetailSeeker
npm install
```F:\.radio video\MUSIC\歌单\output

## 使用

```bash
node ./batchSearch.js
```
## 贡献

欢迎提交 issue 或 pull request 改进本项目。

## 许可证

MIT License