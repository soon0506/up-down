import type { AudienceMode, CategoryDeck, LanguageMode, WordItem } from '../types/game';
import { w } from './helpers';

function mergeUniqueWords(decks: CategoryDeck[]): WordItem[] {
  const seen = new Set<string>();
  const out: WordItem[] = [];
  for (const d of decks) {
    for (const item of d.words) {
      const key = item.text.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(item);
      }
    }
  }
  return out;
}

/* =========================================================
   DISNEY & PIXAR SUB-DECKS (KO / EN / ES)
   - Characters (60: 20/20/20)
   - Movie Titles (48: 16/16/16)
   - Songs / OST (36: 12/12/12)
   ========================================================= */

const DISNEY_CHARS_KO: WordItem[] = [
  // 쉬움 (20)
  w('미키마우스', 1), w('미니마우스', 1), w('도날드 덕', 1), w('구피', 1), w('곰돌이 푸', 1),
  w('엘사', 1), w('안나', 1), w('올라프', 1), w('신데렐라', 1), w('백설공주', 1),
  w('인어공주', 1), w('라푼젤', 1), w('심바', 1), w('알라딘', 1), w('지니', 1),
  w('피터팬', 1), w('팅커벨', 1), w('우디', 1), w('니모', 1), w('도리', 1),
  // 보통 (20)
  w('버즈 라이트이어', 2), w('제시', 2), w('포키', 2), w('스티치', 2), w('모아나', 2),
  w('마우이', 2), w('주디 홉스', 2), w('닉 와일드', 2), w('베이맥스', 2), w('뮬란', 2),
  w('벨', 2), w('야수', 2), w('피노키오', 2), w('덤보', 2), w('밤비', 2),
  w('설리반', 2), w('마이크 와조스키', 2), w('기쁨이', 2), w('슬픔이', 2), w('티거', 2),
  // 어려움 (20)
  w('미라벨', 3), w('브루노', 3), w('주먹왕 랄프', 3), w('바넬로피', 3), w('월-E', 3),
  w('레미', 3), w('라이트닝 맥퀸', 3), w('메리다', 3), w('포카혼타스', 3), w('타잔', 3),
  w('헤라클레스', 3), w('불안이', 3), w('버럭이', 3), w('크루엘라', 3), w('말레피센트', 3),
  w('우르술라', 3), w('후크 선장', 3), w('스카', 3), w('칼 할아버지', 3), w('잭 스패로우', 3),
];

const DISNEY_MOVIES_KO: WordItem[] = [
  // 쉬움 (16)
  w('겨울왕국', 1), w('토이 스토리', 1), w('라이온 킹', 1), w('알라딘', 1),
  w('미녀와 야수', 1), w('신데렐라', 1), w('백설공주', 1), w('인어공주', 1),
  w('라푼젤', 1), w('주토피아', 1), w('인사이드 아웃', 1), w('니모를 찾아서', 1),
  w('피터팬', 1), w('피노키오', 1), w('덤보', 1), w('밤비', 1),
  // 보통 (16)
  w('몬스터 주식회사', 2), w('코코', 2), w('모아나', 2), w('엔칸토', 2),
  w('엘리멘탈', 2), w('라따뚜이', 2), w('업(Up)', 2), w('월-E', 2),
  w('빅 히어로', 2), w('주먹왕 랄프', 2), w('인크레더블', 2), w('카(Cars)', 2),
  w('뮬란', 2), w('릴로와 스티치', 2), w('101마리 달마시안', 2), w('이상한 나라의 앨리스', 2),
  // 어려움 (16)
  w('소울', 3), w('루카', 3), w('메이의 새빨간 비밀', 3), w('메리다와 마법의 숲', 3),
  w('잠자는 숲속의 공주', 3), w('포카혼타스', 3), w('타잔', 3), w('헤라클레스', 3),
  w('노틀담의 꼽추', 3), w('공주와 개구리', 3), w('캐리비안의 해적', 3), w('크리스마스의 악몽', 3),
  w('라야와 마지막 드래곤', 3), w('위시', 3), w('온워드', 3), w('도리를 찾아서', 3),
];

const DISNEY_SONGS_KO: WordItem[] = [
  // 쉬움 (12)
  w('Let It Go', 1), w('같이 눈사람 만들래?', 1), w('사랑은 열린 문', 1), w('Into the Unknown', 1),
  w('하쿠나 마타타', 1), w('A Whole New World', 1), w('Under the Sea', 1), w('Beauty and the Beast', 1),
  w('Remember Me', 1), w('Try Everything', 1), w('You’ve Got a Friend in Me', 1), w('비비디 바비디 부', 1),
  // 보통 (12)
  w('Show Yourself', 2), w('태어나서 처음으로', 2), w('Circle of Life', 2), w('Can You Feel the Love Tonight', 2),
  w('Part of Your World', 2), w('How Far I’ll Go', 2), w('You’re Welcome', 2), w('Speechless', 2),
  w('Friend Like Me', 2), w('Reflection', 2), w('We Don’t Talk About Bruno', 2), w('I See the Light', 2),
  // 어려움 (12)
  w('When You Wish Upon a Star', 3), w('Colors of the Wind', 3), w('Be Our Guest', 3), w('Kiss the Girl', 3),
  w('Un Poco Loco', 3), w('Steal the Show', 3), w('Surface Pressure', 3), w('Almost There', 3),
  w('Go the Distance', 3), w('I’ll Make a Man Out of You', 3), w('A Dream Is a Wish', 3), w('Zero to Hero', 3),
];

