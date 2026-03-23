/* ============================================
   SUNO - Premium Music Player JavaScript
   Complete Player Functionality & Management
   ============================================ */

// ===== Song Database =====

const songs =  [
  {
    id: 'kesariya',
    artist: 'Arijit Singh',
    title: 'Kesariya',
    image: 'https://upload.wikimedia.org/wikipedia/en/3/3c/Kesariya_song_cover.jpg',
    audio: 'songs/kesariya.mp3'
  },
  {
    id: 'alag_aasmaan',
    artist: 'Anuv Jain',
    title: 'Alag Aasmaan',
    image: 'https://m.media-amazon.com/images/I/51HNuEPZDcL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/alag_aasmaan.mp3'
  },
  {
    id: 'husn',
    artist: 'Anuv Jain',
    title: 'Husn',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/641f33208847341.66f551a3ea5f4.png',
    audio: 'songs/husn.mp3'
  },
  {
    id: 'apna_bana_le',
    artist: 'Arijit Singh',
    title: 'Apna Bana Le',
    image: 'https://i.scdn.co/image/ab67616d0000b273b85b4e8fb6ba961aedfde386',
    audio: 'songs/Apna Bana Le - Full Audio _ Bhediya _ Varun Dhawan_ Kriti Sanon_ Sachin-Jigar_Arijit Singh_Amitabh B(MP3_160K).mp3'
  },
  {
    id: 'where_do_we_go',
    artist: 'Ayra Starr',
    title: 'Where Do We Go',
    image: 'https://cdn.marieclaire.ng/wp-content/uploads/2026/03/image-3-1-1.webp',
    audio: 'songs/Ayra Starr - Where Do We Go (Lyric Video)(MP3_160K).mp3'
  },
  {
    id: 'titi_me_pregunto',
    artist: 'Bad Bunny',
    title: 'Tití Me Preguntó',
    image: 'https://i.ytimg.com/vi/WIMWwK7zp3I/maxresdefault.jpg',
    audio: 'songs/Bad Bunny - Tití Me Preguntó (Video Oficial) _ Un Verano Sin Ti(MP3_160K).mp3'
  },
  {
    id: 'bhaag_milkha_bhaag',
    artist: 'Siddharth Mahadevan',
    title: 'Bhaag Milkha Bhaag (Rock Version)',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fe/9e/54/fe9e54da-11a4-0c61-4adc-f2ac9d8d4416/886444045575.jpg/600x600cc.webp',
    audio: 'songs/Bhaag Milkha Bhaag (Rock Version) Full Video - Farhan Akhtar_Siddharth Mahadevan(MP3_160K).mp3'
  },
  {
    id: 'happier_than_ever',
    artist: 'Billie Eilish',
    title: 'Happier Than Ever',
    image: 'https://m.media-amazon.com/images/I/51R9a1CsK1L.jpg',
    audio: 'songs/Billie Eilish - Happier Than Ever (Official Music Video)(MP3_160K).mp3'
  },
  {
    id: 'i_just_might',
    artist: 'Bruno Mars',
    title: 'I Just Might',
    image: 'https://tse2.mm.bing.net/th/id/OIP.XwLTpgRJadzIwHMU1F0TugHaDt?rs=1&pid=ImgDetMain&o=7&rm=3',
    audio: 'songs/Bruno Mars - I Just Might [Official Music Video](MP3_160K).mp3'
  },
  {
    id: 'pasoori',
    artist: 'Ali Sethi, Shae Gill',
    title: 'Pasoori',
    image: 'https://i.scdn.co/image/ab67616d0000b2733f3d35703bdcd917dad51c4f',
    audio: 'songs/Coke Studio _ Season 14 _ Pasoori _ Ali Sethi x Shae Gill(MP3_160K).mp3'
  },
  {
    id: 'chill_playlist',
    artist: 'Various Artists',
    title: 'Crazy Chill Playlist',
    image: 'https://images.template.net/106584/free-chill-playlist-cover-82f6o.png',
    audio: 'songs/crazy chill song playlist - lauv_lany_keshi_austin.ect 💕(MP3_160K).mp3'
  },
  {
    id: 'dil_diyan_gallan',
    artist: 'Atif Aslam',
    title: 'Dil Diyan Gallan',
    image: 'https://m.media-amazon.com/images/M/MV5BYzkyMjY0NGUtOWE1NS00Y2RlLWI2OTItMmIyNmFiNjk5MDVhXkEyXkFqcGc@._V1_.jpg',
    audio: 'songs/Dil Diyan Gallan Song _ Tiger Zinda Hai _ Salman Khan_ Katrina Kaif _ Atif Aslam _ Vishal _ Shekhar(MP3_160K).mp3'
  },
  {
    id: 'levitating',
    artist: 'Dua Lipa',
    title: 'Levitating',
    image: 'http://aesthetic-posters.com/cdn/shop/files/dua-lipa-12-poster.jpg?v=1740259066',
    audio: 'songs/Dua Lipa - Levitating Featuring DaBaby (Official Music Video)(MP3_160K).mp3'
  },
  {
    id: 'o_maahi',
    artist: 'Arijit Singh',
    title: 'O Maahi',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9e/fb/28/9efb2892-c3b1-0c1c-f7a3-3bcccce6346e/8903431975058_cover.jpg/600x600bf-60.jpg',
    audio: 'songs/Dunki_ O Maahi (Full Video) _ Shah Rukh Khan _ Taapsee Pannu _ Pritam _ Arijit Singh _ Irshad Kamil(MP3_160K).mp3'
  },
  {
    id: 'choosin_texas',
    artist: 'Ella Langley',
    title: 'Choosin Texas',
    image: 'https://m.media-amazon.com/images/I/51+bpW28KRL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/Ella Langley - Choosin_ Texas (Official Lyric Video)(MP3_160K).mp3'
  },
  {
    id: 'golden_hour',
    artist: 'JVKE',
    title: 'Golden Hour',
    image: 'https://i.pinimg.com/736x/86/fa/2c/86fa2cc0ef3b99fc5baa2ab8b5d06e02.jpg',
    audio: 'songs/golden hour.mp3'
  },
  {
    id: 'gym_motivation',
    artist: 'Various Artists',
    title: 'Gym Motivation',
    image: 'https://i.scdn.co/image/ab67616d00001e0211e2115f1446c0de8d8447a7',
    audio: 'songs/Gym Motivation Music _ Best Gym Workout Songs _ Gym Music _ 7 Power Fitness(MP3_160K).mp3'
  },
  {
    id: 'aperture',
    artist: 'Harry Styles',
    title: 'Aperture',
    image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3831111232799699698',
    audio: 'songs/Harry Styles - Aperture (Official Video)(MP3_160K).mp3'
  },
  {
    id: 'as_it_was',
    artist: 'Harry Styles',
    title: 'As It Was',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/bed2d6141286387.62509cdf6c06d.jpg',
    audio: 'songs/Harry Styles - As It Was (Official Video)(MP3_160K).mp3'
  },
  {
    id: 'heeriye',
    artist: 'Arijit Singh, Jasleen Royal',
    title: 'Heeriye',
    image: 'https://m.media-amazon.com/images/I/51ZnzW-etRL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/Heeriye (Official Video) Jasleen Royal ft Arijit Singh_ Dulquer Salmaan_ Aditya Sharma _Taani Tanvir(MP3_160K).mp3'
  },
  {
    id: 'iktara',
    artist: 'Kavita Seth',
    title: 'Iktara',
    image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3842485670162640507',
    audio: 'songs/Iktara Lyric Video - Wake Up Sid _ Ranbir Kapoor_ Konkona Sen Sharma _ Kavita Seth _ Amit Trivedi(MP3_160K).mp3'
  },
  {
    id: 'viral_playlist_2025',
    artist: 'Various Artists',
    title: 'Viral Songs 2025',
    image: 'https://i0.wp.com/london-post.co.uk/wp-content/uploads/2025/12/IMG_0156.jpeg?fit=1206%2C1469&ssl=1',
    audio: 'songs/Instagram Reels Viral Indian Songs 2025 (All In One) - Trending Viral Songs India 2025(MP3_160K).mp3'
  },
  {
    id: 'ocean_breeze',
    artist: 'ItaloBrothers',
    title: 'Ocean Breeze',
    image: 'https://i.scdn.co/image/ab67616d0000b2733668a1f57267c414ad690d40',
    audio: 'songs/ItaloBrothers - Ocean Breeze (Lyrics)(MP3_160K).mp3'
  },
  {
    id: 'chaleya',
    artist: 'Arijit Singh',
    title: 'Chaleya',
    image: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/c9/Chaleya_album_cover.jpg/250px-Chaleya_album_cover.jpg',
    audio: 'songs/JAWAN_ Chaleya (Hindi) _ Shah Rukh Khan _ Nayanthara _ Atlee _ Anirudh _ Arijit S_ Shilpa R _ Kumaar(MP3_160K).mp3'
  },
  {
    id: 'zinda_banda',
    artist: 'Anirudh Ravichander',
    title: 'Zinda Banda',
    image: 'https://i.scdn.co/image/ab67616d0000b273ba6042c947642a3add33c36c',
    audio: 'songs/JAWAN_ Zinda Banda (Hindi)_ Shah Rukh Khan _Atlee _Anirudh _Nayanthara _Vijay Sethupathi _Deepika(MP3_160K).mp3'
  },
  {
    id: 'kaise_hua',
    artist: 'Vishal Mishra',
    title: 'Kaise Hua',
    image: 'https://i.scdn.co/image/ab67616d0000b273ce1f4349305971b5beb75fcd',
    audio: 'songs/Kabir Singh _ Kaise Hua Song _ Shahid K_ Kiara A_ Sandeep V _ Vishal Mishra_ Manoj Muntashir(MP3_160K).mp3'
  },
  {
    id: 'kala_chashma',
    artist: 'Badshah, Neha Kakkar',
    title: 'Kala Chashma',
    image: 'https://i.scdn.co/image/ab67616d0000b2737938ce04e41528ae0b923f17',
    audio: 'songs/Kala Chashma _ Baar Baar Dekho _ Sidharth M Katrina K _ Prem_ Hardeep_ Badshah_ Kam_ Neha_ Indeep(MP3_160K).mp3'
  },
  {
    id: 'kasoor',
    artist: 'Prateek Kuhad',
    title: 'Kasoor (Acoustic)',
    image: 'https://i.ytimg.com/vi/iOIF74Hk80A/sddefault.jpg?v=60e45f7d',
    audio: 'songs/Kasoor (Acoustic) - Prateek Kuhad _ Official Lyric Video 🌻✨(MP3_160K).mp3'
  },
  {
    id: 'kho_gaye_hum_kahan',
    artist: 'Jasleen Royal, Prateek Kuhad',
    title: 'Kho Gaye Hum Kahan',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/b8/58/14b85883-40a4-0a2e-de65-130f55726ee6/840780180390.png/400x400bb.webp',
    audio: 'songs/Kho Gaye Hum Kahan - Lyrical _Baar Baar Dekho _Sidharth Malhotra_ Katrina Kaif _Jasleen R_ Prateek K(MP3_160K).mp3'
  },
  {
    id: 'kyon',
    artist: 'Papon, Sunidhi Chauhan',
    title: 'Kyon',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5b/65/4a/5b654a60-886f-8bbf-2f39-5ea0dacb8022/886443625099.jpg/800x800cc.jpg',
    audio: 'songs/Kyon - Lyrical Video _ Ranbir Kapoor_ Priyanka Chopra _ Barfi _ Papon_ Sunidhi(MP3_160K).mp3'
  },
  {
    id: 'ghungroo',
    artist: 'Arijit Singh, Shilpa Rao',
    title: 'Ghungroo',
    image: 'https://i.scdn.co/image/ab67616d0000b273281650a8e8c5d04658d31ac1',
    audio: 'songs/Lyrical _ Ghungroo Full Song _ WAR _ Hrithik_ Vaani_ Arijit Singh_ Shilpa _ Vishal _ Shekhar_ Kumaar(MP3_160K).mp3'
  },
  {
    id: 'malang_sajna',
    artist: 'Sachet Tandon, Parampara Tandon',
    title: 'Malang Sajna',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/80/f7/76/80f7760d-ab26-c17b-fe4f-ca4653af188e/8903431916303_cover.jpg/400x400bb.webp',
    audio: 'songs/Malang Sajna (Video) Sachet Tandon_ Parampara Tandon _ Adil Shaikh_ Kumaar _ Bhushan Kumar(MP3_160K).mp3'
  },
  {
    id: 'electric_feel',
    artist: 'MGMT',
    title: 'Electric Feel',
    image: 'https://i.etsystatic.com/24242061/r/il/c83ce7/5692218849/il_570xN.5692218849_coiz.jpg',
    audio: 'songs/MGMT - Electric Feel (Official HD Video)(MP3_160K).mp3'
  },
  {
    id: 'summer_dream',
    artist: 'Mike Candys, Evelyn',
    title: 'Summer Dream',
    image: 'https://i.scdn.co/image/ab67616d0000b2734320d5fdc6e6a2734400c07c',
    audio: 'songs/Mike Candys _ Evelyn - Summer Dream (Official Video HD)(MP3_160K).mp3'
  },
  {
    id: 'o_rangrez',
    artist: 'Shreya Ghoshal, Javed Bashir',
    title: 'O Rangrez',
    image: 'https://m.media-amazon.com/images/I/51vznQSaqDL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/O Rangrez - Lyrical Video _ Bhaag Milkha Bhaag _ Farhan_ Sonam _ Shreya Ghoshal_ Javed Bashir(MP3_160K).mp3'
  },
  {
    id: 'good_4_u',
    artist: 'Olivia Rodrigo',
    title: 'Good 4 U',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/74e26e119566477.60a062c46a3ef.png',
    audio: 'songs/Olivia Rodrigo - good 4 u (Official Video)(MP3_160K).mp3'
  },
  {
    id: 'one_dance',
    artist: 'Drake, Wizkid, Kyla',
    title: 'One Dance',
    image: 'https://i.pinimg.com/736x/e2/8d/2d/e28d2dc912255b5676231b4c382e58f3.jpg',
    audio: 'songs/One Dance (feat. WizKid _ Kyla) - Drake (Official Audio)(MP3_160K).mp3'
  },
  {
    id: 'perfect',
    artist: 'Ed Sheeran',
    title: 'Perfect',
    image: 'https://m.media-amazon.com/images/M/MV5BMjRiMDVhMDEtNTQwMS00MGFhLTk2NzUtZDE3NWIyN2MzNjVhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    audio: 'songs/perfect.mp3'
  },
  {
    id: 'phir_aur_kya_chahiye',
    artist: 'Arijit Singh',
    title: 'Phir Aur Kya Chahiye',
    image: 'https://i.scdn.co/image/ab67616d0000b2735a5d10c4aaf47bd743df4ed9',
    audio: 'songs/Phir Aur Kya Chahiye_ Zara Hatke Zara Bachke_ Vicky K_ Sara Ali K_ Arijit Singh_Sachin-Jigar_Amitabh(MP3_160K).mp3'
  },
  {
    id: 'stateside',
    artist: 'PinkPantheress, Zara Larsson',
    title: 'Stateside',
    image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3805525197504404124',
    audio: 'songs/PinkPantheress - Stateside   Zara Larsson (Official Video)(MP3_160K).mp3'
  },
  {
    id: 'raataan_lambiyan',
    artist: 'Jubin Nautiyal, Asees Kaur',
    title: 'Raataan Lambiyan',
    image: 'https://m.media-amazon.com/images/M/MV5BNWU5ODQ3MTgtZTJmZi00OTRhLTgyMDMtOWRiMGI0ZDM0NjlhXkEyXkFqcGc@._V1_.jpg',
    audio: 'songs/Raataan Lambiyan – Official Video _ Shershaah _ Sidharth – Kiara _ Tanishk B_ Jubin Nautiyal  _Asees(MP3_160K).mp3'
  },
  {
    id: 'ranjha',
    artist: 'B Praak, Jasleen Royal',
    title: 'Ranjha',
    image: 'https://m.media-amazon.com/images/M/MV5BYzFkNmE2NGUtN2QwYy00NTVjLWIwNDctNDcwOWE0MDhiODdlXkEyXkFqcGc@._V1_.jpg',
    audio: 'songs/Ranjha – Official Video _ Shershaah _ Sidharth–Kiara _ B Praak _ Jasleen Royal _ Romy _ Anvita Dutt(MP3_160K).mp3'
  },
  {
    id: 'violet_hour',
    artist: 'Sea Wolf',
    title: 'The Violet Hour',
    image: 'https://i.ytimg.com/vi/OfV_8vgU24g/sddefault.jpg',
    audio: 'songs/Sea Wolf - The Violet Hour (official music video)(MP3_160K).mp3'
  },
  {
    id: 'shayad',
    artist: 'Arijit Singh',
    title: 'Shayad',
    image: 'https://m.media-amazon.com/images/I/51WrWCvg7qL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/Shayad - Love Aaj Kal _ Kartik _ Sara _ Arushi _ Pritam _ Arijit Singh(MP3_160K).mp3'
  },
  {
    id: 'summer_of_love',
    artist: 'Unknown',
    title: 'Summer Of Love',
    image: 'https://cdn.shoplightspeed.com/shops/626221/files/44286408/1600x2048x2/spv-summer-of-love-40th-anniversary-poster-signed.jpg',
    audio: 'songs/Summer Of Love.mp3'
  },
  {
    id: 'anti_hero',
    artist: 'Taylor Swift',
    title: 'Anti-Hero',
    image: 'https://i.pinimg.com/736x/7d/0c/db/7d0cdba9ea35a3032543c065c0088dae.jpg',
    audio: 'songs/Taylor Swift - Anti-Hero (Official Music Video)(MP3_160K).mp3'
  },
  {
    id: 'lover',
    artist: 'Taylor Swift',
    title: 'Lover',
    image: 'https://i.pinimg.com/736x/97/d5/1b/97d51bf20d88e79ce65331add1cd5eaa.jpg',
    audio: 'songs/Taylor Swift - Lover (Official Music Video)(MP3_160K).mp3'
  },
  {
    id: 'midnight_rain',
    artist: 'Taylor Swift',
    title: 'Midnight Rain',
    image: 'https://i.pinimg.com/736x/d8/96/59/d89659edfce29cae0736a851ae56cf2c.jpg',
    audio: 'songs/Taylor Swift - Midnight Rain (Official Lyric Video)(MP3_160K).mp3'
  },
  {
    id: 'tere_vaaste',
    artist: 'Varun Jain',
    title: 'Tere Vaaste',
    image: 'https://m.media-amazon.com/images/I/51B7bi0GMUL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/Tere Vaaste _ Zara Hatke Zara Bachke _ Vicky Kaushal_ Sara Ali Khan_ Varun J_ Sachin-Jigar_Amitabh B(MP3_160K).mp3'
  },
  {
    id: 'blinding_lights',
    artist: 'The Weeknd',
    title: 'Blinding Lights',
    image: 'https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png',
    audio: 'songs/The Weeknd - Blinding Lights (Official Audio)(MP3_160K).mp3'
  },
  {
    id: 'favorite_song',
    artist: 'Toosii',
    title: 'Favorite Song',
    image: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Toosii_-_Favorite_Song.jpeg',
    audio: 'songs/Toosii - Favorite Song (Midnight Sessions)(MP3_160K).mp3'
  },
  {
    id: 'until_i_found_you',
    artist: 'Stephen Sanchez',
    title: 'Until I Found You',
    image: 'https://albumart.publicradio.org/mb/55/555f06a8-5d9b-4ec1-9d73-a5a529ab3010_8476.jpg',
    audio: 'songs/Until I Found You.mp3'
  },
  {
    id: 've_kamleya',
    artist: 'Arijit Singh, Shreya Ghoshal',
    title: 'Ve Kamleya',
    image: 'https://m.media-amazon.com/images/I/51mIS3XHeCL._UXNaN_FMjpg_QL85_.jpg',
    audio: 'songs/Ve Kamleya _ Rocky Aur Rani Kii Prem Kahaani _ Ranveer _ Alia _ Pritam _ Amitabh _ Arijit _ Shreya(MP3_160K).mp3'
  },
  {
    id: 'what_jhumka',
    artist: 'Arijit Singh, Jonita Gandhi',
    title: 'What Jhumka',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/dc/94/b5/dc94b594-4683-d9fe-5b92-cd4d38ea7209/197189341342.jpg/600x600bf-60.jpg',
    audio: 'songs/What Jhumka_ -Video _ Rocky Aur Rani Kii Prem Kahaani _ Ranveer_ Alia_ Arijit_ Jonita_Pritam_Amitabh(MP3_160K).mp3'
  },
  {
    id: 'tum_hi_ho',
    artist: 'Arijit Singh',
    title: 'Tum Hi Ho',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/ff/Tum_Hi_Ho_cover.jpeg',
    audio: 'songs/_Tum Hi Ho_ Aashiqui 2 Full Song With Lyrics _ Aditya Roy Kapur_ Shraddha Kapoor(MP3_160K).mp3'
  }
];

