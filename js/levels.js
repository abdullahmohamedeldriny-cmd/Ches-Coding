const chessCodingLevels = [
    {
        id: 1,
        title: "Level 1: Set Variables",
        description: "Move the pawn to e4 by creating a variable: let pawn = 'e4';",
        startPos: "e2",
        targetPos: "e4",
        piece: "♙",
        type: "variable"
    },
    {
        id: 2,
        title: "Level 2: Conditions (If/Else)",
        description: "Move the rook to a8 if the path is clear: if(pathClear) { rook = 'a8'; }",
        startPos: "a1",
        targetPos: "a8",
        piece: "♖",
        type: "condition"
    },
    {
        id: 3,
        title: "Level 3: Functions",
        description: "Invoke the function to teleport the knight to f3: moveKnight('f3');",
        startPos: "g1",
        targetPos: "f3",
        piece: "♘",
        type: "function"
    },
    {
        id: 4,
        title: "Level 4: Arrays & Indexing",
        description: "Move the bishop to the last element in the safe squares array ['c4', 'd5', 'e6']: bishop = squares[2];",
        startPos: "c1",
        targetPos: "e6",
        piece: "♗",
        type: "array"
    },
    {
        id: 5,
        title: "Level 5: Loops (For Loop)",
        description: "Advance the pawn 3 squares forward using a loop until it reaches d5.",
        startPos: "d2",
        targetPos: "d5",
        piece: "♙",
        type: "loop"
    },
    {
        id: 6,
        title: "Level 6: Objects & Properties",
        description: "Access the target position from the queen's move object: queen = move.targetPos; (Target: h5)",
        startPos: "d1",
        targetPos: "h5",
        piece: "♕",
        type: "object"
    },
    {
        id: 7,
        title: "Level 7: Arrow Functions",
        description: "Use an ES6 arrow function to trigger the king's castle move to g1.",
        startPos: "e1",
        targetPos: "g1",
        piece: "♔",
        type: "arrow-function"
    },
    {
        id: 8,
        title: "Level 8: Scope & Closures",
        description: "Access the inner variable to sneak the knight past enemy pawns into b6.",
        startPos: "c4",
        targetPos: "b6",
        piece: "♘",
        type: "closure"
    },
    {
        id: 9,
        title: "Level 9: DOM Manipulation",
        description: "Simulate a click event in code to launch the rook down the open file to h8.",
        startPos: "h1",
        targetPos: "h8",
        piece: "♖",
        type: "dom"
    },
    {
        id: 10,
        title: "Level 10: Promises & Async/Await",
        description: "Wait for the asynchronous calculation to finish, then advance the queen to her final winning square a8!",
        startPos: "a4",
        targetPos: "a8",
        piece: "♕",
        type: "async"
    }
];