const DISNEY_CHARS_EN: WordItem[] = [
  // Easy (20)
  w('Mickey Mouse', 1, '미키마우스'), w('Minnie Mouse', 1, '미니마우스'), w('Donald Duck', 1, '도날드 덕'), w('Goofy', 1, '구피'),
  w('Winnie the Pooh', 1, '곰돌이 푸'), w('Elsa', 1, '엘사'), w('Anna', 1, '안나'), w('Olaf', 1, '올라프'),
  w('Cinderella', 1, '신데렐라'), w('Snow White', 1, '백설공주'), w('Ariel', 1, '인어공주(아리엘)'), w('Rapunzel', 1, '라푼젤'),
  w('Simba', 1, '심바'), w('Aladdin', 1, '알라딘'), w('Genie', 1, '지니'), w('Peter Pan', 1, '피터팬'),
  w('Tinker Bell', 1, '팅커벨'), w('Woody', 1, '우디'), w('Nemo', 1, '니모'), w('Dory', 1, '도리'),
  // Normal (20)
  w('Buzz Lightyear', 2, '버즈 라이트이어'), w('Jessie', 2, '제시'), w('Forky', 2, '포키'), w('Stitch', 2, '스티치'),
  w('Moana', 2, '모아나'), w('Maui', 2, '마우이'), w('Judy Hopps', 2, '주디 홉스'), w('Nick Wilde', 2, '닉 와일드'),
  w('Baymax', 2, '베이맥스'), w('Mulan', 2, '뮬란'), w('Belle', 2, '벨(미녀와 야수)'), w('The Beast', 2, '야수'),
  w('Pinocchio', 2, '피노키오'), w('Dumbo', 2, '덤보'), w('Bambi', 2, '밤비'), w('Sulley', 2, '설리반'),
  w('Mike Wazowski', 2, '마이크 와조스키'), w('Joy', 2, '기쁨이'), w('Sadness', 2, '슬픔이'), w('Tigger', 2, '티거'),
  // Hard (20)
  w('Mirabel', 3, '미라벨'), w('Bruno', 3, '브루노'), w('Wreck-It Ralph', 3, '주먹왕 랄프'), w('Vanellope', 3, '바넬로피'),
  w('WALL-E', 3, '월-E'), w('Remy', 3, '레미'), w('Lightning McQueen', 3, '라이트닝 맥퀸'), w('Merida', 3, '메리다'),
  w('Pocahontas', 3, '포카혼타스'), w('Tarzan', 3, '타잔'), w('Hercules', 3, '헤라클레스'), w('Anxiety', 3, '불안이'),
  w('Anger', 3, '버럭이'), w('Cruella', 3, '크루엘라'), w('Maleficent', 3, '말레피센트'), w('Ursula', 3, '우르술라'),
  w('Captain Hook', 3, '후크 선장'), w('Scar', 3, '스카'), w('Carl Fredricksen', 3, '칼 할아버지'), w('Jack Sparrow', 3, '잭 스패로우'),
];

const DISNEY_MOVIES_EN: WordItem[] = [
  // Easy (16)
  w('Frozen', 1, '겨울왕국'), w('Toy Story', 1, '토이 스토리'), w('The Lion King', 1, '라이온 킹'), w('Aladdin', 1, '알라딘'),
  w('Beauty and the Beast', 1, '미녀와 야수'), w('Cinderella', 1, '신데렐라'), w('Snow White', 1, '백설공주'), w('The Little Mermaid', 1, '인어공주'),
  w('Tangled', 1, '라푼젤'), w('Zootopia', 1, '주토피아'), w('Inside Out', 1, '인사이드 아웃'), w('Finding Nemo', 1, '니모를 찾아서'),
  w('Peter Pan', 1, '피터팬'), w('Pinocchio', 1, '피노키오'), w('Dumbo', 1, '덤보'), w('Bambi', 1, '밤비'),
  // Normal (16)
  w('Monsters, Inc.', 2, '몬스터 주식회사'), w('Coco', 2, '코코'), w('Moana', 2, '모아나'), w('Encanto', 2, '엔칸토'),
  w('Elemental', 2, '엘리멘탈'), w('Ratatouille', 2, '라따뚜이'), w('Up', 2, '업(Up)'), w('WALL-E', 2, '월-E'),
  w('Big Hero 6', 2, '빅 히어로'), w('Wreck-It Ralph', 2, '주먹왕 랄프'), w('The Incredibles', 2, '인크레더블'), w('Cars', 2, '카(Cars)'),
  w('Mulan', 2, '뮬란'), w('Lilo & Stitch', 2, '릴로와 스티치'), w('101 Dalmatians', 2, '101마리 달마시안'), w('Alice in Wonderland', 2, '이상한 나라의 앨리스'),
  // Hard (16)
  w('Soul', 3, '소울'), w('Luca', 3, '루카'), w('Turning Red', 3, '메이의 새빨간 비밀'), w('Brave', 3, '메리다와 마법의 숲'),
  w('Sleeping Beauty', 3, '잠자는 숲속의 공주'), w('Pocahontas', 3, '포카혼타스'), w('Tarzan', 3, '타잔'), w('Hercules', 3, '헤라클레스'),
  w('The Hunchback of Notre Dame', 3, '노틀담의 꼽추'), w('The Princess and the Frog', 3, '공주와 개구리'), w('Pirates of the Caribbean', 3, '캐리비안의 해적'), w('The Nightmare Before Christmas', 3, '크리스마스의 악몽'),
  w('Raya and the Last Dragon', 3, '라야와 마지막 드래곤'), w('Wish', 3, '위시'), w('Onward', 3, '온워드'), w('Finding Dory', 3, '도리를 찾아서'),
];

