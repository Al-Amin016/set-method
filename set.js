// const set = new Set()
// set.add("banana")
// set.add('Apple')
// set.add('Apple')
// set.add('Orange')
// set.add('Orange')
// console.log(set.size);

const alamain = {userName: "Al-Amin Islam", age: 21, occupation: "Web-Developer",
    education:{
        psc: 'GPA 5.',
        jsc: 'GPA 3.20.',
        hsc: 'GPA 4.'
    }
}
const rifat = {userName: "Rifat Islam", age: 29, occupation: "Graph Designer",
    education:{
        psc: 'GPA 4.',
        jsc: 'GPA 3.10.',
        hsc: 'GPA 3.'
    }
}
const mamun = {userName: "Al Mamun Islam", age: 24, occupation: "Figma Designer",
    education:{
        psc: 'GPA 3.',
        jsc: 'GPA 3.00.',
        hsc: 'GPA 2.'
    }
}
const ashikh = {userName: "Ashikh Islam", age: 19, occupation: "Data entry",
    education:{
        psc: 'GPA 4.50.',
        jsc: 'GPA 3.60.',
        hsc: 'GPA 3.5.'
    }
}

const set = new Set();
set.add(alamain)
set.add(rifat)
set.add(mamun)
set.add(ashikh)

set.forEach((value)=> console.log(value.education.hsc))
