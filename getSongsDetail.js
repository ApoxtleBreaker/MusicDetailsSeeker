let axios = require('axios');

async function getDetail(id) {
    let data
    try {
        const response = await axios.get(`https://music.163.com/api/song/detail/?id=${id}&ids=[${id}]`);
        data = response.data.songs[0];
    }
    catch (error) {
        console.log(`getSongsDetail: ${error}`);
    }
    finally{
        return data;
    }
}

async function detailFormat(data) {
    if (data) {
        return {
            name: data.name,
            translateName: data.transNames,
            id: data.id,
            duration: data.duration,
            artist: data.artists.map(item => item.name),
            album: data.album.name,
            // position: data.position,
            // alias: data.alias,
            // status: data.status,
            // fee: data.fee,
            // copyrightId: data.copyrightId,
            // disc: data.disc,
            cover: data.album.picUrl,
        }
    }
    else {
        return null;
    }
}


module.exports = {
    getDetail,
    detailFormat,
}

//     "songs": [
//         {
//             "name": "4nim0sity|99.999999999%|",
//             "id": 2151515528,
//             "position": 0,
//             "alias": [],
//             "status": 0,
//             "fee": 8,
//             "copyrightId": 1418220,
//             "disc": "01",
//             "no": 1,
//             "artists": [
//                 {
//                     "name": "イチ",
//                     "id": 34386739,
//                     "picId": 0,
//                     "img1v1Id": 0,
//                     "briefDesc": "",
//                     "picUrl": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                     "img1v1Url": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                     "albumSize": 0,
//                     "alias": [],
//                     "trans": "",
//                     "musicSize": 0,
//                     "topicPerson": 0
//                 }
//             ],
//             "album": {
//                 "name": "4nim0sity [99.999999999%]",
//                 "id": 194265118,
//                 "type": "Single",
//                 "size": 1,
//                 "picId": 109951169549986111,
//                 "blurPicUrl": "https://p1.music.126.net/o4oGz2VkXrjjT0AS6u4HEA==/109951169549986111.jpg",
//                 "companyId": 0,
//                 "pic": 109951169549986111,
//                 "picUrl": "https://p1.music.126.net/o4oGz2VkXrjjT0AS6u4HEA==/109951169549986111.jpg",
//                 "publishTime": 1714492800000,
//                 "description": "",
//                 "tags": "",
//                 "company": "Ichi",
//                 "briefDesc": "",
//                 "artist": {
//                     "name": "",
//                     "id": 0,
//                     "picId": 0,
//                     "img1v1Id": 0,
//                     "briefDesc": "",
//                     "picUrl": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                     "img1v1Url": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                     "albumSize": 0,
//                     "alias": [],
//                     "trans": "",
//                     "musicSize": 0,
//                     "topicPerson": 0
//                 },
//                 "songs": [],
//                 "alias": [],
//                 "status": 1,
//                 "copyrightId": 1418220,
//                 "commentThreadId": "R_AL_3_194265118",
//                 "artists": [
//                     {
//                         "name": "イチ",
//                         "id": 34386739,
//                         "picId": 0,
//                         "img1v1Id": 0,
//                         "briefDesc": "",
//                         "picUrl": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                         "img1v1Url": "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg",
//                         "albumSize": 0,
//                         "alias": [],
//                         "trans": "",
//                         "musicSize": 0,
//                         "topicPerson": 0
//                     }
//                 ],
//                 "subType": "录音室版",
//                 "transName": null,
//                 "onSale": false,
//                 "mark": 0,
//                 "gapless": 0,
//                 "dolbyMark": 0,
//                 "picId_str": "109951169549986111"
//             },
//             "starred": false,
//             "popularity": 100.0,
//             "score": 100,
//             "starredNum": 0,
//             "duration": 216666,
//             "playedNum": 0,
//             "dayPlays": 0,
//             "hearTime": 0,
//             "sqMusic": {
//                 "name": null,
//                 "id": 9122943925,
//                 "size": 45124261,
//                 "extension": "flac",
//                 "sr": 44100,
//                 "dfsId": 0,
//                 "bitrate": 1666126,
//                 "playTime": 216666,
//                 "volumeDelta": -47580.0
//             },
//             "hrMusic": null,
//             "ringtone": "",
//             "crbt": null,
//             "audition": null,
//             "copyFrom": "",
//             "commentThreadId": "R_SO_4_2151515528",
//             "rtUrl": null,
//             "ftype": 0,
//             "rtUrls": [],
//             "copyright": 1,
//             "transName": "无尽敌意",
//             "sign": null,
//             "mark": 0,
//             "originCoverType": 1,
//             "originSongSimpleData": null,
//             "single": 0,
//             "noCopyrightRcmd": null,
//             "hMusic": {
//                 "name": null,
//                 "id": 9122943926,
//                 "size": 8669562,
//                 "extension": "mp3",
//                 "sr": 44100,
//                 "dfsId": 0,
//                 "bitrate": 320000,
//                 "playTime": 216666,
//                 "volumeDelta": -47589.0
//             },
//             "mMusic": {
//                 "name": null,
//                 "id": 9122943924,
//                 "size": 5201755,
//                 "extension": "mp3",
//                 "sr": 44100,
//                 "dfsId": 0,
//                 "bitrate": 192000,
//                 "playTime": 216666,
//                 "volumeDelta": -45011.0
//             },
//             "lMusic": {
//                 "name": null,
//                 "id": 9122943928,
//                 "size": 3467851,
//                 "extension": "mp3",
//                 "sr": 44100,
//                 "dfsId": 0,
//                 "bitrate": 128000,
//                 "playTime": 216666,
//                 "volumeDelta": -43361.0
//             },
//             "bMusic": {
//                 "name": null,
//                 "id": 9122943928,
//                 "size": 3467851,
//                 "extension": "mp3",
//                 "sr": 44100,
//                 "dfsId": 0,
//                 "bitrate": 128000,
//                 "playTime": 216666,
//                 "volumeDelta": -43361.0
//             },
//             "mvid": 22758959,
//             "rtype": 0,
//             "rurl": null,
//             "mp3Url": null,
//             "transNames": [
//                 "无尽敌意"
//             ]
//         }
//     ],
//     "equalizers": {},
//     "code": 200
// }