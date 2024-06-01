const song = './audios/Fenix.mp3';

function Player() {

  return (
    <audio controls>
  <source src={song} type="audio/mpeg">
</audio>
  );
}

export default Player;
