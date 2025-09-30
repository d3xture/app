// //task 1
// // async function hello() {
// //     console.log("Hello")
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 2000);
// //     });
// //     console.log("GoodBye!")
// // }

// // hello()

// // task 2 
// // async function countdown() {
// //     console.log("3");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000)
// //     })
// //     console.log("2");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000)
// //     })
// //     console.log("1");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000)
// //     })
// //     console.log("GO!");
// // }

// // countdown();


// //Task 3
// // async function loading() {
// //     console.log("Loading.");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000);
// //     });
// //     console.log("Loading..");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000);
// //     });
// //     console.log("Loading...");
// //     // YOUR CODE HERE - wait 1 second
// //     await new Promise(resolve => {
// //         setTimeout(resolve, 1000);
// //     });
// //     console.log("Done!");
// // }

// // loading();


// // task 4
// // async function broken() {
// //     console.log("Start");
// //     await new Promise(resolve => setTimeout(resolve, 1000));
// //     console.log("End");
// // }

// // broken();

// //task 5
// async function morning() {
//     console.log("Wake up");
//     // Wait 2 seconds
//     await new Promise(resolve => {
//         setTimeout(resolve, 2000);
//     });
//     console.log("Brush teeth");
//     // Wait 1 second
//     await new Promise(resolve => {
//         setTimeout(resolve, 1000);
//     });
//     console.log("Eat breakfast");
// }

// // Don't forget to call it!
// morning()

// async function downloadFile() {
//     try {
//         const data = await new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 if(Math.random() > 0.2){
//                     resolve("Data has been download")
//                 }
                 
//                 else {
//                     reject("Failed to retrive data.")
//                 }
                
//             }, 2000)
//         })
//          console.log("Success", data)
//     } catch (error) {
//         console.log("Error", error)
//     }
// }

// downloadFile()
//task 1
// async function makeCoffee(type) {
//     try {
//         console.log(`Starting to make ${type}...`);
        
//         const coffee = await new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 // YOUR CODE HERE
//                 // 90% chance of success
//                 if(Math.random() > 0.1){
//                     // If success: resolve with "☕ Your [type] is ready!"
//                     resolve(`☕ Your ${type} is ready!`)
//                 } else{
//                     // If fail: reject with "❌ Machine broken!"
//                     reject('❌ Machine broken!')
//                 }
//             }, 3000);
//         });
        
//         console.log(coffee);
//     } catch (error) {
//         console.log(error);
//         console.log("Please try the machine next door!");
//     }
// }

// // Test it:
// makeCoffee("latte");
// makeCoffee("espresso");

//task 2 - loading bar simulator

// async function loadingBar() {
//     console.log("Downloading file...");
//     console.log("[          ] 0%");
    
//     await new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("[██        ] 20%");
//             resolve();  // Tell Promise we're done!
//         }, 1000);
//     });
  
//     await new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("[████      ] 40%");
//             resolve();
//         }, 1000);
//     });
 
//     await new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("[██████    ] 60%");
//             resolve();
//         }, 1000);
//     });
    
//     await new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("[████████  ] 80%");
//             resolve();
//         }, 1000);
//     });

//     await new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("[██████████] 100%");
//             resolve();
//         }, 2000);
//     });
// }

// loadingBar();


// task 3 - dice roll

// async function rollDice() {
//     console.log("Rolling dice...");
    
//     // YOUR CODE HERE:
//     // Use try/catch
//     try {
//         const result = await new Promise((resolve, reject) => {
//             // Wait 1 second (for suspense!)
//             setTimeout(() => {
//                 // Generate random number 1-6
//                 const randomNumber = Math.floor(Math.random() * 6) + 1;

//                 if (randomNumber === 6){
//                     // If 6: resolve with "🎉 You win! Rolled a 6!"
//                     resolve("🎉 You win! Rolled a 6!")
//                     // If 1: reject with "💀 You lose! Rolled a 1!"
//                 } else if(randomNumber === 1){
//                     reject("💀 You lose! Rolled a 1!")
//                 } else {
//                     // Otherwise: resolve with "You rolled a [number]"
//                     console.log(`You rolled a ${randomNumber}`)
//                 }
//             }, 1000);
                
//         })
//         console.log(result)
//     } catch (error) {
//        console.log(error)
//     }
// }

// rollDice();

// async function getWeather() {
//     try {
//         // Fetch weather for London
//         const response = await fetch('https://wttr.in/London?format=%C+%t');
//         const weather = await response.text();
//         console.log("London weather:", weather);
//     } catch (error) {
//         console.log("Couldn't get weather");
//     }
// }

// getWeather();

// async function getJoke(){
//     try {
//         await new Promise(resolve => setTimeout(resolve, 1000))
//         const response = await fetch('https://official-joke-api.appspot.com/random_joke')
//         const jokes = await response.json()

//         console.log("Setup:", jokes.setup)

//         await new Promise(resolve => setTimeout(resolve, 2000))
//         console.log("Punchline:", jokes.punchline)
//     } catch (error) {
//         console.log("Couldn't get the joke.")
//     }
// }

// getJoke()

// async function getPokemon(name) {
//     try {
//         console.log(`Searching for ${name}`)

//         await new Promise(resolve => setTimeout(resolve, 1000))
//         const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
//         const data = await response.json()

//         console.log(`Name: ${data.name}`)
//         console.log(`Height: ${data.height}`)
//         console.log(`weight: ${data.weight}`)
//     }

//     catch(error){
//         console.log("Pokemon not found!")
//     }
// }

// getPokemon("pikachu")
// getPokemon("charizard")

async function valorantAgents() {
    try {
    console.log("Fetching data...")
    
    const inputName = "Omen"

    await new Promise(resolve => setTimeout(resolve, 1000))

    const response = await fetch(`https://valorant-api.com/v1/agents`)
    const data = await response.json()

    // console.log(data)
    const agent = data.data.find(a => a.displayName.toLowerCase() === inputName.toLowerCase())
    if (agent){
        console.log(`Loading ${inputName}'s data...`)
        await new Promise(resolve => setTimeout(resolve, 1000))
        console.log(`Loading ${inputName}'s data....`)
        await new Promise(resolve => setTimeout(resolve, 2000))
        console.log("Name:", agent.displayName)
        console.log("Role:", agent.role.displayName)
        console.log("Description:", agent.description)
    } else {
        console.log("Agent not found.")
    }
    
        
    } catch (error) {
        console.log("failed to get the data.")
    }
  
    
}

valorantAgents()