// ===== Player State Management =====
const playerState = {
    currentTrackIndex: 0,
    isPlaying: false,
    currentTime: 0,
    volume: 70,
    repeatMode: 0, // 0: no repeat, 1: repeat all, 2: repeat one
    isShuffle: false,
    favorites: [],
    queue: [],
    history: [],
    autoplay: true
};

// ===== DOM Elements =====
const elements = {
    playBtn: document.getElementById('playBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    likeBtn: document.getElementById('likeBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    volumeSlider: document.getElementById('volumeSlider'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    currentTimeDisplay: document.getElementById('currentTime'),
    totalDurationDisplay: document.getElementById('totalDuration'),
    currentTrackTitle: document.getElementById('currentTrackTitle'),
    currentArtistName: document.getElementById('currentArtistName'),
    currentTrackDesc: document.getElementById('currentTrackDesc'),
    currentArtwork: document.getElementById('currentArtwork'),
    playCount: document.getElementById('playCount'),
    likeCount: document.getElementById('likeCount'),
    queueList: document.getElementById('queueList'),
    upNextList: document.getElementById('upNextList'),
    historyList: document.getElementById('historyList'),
    recommendationsList: document.getElementById('recommendationsList'),
    artistsList: document.getElementById('artistsList'),
    miniPlayer: document.getElementById('miniPlayer'),
    miniPlayBtn: document.getElementById('miniPlayBtn'),
    miniTitle: document.getElementById('miniTitle'),
    miniArtist: document.getElementById('miniArtist'),
    miniArtwork: document.getElementById('miniArtwork'),
    trackModal: document.getElementById('trackModal'),
    toastNotification: document.getElementById('toastNotification'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    clearQueueBtn: document.getElementById('clearQueueBtn'),
    saveQueueBtn: document.getElementById('saveQueueBtn')
};

// ===== Audio Element =====
const audioElement = new Audio();
audioElement.crossOrigin = "anonymous";

// ===== Initialization =====
function initializePlayer() {
    loadFromLocalStorage();
      loadSongFromURL();
    renderQueue();
    renderUpNext();
    renderHistory();
    renderRecommendations();
    renderArtists();
    setupEventListeners();
    loadCurrentTrack();
    updateUI();
    console.log("[v0] Player initialized successfully");
}

// ===== Event Listeners Setup =====
function setupEventListeners() {
    // Player Controls
    elements.playBtn.addEventListener('click', togglePlay);
    elements.prevBtn.addEventListener('click', playPrevious);
    elements.nextBtn.addEventListener('click', playNext);
    elements.likeBtn.addEventListener('click', toggleLike);
    elements.repeatBtn.addEventListener('click', cycleRepeatMode);
    elements.shuffleBtn.addEventListener('click', toggleShuffle);
    
    // Volume Control
    elements.volumeSlider.addEventListener('input', setVolume);
    
    // Progress Bar
    elements.progressBar.addEventListener('click', seek);
    
    // Audio Events
    // audioElement.addEventListener('timeupdate', updateProgress);
    audioElement.addEventListener('loadedmetadata', updateDuration);
    audioElement.addEventListener('ended', handleTrackEnd);
    audioElement.addEventListener('error', handleAudioError);
    
    // Mini Player
    elements.miniPlayBtn.addEventListener('click', togglePlay);
    
    // Queue Controls
    elements.clearQueueBtn.addEventListener('click', clearQueue);
    elements.saveQueueBtn.addEventListener('click', saveQueue);
    
    // Modal
    document.querySelector('.player-modal-close').addEventListener('click', closeModal);
    elements.trackModal.addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    
    // Keyboard Shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Window Unload
    window.addEventListener('beforeunload', saveToLocalStorage);
}

//  let audioDuration;
// audioElement.addEventListener('loadedmetadata', () => {
//   console.log("Getting duration of song");
//      audioDuration = audioElement.duration; // ✅ ab correct duration milega
// });

function loadSongFromURL() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("id");

    if (!slug) return; // अगर URL में id नहीं है तो skip

    const index = songs.findIndex(song => song.id === slug);

    if (index !== -1) {
        console.log("URL se song mila:", slug);

        playerState.currentTrackIndex = index;

        loadCurrentTrack(); // 🔥 सही track load

        // 🔥 autoplay try (browser block कर सकता है)
        audioElement.play()
            .then(() => {
                playerState.isPlaying = true;
                updateUI();
            })
            .catch(() => {
                console.log("Autoplay blocked (normal behavior)");
            });

    } else {
        console.log("Song not found in URL");
    }
}
// ===== Playback Controls =====
function togglePlay() {
    if (playerState.isPlaying) {
        audioElement.pause();
        playerState.isPlaying = false;
    } else {
      
        audioElement.play()
            .then(() => {
                playerState.isPlaying = true;
                updateUI();
            })
            .catch(err => {
                console.log("Play blocked ❌", err);
            });

        audioElement.addEventListener('timeupdate', updateProgress);
    }

    updatePlayButton();
    updateMiniPlayer();
}

function playPrevious() {
    if (playerState.currentTime > 3) {
        audioElement.currentTime = 0;
    } else {
        playerState.currentTrackIndex = (playerState.currentTrackIndex - 1 + songs.length) % songs.length;
        loadCurrentTrack();
        if (playerState.isPlaying) audioElement.play();
    }
}

function playNext() {
    playerState.currentTrackIndex = (playerState.currentTrackIndex + 1) % songs.length;
    loadCurrentTrack();
    if (playerState.isPlaying) audioElement.play();
}

function seek(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const percent = (event.clientX - bounds.left) / bounds.width;
    audioElement.currentTime = percent * audioElement.duration;
}

function setVolume(event) {
    playerState.volume = event.target.value;
    audioElement.volume = playerState.volume / 100;
}

function updateProgress() {
      elements.totalDurationDisplay.textContent = formatTime(audioElement.duration);
    const current = audioElement.currentTime;
    const duration = audioElement.duration;

    const percent = (current / duration) * 100;

    elements.progressFill.style.width = percent + '%';
    elements.currentTimeDisplay.textContent = formatTime(current);
}

function updateDuration() {
    // elements.totalDurationDisplay.textContent = formatTime(audioElement.duration);
}

function handleTrackEnd() {
    if (playerState.repeatMode === 2) {
        audioElement.currentTime = 0;
        audioElement.play();
    } else {
        playNext();
    }
}

function handleAudioError() {
    showToast('Error loading audio file', 'error');
    console.error("[v0] Audio loading error:", audioElement.error);
}

// ===== Track Management =====
function loadCurrentTrack() {
    const track = songs[playerState.currentTrackIndex];
    audioElement.src = track.audio;
    elements.currentTrackTitle.textContent = track.title;
    elements.currentArtistName.textContent = track.artist;
    elements.currentTrackDesc.textContent = track.description;
    elements.currentArtwork.src = track.image;
    elements.playCount.textContent = track.plays;
    elements.likeCount.textContent = track.likes;
    
    updateMiniPlayer();
    addToHistory(track);
    
    // Reset progress
    audioElement.currentTime = 0;
}

function updateUI() {
    updatePlayButton();
    updateLikeButton();
    updateRepeatButton();
    updateShuffleButton();
}

function updatePlayButton() {
    const icon = elements.playBtn.querySelector('i');
    if (playerState.isPlaying) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
}

function updateLikeButton() {
    const track = songs[playerState.currentTrackIndex];
    const isLiked = playerState.favorites.includes(track.id);
    const icon = elements.likeBtn.querySelector('i');
    
    if (isLiked) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        elements.likeBtn.classList.add('player-active');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        elements.likeBtn.classList.remove('player-active');
    }
}

function updateRepeatButton() {
    const icon = elements.repeatBtn.querySelector('i');
    elements.repeatBtn.classList.remove('player-active');
    
    if (playerState.repeatMode === 1) {
        elements.repeatBtn.classList.add('player-active');
    } else if (playerState.repeatMode === 2) {
        icon.classList.add('fa-repeat-1');
        elements.repeatBtn.classList.add('player-active');
    }
}

function updateShuffleButton() {
    if (playerState.isShuffle) {
        elements.shuffleBtn.classList.add('player-active');
    } else {
        elements.shuffleBtn.classList.remove('player-active');
    }
}

function updateMiniPlayer() {
    const track = songs[playerState.currentTrackIndex];
    elements.miniTitle.textContent = track.title;
    elements.miniArtist.textContent = track.artist;
    elements.miniArtwork.src = track.image;
    
    const miniIcon = elements.miniPlayBtn.querySelector('i');
    if (playerState.isPlaying) {
        miniIcon.classList.remove('fa-play');
        miniIcon.classList.add('fa-pause');
    } else {
        miniIcon.classList.remove('fa-pause');
        miniIcon.classList.add('fa-play');
    }
}

// ===== Feature Functions =====
function toggleLike() {
    const track = songs[playerState.currentTrackIndex];
    const index = playerState.favorites.indexOf(track.id);
    
    if (index > -1) {
        playerState.favorites.splice(index, 1);
        showToast('Removed from favorites', 'info');
    } else {
        playerState.favorites.push(track.id);
        showToast('Added to favorites', 'success');
    }
    
    updateLikeButton();
}

function cycleRepeatMode() {
    playerState.repeatMode = (playerState.repeatMode + 1) % 3;
    updateRepeatButton();
    
    const modeNames = ['Repeat Off', 'Repeat All', 'Repeat One'];
    showToast(modeNames[playerState.repeatMode], 'info');
}

function toggleShuffle() {
    playerState.isShuffle = !playerState.isShuffle;
    updateShuffleButton();
    showToast(playerState.isShuffle ? 'Shuffle On' : 'Shuffle Off', 'info');
}

// ===== Queue Management =====
function renderQueue() {
    elements.queueList.innerHTML = '';
    songs.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = 'player-queue-item';
        item.innerHTML = `
            <div class="player-queue-number">${index + 1}</div>
            <img src="${track.image}" alt="${track.title}" class="player-queue-image">
            <div class="player-queue-info">
                <p class="player-queue-title">${track.title}</p>
                <p class="player-queue-artist">${track.artist}</p>
            </div>
            <div class="player-queue-duration">${formatTime(track.duration)}</div>
        `;
        
        item.addEventListener('click', () => {
            playerState.currentTrackIndex = index;
            loadCurrentTrack();
            audioElement.play();
            playerState.isPlaying = true;
            updateUI();
            showToast('Now playing: ' + track.title, 'success');
        });
        
        elements.queueList.appendChild(item);
    });
}

