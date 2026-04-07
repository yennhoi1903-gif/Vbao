const envelope = document.querySelector('.envelope-wrapper');
const heart = document.querySelector('.heart');
const textContainer = document.getElementById('text');
const photoBackground = document.getElementById('photo-background');
const giftButton = document.getElementById('gift-button');

const letterText = `<strong>Dear Bảo Bin,</strong>
<p style="text-indent: 15px; margin-top: 10px;">
    Chúc Bin  6/4 tràn đầy năng lượng nhé!
</p>
<p style="text-indent: 15px; margin-top: 10px;">
    Mong Bin mãi là "vitamin cười", đi đến đâu rộn ràng đến đó. 
</p>
<p style="text-indent: 15px; margin-top: 10px;">
    Mong là Bin sẽ ngày càng đẹp trai, học giỏi và hạnh phúc bên người mình thương 🐭 nhé!!!
</p>
<p class="love" style="text-align: center; font-weight: bold; margin-block: 15px;">Love Youu</p>`;

let typingStarted = false;
let waveInterval = null;

function spawnWave() {
    const oldPhotos = document.querySelectorAll('.random-photo');
    oldPhotos.forEach(p => {
        p.classList.remove('show');
        setTimeout(() => p.remove(), 1200);
    });

    const isMobile = window.innerWidth <= 600;
    const rows = isMobile ? 4 : 3;
    const cols = isMobile ? 3 : 4;
    const totalPhotos = 12;

    let positions = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            positions.push({ row: r, col: c });
        }
    }
    positions.sort(() => Math.random() - 0.5);

    for (let i = 0; i < totalPhotos; i++) {
        const img = document.createElement('img');
        img.src = `./style/img/Anh (${(i % 12) + 1}).jpg`;
        img.classList.add('random-photo');

        const pos = positions[i];
        const cellWidth = 100 / cols;
        const cellHeight = 100 / rows;

        const jitterX = (Math.random() - 0.5) * (cellWidth * 0.6);
        const jitterY = (Math.random() - 0.5) * (cellHeight * 0.6);

        const left = (pos.col * cellWidth) + (cellWidth / 2) + jitterX;
        const top = (pos.row * cellHeight) + (cellHeight / 2) + jitterY;

        const rotation = (Math.random() - 0.5) * 30;

        img.style.left = `${left}%`;
        img.style.top = `${top}%`;
        img.style.setProperty('--rotation', `${rotation}deg`);
        img.style.transitionDelay = `${Math.random() * 1}s`;

        photoBackground.appendChild(img);

        setTimeout(() => {
            img.classList.add('show');
        }, 100);
    }
}

// Chỉ lắng nghe sự kiện click trên heart
heart.addEventListener('click', () => {
    envelope.classList.toggle('flap');
    envelope.classList.toggle('open');

    if (envelope.classList.contains('open')) {
        const music = document.getElementById('bg-music');
        if (music) {
            music.play().catch(e => console.log("Audio play failed:", e));
        }
        spawnWave();
        waveInterval = setInterval(spawnWave, 7000);

        if (!typingStarted) {
            typingStarted = true;
            setTimeout(() => {
                startTyping();
            }, 2000);
        }
    } else {
        clearInterval(waveInterval);
        const existingPhotos = document.querySelectorAll('.random-photo');
        existingPhotos.forEach(p => {
            p.classList.remove('show');
            setTimeout(() => p.remove(), 1200);
        });
    }
});

function startTyping() {
    let i = 0;
    textContainer.innerHTML = '';

    function type() {
        if (i < letterText.length) {
            if (letterText.charAt(i) === '<') {
                let tagEnd = letterText.indexOf('>', i);
                if (tagEnd !== -1) {
                    textContainer.innerHTML += letterText.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                }
            } else {
                textContainer.innerHTML += letterText.charAt(i);
                i++;
            }

            const letter = document.querySelector('.letter');
            letter.scrollTop = letter.scrollHeight;

            setTimeout(type, 30);
        } else {
            document.body.classList.add('typing-done');
            setTimeout(() => {
                giftButton.classList.add('show');
                const letter = document.querySelector('.letter');
                letter.scrollTop = letter.scrollHeight;
            }, 500);
        }
    }

    type();
}

giftButton.addEventListener('click', () => {
    if (typeof window.initUniverse === 'function') {
        window.initUniverse();
    }
});