const DISNEY_SONGS_EN: WordItem[] = [
  // Easy (12)
  w('Let It Go', 1, '렛 잇 고(겨울왕국)'), w('Do You Want to Build a Snowman?', 1, '같이 눈사람 만들래?'), w('Love Is an Open Door', 1, '사랑은 열린 문'), w('Into the Unknown', 1, '인투 디 언노운'),
  w('Hakuna Matata', 1, '하쿠나 마타타'), w('A Whole New World', 1, '어 홀 뉴 월드'), w('Under the Sea', 1, '언더 더 씨'), w('Beauty and the Beast', 1, '뷰티 앤 더 비스트'),
  w('Remember Me', 1, '리멤버 미(코코)'), w('Try Everything', 1, '트라이 에브리씽'), w('You’ve Got a Friend in Me', 1, '넌 나의 친구야(토이스토리)'), w('Bibbidi-Bobbidi-Boo', 1, '비비디 바비디 부'),
  // Normal (12)
  w('Show Yourself', 2, '쇼 유어셀프'), w('For the First Time in Forever', 2, '태어나서 처음으로'), w('Circle of Life', 2, '서클 오브 라이프'), w('Can You Feel the Love Tonight', 2, '오늘 밤 사랑을 느껴요'),
  w('Part of Your World', 2, '파트 오브 유어 월드'), w('How Far I’ll Go', 2, '하우 파 아일 고'), w('You’re Welcome', 2, '유어 웰컴(모아나)'), w('Speechless', 2, '스피치리스(알라딘)'),
  w('Friend Like Me', 2, '프렌드 라이크 미'), w('Reflection', 2, '리플렉션(뮬란)'), w('We Don’t Talk About Bruno', 2, '브루노는 말 안 해'), w('I See the Light', 2, '아이 씨 더 라이트'),
  // Hard (12)
  w('When You Wish Upon a Star', 3, '별에게 소원을 빌 때'), w('Colors of the Wind', 3, '바람의 빛깔'), w('Be Our Guest', 3, '비 아워 게스트'), w('Kiss the Girl', 3, '키스 더 걸'),
  w('Un Poco Loco', 3, '운 포코 로코'), w('Steal the Show', 3, '스틸 더 쇼(엘리멘탈)'), w('Surface Pressure', 3, '서피스 프레셔'), w('Almost There', 3, '올모스트 데어'),
  w('Go the Distance', 3, '고 더 디스턴스'), w('I’ll Make a Man Out of You', 3, '뮬란 훈련곡'), w('A Dream Is a Wish', 3, '꿈은 소원(신데렐라)'), w('Zero to Hero', 3, '제로 투 히어로'),
];

const DISNEY_CHARS_ES: WordItem[] = [
  // Fácil (20)
  w('Mickey Mouse', 1, '미키마우스'), w('Minnie Mouse', 1, '미니마우스'), w('Pato Donald', 1, '도날드 덕'), w('Goofy', 1, '구피'),
  w('Winnie the Pooh', 1, '곰돌이 푸'), w('Elsa', 1, '엘사'), w('Anna', 1, '안나'), w('Olaf', 1, '올라프'),
  w('Cenicienta', 1, '신데렐라'), w('Blancanieves', 1, '백설공주'), w('Ariel', 1, '인어공주(아리엘)'), w('Rapunzel', 1, '라푼젤'),
  w('Simba', 1, '심바'), w('Aladdín', 1, '알라딘'), w('El Genio', 1, '지니'), w('Peter Pan', 1, '피터팬'),
  w('Campanilla', 1, '팅커벨'), w('Woody', 1, '우디'), w('Nemo', 1, '니모'), w('Dory', 1, '도리'),
  // Normal (20)
  w('Buzz Lightyear', 2, '버즈 라이트이어'), w('Jessie', 2, '제시'), w('Forky', 2, '포키'), w('Stitch', 2, '스티치'),
  w('Moana', 2, '모아나'), w('Maui', 2, '마우이'), w('Judy Hopps', 2, '주디 홉스'), w('Nick Wilde', 2, '닉 와일드'),
  w('Baymax', 2, '베이맥스'), w('Mulán', 2, '뮬란'), w('Bella', 2, '벨(미녀와 야수)'), w('La Bestia', 2, '야수'),
  w('Pinocho', 2, '피노키오'), w('Dumbo', 2, '덤보'), w('Bambi', 2, '밤비'), w('Sulley', 2, '설리반'),
  w('Mike Wazowski', 2, '마이크 와조스키'), w('Alegría', 2, '기쁨이'), w('Tristeza', 2, '슬픔이'), w('Tigger', 2, '티거'),
  // Difícil (20)
  w('Mirabel', 3, '미라벨'), w('Bruno', 3, '브루노'), w('Ralph el Demoledor', 3, '주먹왕 랄프'), w('Vanellope', 3, '바넬로피'),
  w('WALL-E', 3, '월-E'), w('Remy', 3, '레미'), w('Rayo McQueen', 3, '라이트닝 맥퀸'), w('Mérida', 3, '메리다'),
  w('Pocahontas', 3, '포카혼타스'), w('Tarzán', 3, '타잔'), w('Hércules', 3, '헤라클레스'), w('Ansiedad', 3, '불안이'),
  w('Furia', 3, '버럭이'), w('Cruella', 3, '크루엘라'), w('Maléfica', 3, '말레피센트'), w('Úrsula', 3, '우르술라'),
  w('Capitán Garfio', 3, '후크 선장'), w('Scar', 3, '스카'), w('Carl Fredricksen', 3, '칼 할아버지'), w('Jack Sparrow', 3, '잭 스패로우'),
];

