// ✏️ 여기만 고치면 돼요!
// 링크 있는 것:  {t:"제목", u:"https://..."},
// 링크 없는 책:  {t:"제목", note:"작가"},
// 말풍선 메모:   {aside:"문장", u:"링크"},
// 작은 제목:     {h:"제목"},
// 장소:          {t:"이름", note:"주소", u:"구글맵 링크"},
// 밈 사진:       {img:"memes/파일이름.jpg"},   (사진은 memes 폴더에 올리기)

var links = {

  // 연말 스페셜 사진 (바구니 위 동그라미). 시즌 끝나면 [ ] 안을 비우면 사라져요
  special: [
    {img:"special/snow-pups.jpg"},
    {img:"special/santa-pup.jpg"},
    {img:"special/crosswalk-pups.jpg"},
  ],

  reading: [
    {t:"the mythology of conscious ai", u:"https://www.noemamag.com/the-mythology-of-conscious-ai/"},
    {t:"drafts — markus kreutzer", u:"https://markuskreutzer.com/drafts.html"},
    {t:"thomas aquinas: the world is divine", u:"https://ralphammer.com/thomas-aquinas-the-world-is-divine/"},
    {t:"seeing is forgetting the name of the thing one sees", note:"lawrence weschler"},
    {t:"the art of noticing", note:"rob walker"},
    {aside:"my banbannie has her book coming out soon !!", u:"https://www.instagram.com/p/DgEoIPBmPoB/"},
  ],

  film: [
    {t:"are.na", u:"https://www.are.na/aileen-yujeong-min"},
    {t:"letterboxd", u:"https://boxd.it/7z8gv"},
    {t:"vsco", u:"https://vsco.co/aiulyjeoin"},
  ],

  memes: [
    {img:"memes/matcha-cat.jpg"},
    {img:"memes/diving-dog.jpg"},
    {img:"memes/music-pup.jpg"},
    {h:"i listen to daniel caesar"},
    {h:"my favorite matcha place"},
    {t:"156 7th Ave S, New York, NY", note:"", u:"https://www.google.com/maps/search/?api=1&query=156+7th+Ave+S,+New+York,+NY+10014"},
    {t:"3208 Broadway, New York, NY", note:"", u:"https://www.google.com/maps/search/?api=1&query=3208+Broadway,+New+York,+NY"},
  ],


};
