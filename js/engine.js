class ChessEngine {
    constructor(id) {
        this.b = document.getElementById(id);
        this.f = "abcdefgh";
        this.r = "87654321";
    }

    renderBoard(l, c) {
        this.b.innerHTML = "";
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                let n = this.f[x] + this.r[y];
                let s = document.createElement("div");
                
                s.className = `square ${(x + y) & 1 ? "dark" : "light"} ${n == l.targetPos ? "target-square" : ""}`;
                s.style.position = 'relative';
                s.style.display = 'flex';
                s.style.alignItems = 'center';
                s.style.justifyContent = 'center';
                s.dataset.name = n;

                let isLight = !((x + y) & 1);
                let labelColor = isLight ? '#769656' : '#eeeed2';

                if (x === 0) {
                    let rankLabel = document.createElement('span');
                    rankLabel.textContent = this.r[y];
                    rankLabel.style.position = 'absolute';
                    rankLabel.style.top = '2px';
                    rankLabel.style.left = '5px';
                    rankLabel.style.fontSize = '0.75rem';
                    rankLabel.style.fontWeight = 'bold';
                    rankLabel.style.color = labelColor;
                    rankLabel.style.pointerEvents = 'none';
                    s.appendChild(rankLabel);
                }

                if (y === 7) {
                    let fileLabel = document.createElement('span');
                    fileLabel.textContent = this.f[x];
                    fileLabel.style.position = 'absolute';
                    fileLabel.style.bottom = '2px';
                    fileLabel.style.right = '5px';
                    fileLabel.style.fontSize = '0.75rem';
                    fileLabel.style.fontWeight = 'bold';
                    fileLabel.style.color = labelColor;
                    fileLabel.style.pointerEvents = 'none';
                    s.appendChild(fileLabel);
                }

                if (n == l.startPos) {
                    let pieceSpan = document.createElement('span');
                    pieceSpan.textContent = l.piece;
                    pieceSpan.style.position = 'relative';
                    pieceSpan.style.zIndex = '2';
                    s.appendChild(pieceSpan);
                }

                s.onclick = _ => c(n);
                this.b.append(s);
            }
        }
    }

    movePiece(f, t, p) {
        let fromSquare = this.b.querySelector(`[data-name="${f}"]`);
        if (fromSquare) {
            let pieceNode = Array.from(fromSquare.childNodes).find(node => node.nodeType === Node.ELEMENT_NODE && !node.style.top && !node.style.bottom);
            if (pieceNode) pieceNode.remove();
            else if (fromSquare.innerText === p) fromSquare.innerText = "";
        }
        
        let s = this.b.querySelector(`[data-name="${t}"]`);
        if (s) {
            let pieceSpan = document.createElement('span');
            pieceSpan.textContent = p;
            pieceSpan.style.position = 'relative';
            pieceSpan.style.zIndex = '2';
            s.appendChild(pieceSpan);
            s.classList.add("highlighted");
        }
    }
}