const DISNEY_MOVIES_ES: WordItem[] = [
  // Fácil (16)
  w('Frozen', 1, '겨울왕국'), w('Toy Story', 1, '토이 스토리'), w('El Rey León', 1, '라이온 킹'), w('Aladdín', 1, '알라딘'),
  w('La Bella y la Bestia', 1, '미녀와 야수'), w('Cenicienta', 1, '신데렐라'), w('Blancanieves', 1, '백설공주'), w('La Sirenita', 1, '인어공주'),
  w('Enredados', 1, '라푼젤'), w('Zootopia', 1, '주토피아'), w('Intensamente', 1, '인사이드 아웃'), w('Buscando a Nemo', 1, '니모를 찾아서'),
  w('Peter Pan', 1, '피터팬'), w('Pinocho', 1, '피노키오'), w('Dumbo', 1, '덤보'), w('Bambi', 1, '밤비'),
  // Normal (16)
  w('Monsters, Inc.', 2, '몬스터 주식회사'), w('Coco', 2, '코코'), w('Moana', 2, '모아나'), w('Encanto', 2, '엔칸토'),
  w('Elementos', 2, '엘리멘탈'), w('Ratatouille', 2, '라따뚜이'), w('Up', 2, '업(Up)'), w('WALL-E', 2, '월-E'),
  w('Grandes Héroes', 2, '빅 히어로'), w('Ralph el Demoledor', 2, '주먹왕 랄프'), w('Los Increíbles', 2, '인크레더블'), w('Cars', 2, '카(Cars)'),
  w('Mulán', 2, '뮬란'), w('Lilo y Stitch', 2, '릴로와 스티치'), w('101 Dálmatas', 2, '101마리 달마시안'), w('Alicia en el País de las Maravillas', 2, '이상한 나라의 앨리스'),
  // Difícil (16)
  w('Soul', 3, '소울'), w('Luca', 3, '루카'), w('Red', 3, '메이의 새빨간 비밀'), w('Valiente', 3, '메리다와 마법의 숲'),
  w('La Bella Durmiente', 3, '잠자는 숲속의 공주'), w('Pocahontas', 3, '포카혼타스'), w('Tarzán', 3, '타잔'), w('Hércules', 3, '헤라클레스'),
  w('El Jorobado de Notre Dame', 3, '노틀담의 꼽추'), w('La Princesa y el Sapo', 3, '공주와 개구리'), w('Piratas del Caribe', 3, '캐리비안의 해적'), w('El Extraño Mundo de Jack', 3, '크리스마스의 악몽'),
  w('Raya y el Último Dragón', 3, '라야와 마지막 드래곤'), w('Wish', 3, '위시'), w('Unidos', 3, '온워드'), w('Buscando a Dory', 3, '도리를 찾아서'),
];

const DISNEY_SONGS_ES: WordItem[] = [
  // Fácil (12)
  w('Libre Soy', 1, 'Let It Go(겨울왕국)'), w('¿Y Si Hacemos un Muñeco?', 1, '같이 눈사람 만들래?'), w('La Puerta es el Amor', 1, '사랑은 열린 문'), w('Mucho Más Allá', 1, 'Into the Unknown'),
  w('Hakuna Matata', 1, '하쿠나 마타타'), w('Un Mundo Ideal', 1, 'A Whole New World'), w('Bajo el Mar', 1, 'Under the Sea'), w('Bella y Bestia Son', 1, 'Beauty and the Beast'),
  w('Recuérdame', 1, 'Remember Me(코코)'), w('Try Everything', 1, '트라이 에브리씽'), w('Yo Soy Tu Amigo Fiel', 1, '넌 나의 친구야(토이스토리)'), w('Bibbidi-Bobbidi-Boo', 1, '비비디 바비디 부'),
  // Normal (12)
  w('Muéstrate', 2, 'Show Yourself'), w('Finalmente y Como Nunca', 2, '태어나서 처음으로'), w('El Ciclo Sin Fin', 2, 'Circle of Life'), w('Esta Noche es Para Amar', 2, '오늘 밤 사랑을 느껴요'),
  w('Parte de Él', 2, 'Part of Your World'), w('Cuán Lejos Voy', 2, 'How Far I’ll Go'), w('De Nada', 2, 'You’re Welcome(모아나)'), w('Callar', 2, 'Speechless(알라딘)'),
  w('Un Amigo Fiel Como Yo', 2, 'Friend Like Me'), w('Mi Reflejo', 2, 'Reflection(뮬란)'), w('No Se Habla de Bruno', 2, '브루노는 말 안 해'), w('Veo en Ti la Luz', 2, 'I See the Light'),
  // Difícil (12)
  w('La Estrella Azul', 3, 'When You Wish Upon a Star'), w('Colores en el Viento', 3, '바람의 빛깔'), w('Nuestro Huésped Sea Usted', 3, 'Be Our Guest'), w('Bésala', 3, 'Kiss the Girl'),
  w('Un Poco Loco', 3, '운 포코 로코'), w('Steal the Show', 3, '스틸 더 쇼(엘리멘탈)'), w('En lo Profundo', 3, 'Surface Pressure'), w('Ya Llegaré', 3, 'Almost There'),
  w('No Importa la Distancia', 3, 'Go the Distance'), w('Hombres de Acción', 3, '뮬란 훈련곡'), w('Soñar es Desear', 3, 'A Dream Is a Wish'), w('De Cero a Héroe', 3, 'Zero to Hero'),
];

