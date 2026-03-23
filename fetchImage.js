
const SERPER_API_KEY = "d427dfcd5f5042e66a8e6a0d8fd6bf2deb8ed5ff"; // 🔒 yahan apni key daalo

const songs = [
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
    image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3840997768785932954',
    audio: 'songs/Ayra Starr - Where Do We Go (Lyric Video)(MP3_160K).mp3'
  },
  {
    id: 'titi_me_pregunto',
    artist: 'Bad Bunny',
    title: 'Tití Me Preguntó',
    image: 'https://topmusicarts.com/cdn/shop/products/Bad-Bunny---Titi-Me-Pregunto-Ableton-Remake_300x300.png?v=1677698399',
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
    image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3807059225311335561',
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
    image: 'https://m.media-amazon.com/images/M/MV5BYzkyMjY0NGUtOWE1NS00Y2RlLWI2OTItMmIyNmFiNjk5MDVhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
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
    image: 'https://i.scdn.co/image/ab67616d0000b273edfe45782ad611717d77b2ee',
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
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/80/f7/76/80f7760d-ab26-c17b-fe4f-ca4653af188e/8903431916303_cover.jpg/600x600bf-60.jpg',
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
    image: 'https://upload.wikimedia.org/wikipedia/en/8/80/Ed_Sheeran_Perfect_Single_cover.jpg',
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
    image: 'https://i.scdn.co/image/ab67616d0000b273083c41df2fbc4cf8c54c7858',
    audio: 'songs/Toosii - Favorite Song (Midnight Sessions)(MP3_160K).mp3'
  },
  {
    id: 'until_i_found_you',
    artist: 'Stephen Sanchez',
    title: 'Until I Found You',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/f5/Stephen_Sanchez_-_Until_I_Found_You.png',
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
  },
  {
    id: 'tum_hi_ho',
    artist: 'Arijit Singh',
    title: 'Tum Hi Ho',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/ff/Tum_Hi_Ho_cover.jpeg',
    audio: 'songs/_Tum Hi Ho_ Aashiqui 2 Full Song With Lyrics _ Aditya Roy Kapur_ Shraddha Kapoor(MP3_160K).mp3'
  }
];

// 🔍 function to get image from Serper
async function getImage(query) {
  const res = await fetch("https://google.serper.dev/images", {
    method: "POST",
    headers: {
      "X-API-KEY": SERPER_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      q: query,
      num: 1
    })
  });

  const data = await res.json();

  return data.images?.[0]?.imageUrl || null;
}

// 🚀 main function
async function enrichSongsWithImages() {
  const newSongs = [];

  for (let song of songs) {
    const query = `${song.title} ${song.artist} song poster`;

    try {
      const imageUrl = await getImage(query);

      newSongs.push({
        ...song,
        image: imageUrl || song.image
      });

      console.log(`✔ Image fetched for ${song.title}`);
    } catch (err) {
      console.log(`❌ Error for ${song.title}`);
      newSongs.push(song);
    }
  }

  return newSongs;
}

// run
enrichSongsWithImages().then(result => {
  console.log("\n🔥 Final Array:\n", result);
});