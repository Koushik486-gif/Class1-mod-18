var choice= prompt("Welcome to area calculator. \n please enter your choice. \n1.Area of rectangle.\n2 area of triangle.\n3 area of circle.\n4 area of parallelogram")

if (choice == '1'){
    var l = prompt('Enter the length')
    var b = prompt('Enter the breath')
    var result = Number(l)*Number(b)
    alert("The area is "+ result)
}
if (choice == '2'){
    var h = prompt('Enter the height')
    var b = prompt('Enter the base')
    var result = Number(h)*Number(b)/2
    alert("The area is "+ result)
}
if (choice == '3'){
    var r = prompt('Enter the radius')
    var result = 3.14*Number(r)*Number(r)
    alert("The area is "+ result)
}
if (choice == '4'){
    var h = prompt('Enter the height')
    var cb = prompt('Enter the corresponding base')
    var result = Number(h)*Number(cb)
    alert("The area is "+ result)
}