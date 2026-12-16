THE RESONANCE OF QUESTIONS — JIYU LEE
Original artwork-based 2D world edition

FILES
- index.html                    Website structure and interaction hotspots
- style.css                     Typography, glass archive, transitions, responsive layout
- script.js                     2D camera, movement, station navigation, letter flight, audio, echo link
- world-illustration.webp       User-supplied opening illustration, with only animated-object regions cleaned
- ferris-wheel-original.png     Transparent Ferris wheel cutout extracted from the supplied illustration
- white-bird-original.png       Original white bird and envelope cutout extracted from the supplied illustration
- walker-01.png ... walker-07.png  Seven character cutouts extracted from the supplied illustration
- theme.mp3                     “가장 눈부신 파도” — Jiyu Lee

RUN LOCALLY
1. Unzip this folder.
2. Open the folder in VS Code.
3. Run index.html with Live Server.
4. Keep the folder structure intact; the image and audio files are loaded by relative path.

DEPLOY TO VERCEL
- Upload all files in this folder to the repository root.
- Framework Preset: Other
- Root Directory: ./
- Build Command: empty
- Output Directory: empty

INTERACTION
- The first screen uses the supplied image as its complete composition. Transparent hotspots are aligned to the printed ENTER WORLD, top navigation, music controls, and note card.
- The Ferris wheel, seven people, and white bird are not newly illustrated. Their image pixels are extracted from the supplied artwork and animated as 2D sprites over the matching cleaned areas.
- Drag or scroll to move the camera through the illustrated world. Use the glowing station markers or bottom dock to open each archive.
- The white bird carries its original envelope. Selecting the note card starts the full-screen flight sequence and opens the seven-page A NOTE ON THE WILL TO SHINE archive.
- In THE ECHO, a submitted question generates a visual/audio response. The follow-up link opens https://question-resonance.vercel.app/.
- The theme player uses theme.mp3. Audio starts only after a user gesture, as required by browsers.

CONFIGURATION
The original interaction website URL is already set in script.js:
CONFIG.ORIGINAL_URL = 'https://question-resonance.vercel.app/'

No framework install or build step is required.


[실제 버튼 조작 안내]
메인 일러스트에 인쇄된 ENTER WORLD, ABOUT, PHILOSOPHY, JOURNEY, GALLERY, MUSIC, 작가의 메모, 레코드의 이전/재생/다음, 진행 바, PLAYLIST, SCROLL TO EXPLORE 영역은 투명한 실제 HTML 버튼으로 연결되어 있습니다. 버튼 위에 마우스를 올리거나 키보드 Tab으로 이동하면 포커스 표시가 나타납니다.
- ENTER WORLD / SCROLL TO EXPLORE: 월드 입장 연출
- ABOUT / PHILOSOPHY / JOURNEY / GALLERY: 입장 후 해당 기록을 엽니다.
- MUSIC: 입장 후 플레이어를 열고 테마곡을 재생합니다.
- 레코드 버튼: 이전 곡 / 재생·일시정지 / 다음 곡
- 재생 막대: 오디오 진행 위치 이동
- PLAYLIST: 재생목록 열기/닫기
- 작가의 메모: 원본 그림 속 흰 새가 날아와 편지를 전달합니다.


[2026-12-16 MUSIC ROOM / WORLD ENTRY UPDATE]
- ENTER WORLD now zooms into the gate Ferris wheel, crosses a light portal, and swaps to world-background.webp.
- The clean world background is separate from the title illustration; original extracted Ferris wheel, visitor sprites and white dove animate on it.
- PLAYLIST opens independently without waiting for ENTER WORLD.
- Built-in playlist: the original theme song plus four original generative ambient compositions.
- Previous / play-pause / next / progress seeking / track selection are active. YouTube links can also be added.
- In-world top bar includes a PLAYLIST button.


[WORLD ENTRY + PLAYLIST UPDATE]
- ENTER WORLD zooms into the illustrated Ferris wheel, flashes through a portal, and reveals a separate world background.
- The entered world uses world-background.webp (without poster text or controls). It animates the original extracted Ferris wheel, seven original visitor sprites, and the original white dove.
- PLAYLIST opens independently on the title screen or from the in-world PLAYLIST control.
- Built-in list: the supplied “가장 눈부신 파도” theme MP3 plus four original Web Audio ambient compositions.
- Track selection, previous/next, play/pause, and seeking are wired. YouTube links can be pasted into the playlist to add them.


이번 수정 사항
- 브라우저의 휠 스크롤이 배경 이미지를 이동시키지 않도록 고정 게임 뷰포트로 변경했습니다. 월드 이동은 마우스 드래그와 방향키로만 합니다.
- 대관람차 아래에 좌우 A자형 지지대, 교차 보강재, 기초 교각, 크리스털 연결 다리를 추가했습니다.
- 입장 후에도 왼쪽 아래에 미니 음악 플레이어가 계속 표시됩니다. 이전/재생/다음/진행 위치/PLAYLIST 기능을 제공합니다.
- PLAYLIST 버튼을 누르면 전체 음악 목록이 열립니다.


[월드 고정 및 관람차 구조 보강]
- 브라우저 페이지 스크롤이 월드 배경을 밀지 않도록 고정 뷰포트로 처리했습니다.
- 월드 이동은 캔버스 드래그와 방향키로만 가능합니다.
- 관람차 좌우의 크리스털 버트레스, 하부 지지대, 아치형 연결 다리를 추가했습니다.
- 입장 후에도 하단 미니 음악 플레이어가 표시되며 재생 상태와 곡 정보가 동기화됩니다.


최근 수정 사항 (FULL-BLEED / ENTER WORLD)
- 배경은 화면 전체를 cover로 채우고, 카메라가 월드 밖으로 나가지 않도록 현재 화면 크기와 줌에 맞춰 제한합니다.
- 브라우저 스크롤로 그림이 밀리지 않도록 고정 뷰포트로 유지합니다.
- 오프닝의 ENTER WORLD를 확대된 실제 HTML 버튼으로 구현했습니다.