/* =========================================================
   K-POP SUB-DECKS (KO / EN / ES)
   - Groups & Artists (60: 20/20/20)
   - Song Titles (60: 20/20/20)
   - Member Names (54: 18/18/18)
   ========================================================= */

const KPOP_GROUPS_KO: WordItem[] = [
  // 쉬움 (20)
  w('방탄소년단', 1), w('블랙핑크', 1), w('아이유', 1), w('싸이', 1), w('뉴진스', 1),
  w('아이브', 1), w('에스파', 1), w('트와이스', 1), w('세븐틴', 1), w('르세라핌', 1),
  w('빅뱅', 1), w('소녀시대', 1), w('엑소', 1), w('레드벨벳', 1), w('샤이니', 1),
  w('데이식스', 1), w('2NE1', 1), w('원더걸스', 1), w('슈퍼주니어', 1), w('동방신기', 1),
  // 보통 (20)
  w('스트레이 키즈', 2), w('(여자)아이들', 2), w('있지', 2), w('라이즈', 2), w('아일릿', 2),
  w('투모로우바이투게더', 2), w('엔하이픈', 2), w('NCT', 2), w('마마무', 2), w('비투비', 2),
  w('제로베이스원', 2), w('보이넥스트도어', 2), w('베이비몬스터', 2), w('투어스', 2), w('악뮤(AKMU)', 2),
  w('god', 2), w('H.O.T.', 2), w('신화', 2), w('카라', 2), w('씨스타', 2),
  // 어려움 (20)
  w('에이티즈', 3), w('키스오브라이프', 3), w('QWER', 3), w('엔믹스', 3), w('스테이씨', 3),
  w('프로미스나인', 3), w('비비지', 3), w('트레저', 3), w('더보이즈', 3), w('오마이걸', 3),
  w('우주소녀', 3), w('몬스타엑스', 3), w('아스트로', 3), w('인피니트', 3), w('하이라이트', 3),
  w('볼빨간사춘기', 3), w('잔나비', 3), w('10CM', 3), w('지코', 3), w('비비', 3),
];

const KPOP_SONGS_KO: WordItem[] = [
  // 쉬움 (20)
  w('강남스타일', 1), w('아파트(APT.)', 1), w('다이너마이트', 1), w('버터', 1), w('러브 다이브', 1),
  w('아이엠(I AM)', 1), w('하입보이', 1), w('슈퍼 샤이', 1), w('슈퍼노바', 1), w('마그네틱', 1),
  w('첫 만남은 계획대로 되지 않아', 1), w('퀸카(Queencard)', 1), w('불타오르네', 1), w('작은 것들을 위한 시', 1), w('뚜두뚜두', 1),
  w('치어 업(CHEER UP)', 1), w('Gee', 1), w('텔미(Tell Me)', 1), w('붉은 노을', 1), w('좋은 날', 1),
  // 보통 (20)
  w('어텐션(Attention)', 2), w('디토(Ditto)', 2), w('ETA', 2), w('애프터 라이크', 2), w('해야(HEYA)', 2),
  w('넥스트 레벨', 2), w('스파이시(Spicy)', 2), w('아마겟돈', 2), w('위플래쉬(Whiplash)', 2), w('안티프래자일', 2),
  w('아주 NICE', 2), w('손오공', 2), w('톰보이(TOMBOY)', 2), w('나는 아픈 건 딱 질색이니까', 2), w('밤양갱', 2),
  w('고민중독', 2), w('한 페이지가 될 수 있게', 2), w('예뻤어', 2), w('밤편지', 2), w('소원을 말해봐', 2),
  // 어려움 (20)
  w('킬 디스 러브', 3), w('하우 유 라이크 댓', 3), w('핑크 베놈', 3), w('봄날', 3), w('피 땀 눈물', 3),
  w('으르렁', 3), w('링딩동', 3), w('거짓말', 3), w('뱅뱅뱅', 3), w('판타스틱 베이비', 3),
  w('내가 제일 잘 나가', 3), w('빨간 맛', 3), w('싸이코(Psycho)', 3), w('달라달라', 3), w('신메뉴', 3),
  w('겟 어 기타', 3), w('러브 시나리오', 3), w('신호등', 3), w('아무노래', 3), w('이브 프시케 그리고 푸른 수염의 아내', 3),
];

const KPOP_MEMBERS_KO: WordItem[] = [
  // 쉬움 (18)
  w('장원영', 1), w('안유진', 1), w('정국', 1), w('뷔', 1), w('지민', 1),
  w('진', 1), w('RM', 1), w('슈가', 1), w('제이홉', 1), w('제니', 1),
  w('로제', 1), w('지수', 1), w('리사', 1), w('카리나', 1), w('윈터', 1),
  w('지드래곤', 1), w('태연', 1), w('차은우', 1),
  // 보통 (18)
  w('민지', 2), w('하니', 2), w('다니엘', 2), w('해린', 2), w('혜인', 2),
  w('닝닝', 2), w('지젤', 2), w('사쿠라', 2), w('김채원', 2), w('카즈하', 2),
  w('나연', 2), w('사나', 2), w('모모', 2), w('쯔위', 2), w('민규', 2),
  w('호시', 2), w('승관', 2), w('태양', 2),
  // 어려움 (18)
  w('필릭스', 3), w('현진', 3), w('원빈(라이즈)', 3), w('소희(라이즈)', 3), w('성한빈', 3),
  w('장하오', 3), w('레이', 3), w('리즈', 3), w('가을', 3), w('이서', 3),
  w('미연', 3), w('전소연', 3), w('우기', 3), w('예지', 3), w('류진', 3),
  w('유나', 3), w('슬기', 3), w('아이린', 3),
];

