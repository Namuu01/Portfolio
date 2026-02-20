let students = [

    {name: "Namita",marks:89},
    {name: "Shravya", marks:99},
    {name: "das", marks:80},
    {name: "khushi", marks:85},
    {name: "leo",marks:28},
]

let name = students.map((s)=>s.name)
console.log(name)
let marks = students.map((s)=>s.marks)
console.log(marks)

let passed = students.filter((s)=>s.marks>=35)
console.log(passed)