function clearQueue() {
    playerState.queue = [];
    renderQueue();
    showToast('Queue cleared', 'info');
}

function saveQueue() {
    localStorage.setItem('savedQueue', JSON.stringify(playerState.queue));
    showToast('Queue saved successfully', 'success');
}

// ===== Up Next Rendering =====
function renderUpNext() {
    elements.upNextList.innerHTML = '';
    
    for (let i = 1; i <= 5; i++) {
        const trackIndex = (playerState.currentTrackIndex + i) % songs.length;
        const track = songs[trackIndex];
        
        const card = document.createElement('div');
        card.className = 'player-upcoming-card';
        card.style.animationDelay = (i * 0.1) + 's';
        card.innerHTML = `
            <div class="player-upcoming-image">
                <img src="${track.image}" alt="${track.title}">
                <div class="player-upcoming-badge">Next: ${i}</div>
            </div>
            <div class="player-upcoming-content">
                <p class="player-upcoming-title">${track.title}</p>
                <p class="player-upcoming-artist">${track.artist}</p>
            </div>
        `;
        
        card.addEventListener('click', () => {
            playerState.currentTrackIndex = trackIndex;
            loadCurrentTrack();
            audioElement.play();
            playerState.isPlaying = true;
            updateUI();
            showToast('Queued: ' + track.title, 'success');
        });
        
        elements.upNextList.appendChild(card);
    }
}

