let displayTime = document.getElementById('time')
	  let displayTimeStatic = document.getElementById('timeStatic')
	  let volumeUpdate = document.getElementById('VolumeUpdate')
	  let progressBar = document.getElementById('progressBar')
	  let playButton = document.querySelector('.play')
	  let musicTitle = document.querySelector('#musicTitle')
	  let musicArtist = document.querySelector('#musicArtist')
	  let musicImg = document.querySelector('#musicImg')
	  let pauseButton = document.querySelector('.pause')

	  let audioFiles = [
	      {
	          img: 'image/img1.jpg',
	          name: 'music 1',
	          egasi: 'artist 1',
	          link: 'music/m1.mp3'
	      },
	      {
	          img: 'image/img2.png',
	          name: 'music 2',
	          egasi: 'artist 2',
	          link: 'music/m2.mp3'
	      },
	      {
	          img: 'image/img3.jpg',
	          name: 'music 3',
	          egasi: 'artist 3',
	          link: 'music/m3.mp3'
	      },
	      {
	          img: 'image/img3.jpg',
	          name: 'music 4',
	          egasi: 'artist 4',
	          link: 'music/m4.mp3'
	      },
	      {
	          img: 'image/img1.jpg',
	          name: 'music 4',
	          egasi: 'artist 4',
	          link: 'music/m4.mp3'
	      }
	  ];

	  document.addEventListener("DOMContentLoaded", function(){
	     musicTitle.textContent = audioFiles[currentAudio].name
	     musicArtist.textContent = audioFiles[currentAudio].egasi
	     musicImg.src = audioFiles[currentAudio].img
	  });

	  console.log(audioFiles)
	  let currentAudio = 0;

	  let audio = new Audio(audioFiles[currentAudio].link)

	  audio.addEventListener('loadedmetadata', function(){
	   progressBar.max = audio.duration
	   console.log(audio.duration)
	  })

	  function PlayAudio() {
	   audio.play()
	   pauseButton.style.display = 'flex'
	   playButton.style.display = 'none'
	   musicImg.classList.add('image-rotate')
	   console.log(audio.duration)
	  }

	  function PauseAudio() {
	   audio.pause()
	   pauseButton.style.display = 'none'
	   playButton.style.display = 'flex'
	   musicImg.classList.remove('image-rotate')
	  }

	  function NextAudio() {
	   if (currentAudio >= (audioFiles.length - 1)) {
	    currentAudio = 0
	   }
	   currentAudio++
	   audio.src = audioFiles[currentAudio].link
	   musicTitle.textContent = audioFiles[currentAudio].name
	     musicArtist.textContent = audioFiles[currentAudio].egasi
	     musicImg.src = audioFiles[currentAudio].img
	   audio.play()

	   console.log(currentAudio)
	  }


	  function PreviousAudio() {
	   currentAudio--
	   if (currentAudio < 0) {
	    currentAudio = 0
	   }
	   audio.src = audioFiles[currentAudio].link
	   musicTitle.textContent = audioFiles[currentAudio].name
	     musicArtist.textContent = audioFiles[currentAudio].egasi
	     musicImg.src = audioFiles[currentAudio].img
	   audio.play()

	   console.log(currentAudio)
	  }

	  function UpdateTime() {
	   var minutes = Math.floor(audio.currentTime / 60)
	   var seconds = Math.floor(audio.currentTime % 60)

	   if (seconds < 10) {
	    seconds = '0' + seconds
	   }
	   if (minutes < 10) {
	    minutes = '0' + minutes
	   }


	   displayTime.textContent = minutes + ':' + seconds
	  }

	  function DisplayStaticTime(){
	   var minutes = Math.floor(audio.duration / 60)
	   var seconds = Math.floor(audio.duration % 60)

	   if (seconds < 10) {
	    seconds = '0' + seconds
	   }
	   if (minutes < 10) {
	    minutes = '0' + minutes
	   }


	   displayTimeStatic.textContent = minutes + ':' + seconds
	  }


	  audio.addEventListener('timeupdate', UpdateTime)
	  audio.addEventListener('timeupdate', DisplayStaticTime)

	  audio.addEventListener('timeupdate', function(){
	   progressBar.value = audio.currentTime
	  })
