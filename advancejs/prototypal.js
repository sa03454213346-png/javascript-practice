function bio(name){
    this.name=name
}
bio.prototype.print=function() {
    console.log(`my name is ${this.name}`)
}

let sajjad=new bio("sajjad ali")
sajjad.print()