// ===== History Management =====
function addToHistory(track) {
    if (!playerState.history.some(t => t.id === track.id)) {
        playerState.history.unshift(track);
        if (playerState.history.length > 10) {
            playerState.history.pop();
        }
    }
}

function renderHistory() {
    elements.historyList.innerHTML = '';
    const recentTracks = playerState.history.slice(0, 8);
    
    recentTracks.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = 'player-history-item';
        item.style.animationDelay = (index * 0.08) + 's';
        item.innerHTML = `
            <div class="player-history-image">
                <img src="${track.image}" alt="${track.title}">
            </div>
            <div class="player-history-content">
                <p class="player-history-title">${track.title}</p>
            </div>
        `;
        
        item.addEventListener('click', () => {
            const songIndex = songs.findIndex(s => s.id === track.id);
            playerState.currentTrackIndex = songIndex;
            loadCurrentTrack();
            audioElement.play();
            playerState.isPlaying = true;
            updateUI();
        });
        
        elements.historyList.appendChild(item);
    });
}

// ===== Recommendations =====
function renderRecommendations() {
    elements.recommendationsList.innerHTML = '';
    const recommendations = songs.slice().sort(() => Math.random() - 0.5).slice(0, 6);
    
    recommendations.forEach((track, index) => {
        const card = document.createElement('div');
        card.className = 'player-recommendation-card';
        card.style.animationDelay = (index * 0.1) + 's';
        card.innerHTML = `
            <div class="player-recommendation-image">
                <img src="${track.image}" alt="${track.title}">
            </div>
            <div class="player-recommendation-content">
                <p class="player-recommendation-title">${track.title}</p>
                <p class="player-recommendation-artist">${track.artist}</p>
                <button class="player-recommendation-btn">
                    <i class="fas fa-play"></i> Play
                </button>
            </div>
        `;
        
        const playBtn = card.querySelector('.player-recommendation-btn');
        playBtn.addEventListener('click', () => {
            playerState.currentTrackIndex = songs.indexOf(track);
            loadCurrentTrack();
            audioElement.play();
            playerState.isPlaying = true;
            updateUI();
            showToast('Now playing: ' + track.title, 'success');
        });
        
        elements.recommendationsList.appendChild(card);
    });
}

