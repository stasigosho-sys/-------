function solve(arr){
    class Song{
        constructor(playlist,name,time){
            this.playlist = playlist,
            this.name = name,
            this.time = time,
            this.print = () => console.log(this.name);
            
        }
    }

    let numberOfSongs = arr.shift()
    let desirevPlaylist = arr.pop()
    let songs = []

    for (let i = 0; i < numberOfSongs; i++) {
        let curruntInput = arr[i]
        let currentArr = curruntInput.split("_")
        let currentSong = new Song(currentArr[0],currentArr[1],currentArr[2])
        songs.push(currentSong)
        
    }

    if(desirevPlaylist === "all"){
        songs.forEach(s => s.print())
            
        }else{
           let filteredSongs = songs.filter(s => s.playlist === desirevPlaylist)
            filteredSongs.forEach(s => s.print())
        }
    }

solve([3,
    'favourite_DownTown_3:14',
    'favourite_Kiss_4:16',
    'favourite_Smooth Criminal_4:01',
    'favourite']
)