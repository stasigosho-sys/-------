function  solve(band,album,song){
  let dura = (album.length * band.length) * song.length / 2
  let rotation = dura / 2.5
  console.log(`The plate was rotated ${Math.ceil(rotation)}  times`);
  
}
solve('Black Sabbath', 'Paranoid', 'War Pigs')
solve('Rammstein', 'Sehnsucht', 'Engel')