// ===== Artists Section =====
function renderArtists() {
    elements.artistsList.innerHTML = '';
    const artists = [
        { name: 'The Echo Band', followers: '2.3M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
        { name: 'Luna Collective', followers: '1.8M', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' },
        { name: 'Neon Dreams', followers: '3.2M', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop' },
        { name: 'Nature Sounds', followers: '1.5M', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop' },
        { name: 'City Rhythm', followers: '2.7M', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop' },
        { name: 'Cosmic Echo', followers: '1.9M', image: 'https://images.unsplash.com/photo-1466059528778-f62bbb1db00f?w=200&h=200&fit=crop' }
    ];
    
    artists.forEach((artist, index) => {
        const card = document.createElement('div');
        card.className = 'player-artist-card';
        card.style.animationDelay = (index * 0.1) + 's';
        card.innerHTML = `
            <img src="${artist.image}" alt="${artist.name}" class="player-artist-avatar">
            <p class="player-artist-name">${artist.name}</p>
            <p class="player-artist-meta">${artist.followers} followers</p>
            <button class="player-artist-follow-btn">
                <i class="fas fa-plus"></i> Follow
            </button>
        `;
        
        const followBtn = card.querySelector('.player-artist-follow-btn');
        followBtn.addEventListener('click', function() {
            this.classList.toggle('player-following');
            this.innerHTML = this.classList.contains('player-following') 
                ? '<i class="fas fa-check"></i> Following'
                : '<i class="fas fa-plus"></i> Follow';
            showToast(this.classList.contains('player-following') 
                ? 'Following ' + artist.name
                : 'Unfollowed ' + artist.name, 'success');
        });
        
        elements.artistsList.appendChild(card);
    });
}

// ===== Utility Functions =====
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function showToast(message, type = 'info') {
    elements.toastNotification.textContent = message;
    elements.toastNotification.className = `player-toast player-visible player-${type}`;
    
    setTimeout(() => {
        elements.toastNotification.classList.remove('player-visible');
    }, 3000);
}

function closeModal() {
    elements.trackModal.classList.remove('player-active');
}

// ===== Local Storage =====
function saveToLocalStorage() {
    localStorage.setItem('playerState', JSON.stringify(playerState));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('playerState');
    if (saved) {
        Object.assign(playerState, JSON.parse(saved));
    }
}

// ===== Keyboard Shortcuts =====
function handleKeyboardShortcuts(event) {
    if (event.code === 'Space') {
        event.preventDefault();
        togglePlay();
    }
    if (event.code === 'ArrowRight') {
        playNext();
    }
    if (event.code === 'ArrowLeft') {
        playPrevious();
    }
    if (event.code === 'Escape') {
        closeModal();
    }
}

// ===== Initialization on DOM Ready =====
document.addEventListener('DOMContentLoaded', initializePlayer);
