document.addEventListener("DOMContentLoaded" , () => {
    let currentlevelindex = 0;
    let score = 0;
    let selectedSquare = null;

    const engine = new ChessEngine('board');

    const levelTitle = document.getElementById('level-title');
    const levelDesc = document.getElementById('level-desc');
    const currentPosPreview = document.getElementById('current-pos');
    const runBtn = document.getElementById('run-btn');
    const feedback = document.getElementById('feedback');
    const scoreval = document.getElementById('score-val') || document.getElementById('scoreval');
    const levelnum = document.getElementById('level-num');

    function loadLevel(index) {
        if (index >= chessCodingLevels.length) {
            showfeedback("Congratulations! You completed all levels!", "success");
            runBtn.disabled = true;
            return;
        }
        
        const level = chessCodingLevels[index];
        selectedSquare = level.startPos;
        
        levelTitle.textContent = level.title;
        levelDesc.textContent = level.description;
        currentPosPreview.textContent = level.startPos;
        levelnum.textContent = level.id;

        engine.renderBoard(level, (clickedSquare) => {
            selectedSquare = clickedSquare;
            currentPosPreview.textContent = clickedSquare;

            document.querySelectorAll('.square').forEach(sq => sq.classList.remove('highlighted'));
            const activeSquare = document.querySelector(`[data-name="${clickedSquare}"]`);
            if (activeSquare) activeSquare.classList.add('highlighted');
        });
    }

    function showfeedback(text, type) {
        feedback.textContent = text;
        feedback.className = `feedback-msg ${type}`;
    }

    runBtn.addEventListener('click', () => {
        const level = chessCodingLevels[currentlevelindex];

        if (selectedSquare === level.targetPos) {
            engine.movePiece(level.startPos, level.targetPos, level.piece);
            showfeedback("Correct code! Variable updated and piece moved successfully. (+10 points)", "success");

            score += 10;
            if (scoreval) scoreval.textContent = score;

            currentlevelindex++;
            setTimeout(() => loadLevel(currentlevelindex), 2000);
        } else {
            showfeedback(`Runtime Error: Square ${selectedSquare} does not meet the challenge objective. Try again!`, "error");
        }
    });

    loadLevel(currentlevelindex);
});