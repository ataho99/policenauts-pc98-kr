<div align="center">

# 폴리스너츠 한글판

**PC-98 「폴리스너츠」(코나미, 1994)를 한글로 즐기는 패치.**
대사와 메뉴는 물론, 음성에도 자막이 나옵니다.

![version](https://img.shields.io/github/v/release/ataho99/policenauts-pc98-kr?label=version&color=f0a81e)
![platform](https://img.shields.io/badge/platform-PC--98-0078d4)

한국어 · [English](README.en.md)

![음성 자막](docs/img/0.9.0_음성자막_전언듣기.png)

**[▶ 브라우저에서 한글판 만들기](https://ataho99.github.io/policenauts-pc98-kr/)**

**[💖 후원](https://litt.ly/smash99)** · **[☕ Ko-fi](https://ko-fi.com/smash99)** — 도구 개발을 돕습니다. 게임 파일은 배포하지 않습니다.

</div>

---

## 무엇이 한글인가

- **대사 전체**: 15,000문장이 넘는 대사와 이름표, 메뉴와 선택지
- **음성 자막**: 글 없이 목소리만 나오던 장면에도 말에 맞춰 자막이 뜹니다(4,637줄)
- **그림 속 글자**: 오프닝 크레딧, 신문 제목, 문서

| | |
|---|---|
| ![오프닝 크레딧](docs/img/0.9.0_오프닝크레딧.png) | ![첫 독백](docs/img/0.9.0_첫독백.png) |
| ![신문](docs/img/0.9.0_신문.png) | ![메뉴](docs/img/0.9.0_메뉴.png) |

## 만드는 법

**하드와 CD는 한 짝입니다. 여기서 만든 두 파일을 꼭 함께 쓰세요.**

1. [만들기 페이지](https://ataho99.github.io/policenauts-pc98-kr/)를 PC의 크롬이나 엣지로 엽니다.
2. 원본 zip 두 개, `Policenauts [CD].zip`과 `Policenauts [HD] [for Neko Project II].zip`을 넣습니다. 풀어 둔 `.img`와 `.hdi`도 됩니다.
3. 「한글판 만들기」를 누르고, 다 되면 zip(676MB)을 받습니다.

파일은 브라우저 안에서만 읽고 어디로도 보내지 않습니다. 만든 횟수만 셉니다. 디스크 자리가 1.5GB쯤 필요합니다.

## 켜는 법

1. [큐하치 X](https://github.com/ataho99/kyuhachi-x/releases/latest) 0.8.2 이상을 준비합니다.
2. 받은 zip을 **풀어** 나온 폴더를 게임 폴더에 통째로 넣습니다. 윈도는 `games\`, 안드로이드는 내부 저장소의 `Kyuhachi/games`입니다.
3. **작품 선택**에서 폴리스너츠를 고릅니다. 안 보이면 **+ 작품 추가 > 목록 갱신**을 누르세요. 안드로이드는 처음 한 번 꼭 눌러야 합니다.

디스크를 따로 끼울 필요는 없습니다. 그 폴더에 원본 CD나 다른 하드 이미지를 함께 두지 말고, `game.ini`는 지우지 마세요. 새 판이 나오면 새 폴더로 넣어 주세요.

자막은 큐하치 X에서 맞췄습니다. 다른 에뮬레이터에서는 하드 이미지로 부팅하고 CD 이미지를 함께 넣으세요.

## 실행 조건

| | |
|---|---|
| 만들기 | PC의 크롬 · 엣지, 빈 자리 1.5GB |
| 실행 | 큐하치 X 0.8.2 이상 (윈도 · 안드로이드) |
| 화면 | 640×400, 16색 |
| 음성 | PC-9801-86 음원 |
| 조작 | 마우스 |
| 저장 | 하드 이미지 안에 저장 |

## 잘 안 될 때

- **「ＣＤが使用できません！」이 뜹니다**: CD가 들어 있지 않거나 파일 이름이 바뀐 것입니다.
- **검은 화면에 `A:\>`만 나옵니다**: 하드가 원본입니다. zip을 풀지 않고 넣어도 이렇게 됩니다. 만든 zip을 풀어서 넣어 주세요.
- **오프닝의 이름이 일본어로 나옵니다**: CD가 원본입니다. 만든 CD 이미지로 바꿔 주세요.
- **마우스가 안 움직입니다**: **작품 선택 > + 작품 추가 > 게임 폴더 지정**에서 게임이 든 폴더를 골라 주세요.
- **이상한 대사를 봤습니다**: [이슈](https://github.com/ataho99/policenauts-pc98-kr/issues)에 그 대사 한 줄만 적어 주세요.

## 파일 확인

| 파일 | 크기 | sha1 |
|---|---|---|
| 원본 CD `Policenauts.img` | 629,421,072 | `56c1c2f5d4fdbcb7e282da37842bb854e7d53a38` |
| 원본 하드 `Policenauts [for Neko Project II].hdi` | 20,955,136 | `d061ceec64e4d4b55cd89d16086aea8376dc7e52` |
| 한글판 CD `Policenauts.img` | 629,421,072 | `1271f3277cbe9cb91595cd08f7ead20f2b19ace0` |
| 한글판 하드 `Policenauts.hdi` | 20,955,136 | `4048d96b2a6fbd40bc2993217f1669190bd82afa` |

## 소스

`web/`에 만들기 페이지와 패처의 소스가 있습니다. 음성 자막을 그려 주는 소스와 싱크 표도 정리되는 대로 여기에 공개합니다.

## 글꼴과 권리

- 글꼴: 탕바 © 2025 Monad ABXY, 바탕 © 2024 The Batang and Gungsuh Project Authors. SIL Open Font License 1.1([전문](licenses/OFL.txt))
- 비공식 팬 번역입니다. 원작의 권리는 코나미에 있습니다.