const KPOP_GROUPS_EN: WordItem[] = [
  // Easy (20)
  w('BTS', 1, '방탄소년단'), w('BLACKPINK', 1, '블랙핑크'), w('IU', 1, '아이유'), w('PSY', 1, '싸이'),
  w('NewJeans', 1, '뉴진스'), w('IVE', 1, '아이브'), w('aespa', 1, '에스파'), w('TWICE', 1, '트와이스'),
  w('SEVENTEEN', 1, '세븐틴'), w('LE SSERAFIM', 1, '르세라핌'), w('BIGBANG', 1, '빅뱅'), w('Girls’ Generation', 1, '소녀시대'),
  w('EXO', 1, '엑소'), w('Red Velvet', 1, '레드벨벳'), w('SHINee', 1, '샤이니'), w('DAY6', 1, '데이식스'),
  w('2NE1', 1, '투애니원'), w('Wonder Girls', 1, '원더걸스'), w('Super Junior', 1, '슈퍼주니어'), w('TVXQ!', 1, '동방신기'),
  // Normal (20)
  w('Stray Kids', 2, '스트레이 키즈'), w('(G)I-DLE', 2, '(여자)아이들'), w('ITZY', 2, '있지'), w('RIIZE', 2, '라이즈'),
  w('ILLIT', 2, '아일릿'), w('TXT', 2, '투모로우바이투게더'), w('ENHYPEN', 2, '엔하이픈'), w('NCT', 2, '엔시티'),
  w('MAMAMOO', 2, '마마무'), w('BTOB', 2, '비투비'), w('ZEROBASEONE', 2, '제로베이스원'), w('BOYNEXTDOOR', 2, '보이넥스트도어'),
  w('BABYMONSTER', 2, '베이비몬스터'), w('TWS', 2, '투어스'), w('AKMU', 2, '악뮤'), w('god', 2, '지오디'),
  w('H.O.T.', 2, '에이치오티'), w('Shinhwa', 2, '신화'), w('KARA', 2, '카라'), w('SISTAR', 2, '씨스타'),
  // Hard (20)
  w('ATEEZ', 3, '에이티즈'), w('KISS OF LIFE', 3, '키스오브라이프'), w('QWER', 3, '큐더블유이알'), w('NMIXX', 3, '엔믹스'),
  w('STAYC', 3, '스테이씨'), w('fromis_9', 3, '프로미스나인'), w('VIVIZ', 3, '비비지'), w('TREASURE', 3, '트레저'),
  w('THE BOYZ', 3, '더보이즈'), w('OH MY GIRL', 3, '오마이걸'), w('WJSN', 3, '우주소녀'), w('MONSTA X', 3, '몬스타엑스'),
  w('ASTRO', 3, '아스트로'), w('INFINITE', 3, '인피니트'), w('HIGHLIGHT', 3, '하이라이트'), w('BOL4', 3, '볼빨간사춘기'),
  w('Jannabi', 3, '잔나비'), w('10CM', 3, '십센치'), w('Zico', 3, '지코'), w('BIBI', 3, '비비'),
];

const KPOP_SONGS_EN: WordItem[] = [
  // Easy (20)
  w('Gangnam Style', 1, '강남스타일'), w('APT.', 1, '아파트(로제)'), w('Dynamite', 1, '다이너마이트'), w('Butter', 1, '버터'),
  w('LOVE DIVE', 1, '러브 다이브'), w('I AM', 1, '아이엠(아이브)'), w('Hype Boy', 1, '하입보이'), w('Super Shy', 1, '슈퍼 샤이'),
  w('Supernova', 1, '슈퍼노바'), w('Magnetic', 1, '마그네틱'), w('Plot Twist', 1, '첫 만남은 계획대로 되지 않아'), w('Queencard', 1, '퀸카'),
  w('FIRE', 1, '불타오르네'), w('Boy With Luv', 1, '작은 것들을 위한 시'), w('DDU-DU DDU-DU', 1, '뚜두뚜두'), w('CHEER UP', 1, '치어 업'),
  w('Gee', 1, '지(소녀시대)'), w('Tell Me', 1, '텔미'), w('Sunset Glow', 1, '붉은 노을'), w('Good Day', 1, '좋은 날'),
  // Normal (20)
  w('Attention', 2, '어텐션'), w('Ditto', 2, '디토'), w('ETA', 2, '이티에이'), w('After LIKE', 2, '애프터 라이크'),
  w('HEYA', 2, '해야'), w('Next Level', 2, '넥스트 레벨'), w('Spicy', 2, '스파이시'), w('Armageddon', 2, '아마겟돈'),
  w('Whiplash', 2, '위플래쉬(에스파)'), w('ANTIFRAGILE', 2, '안티프래자일'), w('VERY NICE', 2, '아주 NICE'), w('Super', 2, '손오공(세븐틴)'),
  w('TOMBOY', 2, '톰보이'), w('Fate', 2, '나는 아픈 건 딱 질색이니까'), w('Bam Yang Gang', 2, '밤양갱'), w('T.B.H', 2, '고민중독'),
  w('Time of Our Life', 2, '한 페이지가 될 수 있게'), w('You Were Beautiful', 2, '예뻤어'), w('Through the Night', 2, '밤편지'), w('Genie', 2, '소원을 말해봐'),
  // Hard (20)
  w('Kill This Love', 3, '킬 디스 러브'), w('How You Like That', 3, '하우 유 라이크 댓'), w('Pink Venom', 3, '핑크 베놈'), w('Spring Day', 3, '봄날'),
  w('Blood Sweat & Tears', 3, '피 땀 눈물'), w('Growl', 3, '으르렁'), w('Ring Ding Dong', 3, '링딩동'), w('Lies', 3, '거짓말(빅뱅)'),
  w('BANG BANG BANG', 3, '뱅뱅뱅'), w('FANTASTIC BABY', 3, '판타스틱 베이비'), w('I Am the Best', 3, '내가 제일 잘 나가'), w('Red Flavor', 3, '빨간 맛'),
  w('Psycho', 3, '싸이코'), w('DALLA DALLA', 3, '달라달라'), w('God’s Menu', 3, '신메뉴'), w('Get A Guitar', 3, '겟 어 기타'),
  w('LOVE SCENARIO', 3, '사랑을 했다'), w('Traffic Light', 3, '신호등'), w('Any Song', 3, '아무노래'), w('Eve, Psyche & the Bluebeard’s Wife', 3, '이브 프시케 그리고 푸른 수염의 아내'),
];

