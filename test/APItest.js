//记录的API不做完整收集  仅是使用过和可能使用的API的合集
//vX为版本号 如果记录代表可能使用多个版本 没有就是唯一使用一个版本
{
    let APIlist = new Object(
        {
            QQ: `需要申请`,
            Netease:{
                search: {
                    v1: `https://music.163.com/api/song/detail/?id=${id}&ids=[${id}]`
                    //后续尝试更换
                },
                detail:`https://music.163.com/api/song/detail/?id=${id}&ids=[${id}]`,
                lyric: `https://music.163.com/api/lyric?id=${id}`+options+`&lv=-1&kv=-1&tv=-1`,
                cover : {
                    v1: `https://y.gtimg.cn/music/photo_new/T002R300x300M000${id}.jpg?max_age=2592000`
                    //已经不支持使用,新版在detail中有指向文件路径
                }
            },
            // 获得的结果为老版信息JSON 需要提取id并用新版api获取详细JSON
            Kugou: {
                search:  `http://mobilecdn.kugou.com/api/v3/search/song?format=json&keyword=周杰伦&page=1&pagesize=2&showtype=1`,
                detail: `http://mobilecdn.kugou.com/api/v3/song/info?format=json&cmd=playInfo&hash=${hash}`
            }
            
        }
    );
}


