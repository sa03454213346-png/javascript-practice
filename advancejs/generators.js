function* count(){
    yield 1
    yield 2
    yield 3
}
const get=count()
console.log(get.next())
console.log(get.next())
console.log(get.next())
console.log(get.next())