const KPOP_MEMBERS_EN: WordItem[] = [
  // Easy (18)
  w('Jang Wonyoung', 1, '장원영'), w('An Yujin', 1, '안유진'), w('Jungkook', 1, '정국'), w('V', 1, '뷔'),
  w('Jimin', 1, '지민'), w('Jin', 1, '진'), w('RM', 1, '알엠'), w('SUGA', 1, '슈가'),
  w('j-hope', 1, '제이홉'), w('Jennie', 1, '제니'), w('Rosé', 1, '로제'), w('Jisoo', 1, '지수'),
  w('Lisa', 1, '리사'), w('Karina', 1, '카리나'), w('Winter', 1, '윈터'), w('G-Dragon', 1, '지드래곤'),
  w('Taeyeon', 1, '태연'), w('Cha Eun-woo', 1, '차은우'),
  // Normal (18)
  w('Minji', 2, '민지(뉴진스)'), w('Hanni', 2, '하니(뉴진스)'), w('Danielle', 2, '다니엘'), w('Haerin', 2, '해린'),
  w('Hyein', 2, '혜인'), w('Ningning', 2, '닝닝'), w('Giselle', 2, '지젤'), w('Sakura', 2, '사쿠라'),
  w('Kim Chaewon', 2, '김채원'), w('Kazuha', 2, '카즈하'), w('Nayeon', 2, '나연'), w('Sana', 2, '사나'),
  w('Momo', 2, '모모'), w('Tzuyu', 2, '쯔위'), w('Mingyu', 2, '민규'), w('Hoshi', 2, '호시'),
  w('Seungkwan', 2, '승관'), w('Taeyang', 2, '태양'),
  // Hard (18)
  w('Felix', 3, '필릭스'), w('Hyunjin', 3, '현진'), w('Wonbin (RIIZE)', 3, '원빈(라이즈)'), w('Sohee (RIIZE)', 3, '소희(라이즈)'),
  w('Sung Hanbin', 3, '성한빈'), w('Zhang Hao', 3, '장하오'), w('Rei', 3, '레이(아이브)'), w('Liz', 3, '리즈(아이브)'),
  w('Gaeul', 3, '가을(아이브)'), w('Leeseo', 3, '이서(아이브)'), w('Miyeon', 3, '미연'), w('Jeon Soyeon', 3, '전소연'),
  w('Yuqi', 3, '우기'), w('Yeji', 3, '예지'), w('Ryujin', 3, '류진'), w('Yuna', 3, '유나'),
  w('Seulgi', 3, '슬기'), w('Irene', 3, '아이린'),
];

