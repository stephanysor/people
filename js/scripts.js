import{ people } from "../data/people.js"
console.log(people)

// tag the html elements
const myNavigation = document.querySelector('nav')
const myParent = document.querySelector('#cards')


// create all people button 
const allButton = document.createElement('button')
allButton.textContent = "All characters"
allButton.addEventListener('click', () => createCards(people))

//female button with filter
const femaleButton = document.createElement('button')
femaleButton.textContent = "Female characters"
femaleButton.addEventListener('click', () => {
    const arrayFemale = people.filter(person => person.gender === "female")
    createCards(arrayFemale)
})
//male button filter
const maleButton = document.createElement('button')
maleButton.textContent = "Male characters"
maleButton.addEventListener('click', () => {
    const arrayMale = people.filter(person => person.gender === "male")
    createCards(arrayMale)
})
//other button filter
const otherButton = document.createElement('button')
otherButton.textContent = "Other characters"
otherButton.addEventListener('click', () => {
    const arrayOther = people.filter(person => person.gender !== "male" && person.gender !== "female")
    createCards(arrayOther)
})

// add buttons to page 
myNavigation.appendChild(allButton)
myNavigation.appendChild(femaleButton)
myNavigation.appendChild(maleButton)
myNavigation.appendChild(otherButton)







// loop through all the people and create a card for each one
function createCards(x){
    myParent.textContent = "" //clear the parent element before adding new cards
    x.forEach(person => {
        const myFigure = document.createElement('figure')

        const myImage = document.createElement('img')
        console.log(person.url)
        const explodedArray = person.url.split('/')
        console.log(explodedArray)

        const charNumber = explodedArray[5]
        myImage.src=`https://resources.dgmuvu.com/characters/${charNumber}.jpg`
        myImage.alt = person.name

        const myCaption = document.createElement('figcaption')
        myCaption.textContent = person.name
        //assign gender class
        console.log(person.gender)
        switch(person.gender){
            case "male":
                myFigure.className = "male"
                break
            case "female":
                myFigure.className = "female"
                break
            default:
                myFigure.className = "other"
        }//end of switch                      





        //assemble the parts
        myFigure.appendChild(myImage)
        myFigure.appendChild(myCaption)

        //attach to html page
        myParent.appendChild(myFigure)

    }//end of fat arrow function
    )//end of loop
}//end of function

// call the function
createCards(people);