export function buildDisneyDeck(
  audience: AudienceMode,
  language: LanguageMode,
): CategoryDeck {
  const prefix = `${audience}-${language}-disney`;
  const chars =
    language === 'ko'
      ? DISNEY_CHARS_KO
      : language === 'es'
        ? DISNEY_CHARS_ES
        : DISNEY_CHARS_EN;
  const movies =
    language === 'ko'
      ? DISNEY_MOVIES_KO
      : language === 'es'
        ? DISNEY_MOVIES_ES
        : DISNEY_MOVIES_EN;
  const songs =
    language === 'ko'
      ? DISNEY_SONGS_KO
      : language === 'es'
        ? DISNEY_SONGS_ES
        : DISNEY_SONGS_EN;

  const subDecks: CategoryDeck[] = [
    {
      id: `${prefix}-characters`,
      audience,
      language,
      title:
        language === 'ko'
          ? '디즈니 캐릭터'
          : language === 'es'
            ? 'Personajes Disney'
            : 'Disney Characters',
      subtitle:
        language === 'ko'
          ? '엘사·미키·우디·심바·스티치 등 주인공만!'
          : language === 'es'
            ? 'Elsa, Mickey, Woody, Simba y amigos'
            : 'Elsa, Mickey, Woody, Simba & friends',
      emoji: '🧸',
      gradient: ['#3B82F6', '#6366F1'],
      accentColor: '#3B82F6',
      words: chars,
    },
    {
      id: `${prefix}-movies`,
      audience,
      language,
      title:
        language === 'ko'
          ? '디즈니·픽사 영화 제목'
          : language === 'es'
            ? 'Películas Disney y Pixar'
            : 'Disney & Pixar Movies',
      subtitle:
        language === 'ko'
          ? '겨울왕국·토이스토리·주토피아 등 작품명만!'
          : language === 'es'
            ? 'Frozen, Toy Story, Coco, Zootopia y más'
            : 'Frozen, Toy Story, Coco, Zootopia & more',
      emoji: '🎬',
      gradient: ['#8B5CF6', '#EC4899'],
      accentColor: '#8B5CF6',
      words: movies,
    },
    {
      id: `${prefix}-songs`,
      audience,
      language,
      title:
        language === 'ko'
          ? '디즈니 노래 (OST)'
          : language === 'es'
            ? 'Canciones Disney (OST)'
            : 'Disney Songs (OST)',
      subtitle:
        language === 'ko'
          ? '허밍·노래로 힌트 주기 딱 좋은 명곡!'
          : language === 'es'
            ? '¡Tararea o canta para dar pistas!'
            : 'Hum or sing the melody as clues!',
      emoji: '🎶',
      gradient: ['#0EA5E9', '#14B8A6'],
      accentColor: '#0EA5E9',
      words: songs,
    },
  ];

  return {
    id: prefix,
    audience,
    language,
    title:
      language === 'ko'
        ? '디즈니·픽사'
        : language === 'es'
          ? 'Disney y Pixar'
          : 'Disney & Pixar',
    subtitle:
      language === 'ko'
        ? '캐릭터 · 영화 제목 · 노래(OST) 세부 선택'
        : language === 'es'
          ? 'Elige Personajes, Películas o Canciones'
          : 'Pick Characters, Movies, or Songs',
    emoji: '🏰',
    gradient: ['#3B82F6', '#9333EA'],
    accentColor: '#4F46E5',
    words: mergeUniqueWords(subDecks),
    subDecks,
  };
}

export function buildKpopDeck(
  audience: AudienceMode,
  language: LanguageMode,
): CategoryDeck {
  const prefix = `${audience}-${language}-kpop`;
  const groups = language === 'ko' ? KPOP_GROUPS_KO : KPOP_GROUPS_EN;
  const songs = language === 'ko' ? KPOP_SONGS_KO : KPOP_SONGS_EN;
  const members = language === 'ko' ? KPOP_MEMBERS_KO : KPOP_MEMBERS_EN;

  const subDecks: CategoryDeck[] = [
    {
      id: `${prefix}-groups`,
      audience,
      language,
      title:
        language === 'ko'
          ? 'K-POP 그룹·가수'
          : language === 'es'
            ? 'Grupos y Solistas K-POP'
            : 'K-POP Groups & Artists',
      subtitle:
        language === 'ko'
          ? 'BTS·블랙핑크·아이브·뉴진스·아이유 등 팀명만!'
          : language === 'es'
            ? 'BTS, BLACKPINK, IVE, NewJeans, IU y más'
            : 'BTS, BLACKPINK, IVE, NewJeans, IU & more',
      emoji: '🎤',
      gradient: ['#EC4899', '#8B5CF6'],
      accentColor: '#DB2777',
      words: groups,
    },
    {
      id: `${prefix}-songs`,
      audience,
      language,
      title:
        language === 'ko'
          ? 'K-POP 노래 제목'
          : language === 'es'
            ? 'Canciones K-POP'
            : 'K-POP Song Titles',
      subtitle:
        language === 'ko'
          ? '춤추고 흥얼거리며 맞추는 메가 히트곡!'
          : language === 'es'
            ? '¡Canta o baila los grandes éxitos!'
            : 'Hum or dance the mega-hit tracks!',
      emoji: '🎶',
      gradient: ['#F97316', '#EC4899'],
      accentColor: '#EA580C',
      words: songs,
    },
    {
      id: `${prefix}-members`,
      audience,
      language,
      title:
        language === 'ko'
          ? 'K-POP 멤버 이름'
          : language === 'es'
            ? 'Miembros de K-POP'
            : 'K-POP Idol Members',
      subtitle:
        language === 'ko'
          ? '장원영·정국·제니·카리나 등 개인 이름만!'
          : language === 'es'
            ? 'Wonyoung, Jungkook, Jennie, Karina y más'
            : 'Wonyoung, Jungkook, Jennie, Karina & more',
      emoji: '🌟',
      gradient: ['#6366F1', '#EC4899'],
      accentColor: '#6366F1',
      words: members,
    },
  ];

  return {
    id: prefix,
    audience,
    language,
    title:
      language === 'ko'
        ? audience === 'kids'
          ? 'K-POP 스타'
          : 'K-POP'
        : language === 'es'
          ? audience === 'kids'
            ? 'Estrellas K-POP'
            : 'K-POP'
          : audience === 'kids'
            ? 'K-POP Stars'
            : 'K-POP',
    subtitle:
      language === 'ko'
        ? '그룹·가수 · 노래 제목 · 멤버 이름 세부 선택'
        : language === 'es'
          ? 'Elige Grupos, Canciones o Miembros'
          : 'Pick Groups, Song Titles, or Members',
    emoji: audience === 'kids' ? '🎵' : '🎧',
    gradient: ['#EC4899', '#8B5CF6'],
    accentColor: '#DB2777',
    words: mergeUniqueWords(subDecks),
    subDecks,
  };
}
